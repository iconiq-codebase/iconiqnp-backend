import { pool } from "../../config/db.js";
import { cleanHtml } from "../../utils/cleanHtml.js";
import { deleteImage } from "../../utils/cloudinaryupload.js";
import { parseId } from "../../utils/parseId.js";
import { uniqueSlug } from "../../utils/slug.js";

const listColumns = `b.id, b.title, b.slug, b.excerpt, b.featured_image_url, b.category_id,
  c.name AS category_name, c.slug AS category_slug, b.author_name, b.status,
  b.published_at, b.created_at`;

async function attachTags(rows) {
  if (rows.length === 0) return rows;

  const ids = rows.map((row) => row.id);

  const [tagRows] = await pool.query(
    `SELECT pt.blog_id, t.id, t.name, t.slug
     FROM blog_post_tags pt
     JOIN blog_tags t ON t.id = pt.tag_id
     WHERE pt.blog_id IN (?)
     ORDER BY t.name ASC`,
    [ids]
  );

  const map = new Map();

  for (const tag of tagRows) {
    if (!map.has(tag.blog_id)) map.set(tag.blog_id, []);
    map.get(tag.blog_id).push({ id: tag.id, name: tag.name, slug: tag.slug });
  }

  return rows.map((row) => ({ ...row, tags: map.get(row.id) || [] }));
}

async function findBlog(id) {
  const [rows] = await pool.query(
    `SELECT b.*, c.name AS category_name, c.slug AS category_slug
     FROM blogs b
     LEFT JOIN blog_categories c ON c.id = b.category_id
     WHERE b.id = ?`,
    [id]
  );

  if (rows.length === 0) return undefined;

  const [blog] = await attachTags(rows);
  return blog;
}

async function referencesValid(d, res) {
  if (d.category_id) {
    const [rows] = await pool.query("SELECT id FROM blog_categories WHERE id = ?", [d.category_id]);

    if (rows.length === 0) {
      res.status(400).json({
        message: "Invalid input",
        errors: { category_id: ["Category not found"] },
      });
      return false;
    }
  }

  if (d.tag_ids.length > 0) {
    const [rows] = await pool.query("SELECT id FROM blog_tags WHERE id IN (?)", [d.tag_ids]);

    if (rows.length !== d.tag_ids.length) {
      res.status(400).json({
        message: "Invalid input",
        errors: { tag_ids: ["One or more tags not found"] },
      });
      return false;
    }
  }

  return true;
}

function cleanContent(d, res) {
  const content = cleanHtml(d.content);

  if (!content.trim()) {
    res.status(400).json({
      message: "Invalid input",
      errors: { content: ["Content is empty"] },
    });
    return null;
  }

  return content;
}

async function saveTags(conn, blogId, tagIds) {
  await conn.query("DELETE FROM blog_post_tags WHERE blog_id = ?", [blogId]);

  if (tagIds.length > 0) {
    await conn.query("INSERT INTO blog_post_tags (blog_id, tag_id) VALUES ?", [
      tagIds.map((tagId) => [blogId, tagId]),
    ]);
  }
}

export async function listBlogs(req, res) {
  const { status } = req.query;
  const filtered = status === "draft" || status === "published";

  const [rows] = await pool.query(
    `SELECT ${listColumns}
     FROM blogs b
     LEFT JOIN blog_categories c ON c.id = b.category_id
     ${filtered ? "WHERE b.status = ?" : ""}
     ORDER BY b.id DESC`,
    filtered ? [status] : []
  );

  res.json({ blogs: await attachTags(rows) });
}

export async function getBlog(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const blog = await findBlog(id);
  if (!blog) return res.status(404).json({ message: "Blog not found" });

  res.json({ blog });
}

export async function createBlog(req, res) {
  const d = req.body;

  if (!(await referencesValid(d, res))) return;

  const content = cleanContent(d, res);
  if (!content) return;

  const slug = await uniqueSlug("blogs", d.title);
  const publishedAt = d.status === "published" ? new Date() : null;

  const conn = await pool.getConnection();
  let blogId;

  try {
    await conn.beginTransaction();

    const [result] = await conn.query(
      `INSERT INTO blogs
        (title, slug, excerpt, content, featured_image_url, featured_image_public_id,
         category_id, author_name, status, published_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        d.title,
        slug,
        d.excerpt,
        content,
        d.featured_image_url,
        d.featured_image_public_id,
        d.category_id,
        d.author_name,
        d.status,
        publishedAt,
      ]
    );

    blogId = result.insertId;
    await saveTags(conn, blogId, d.tag_ids);

    await conn.commit();
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }

  const blog = await findBlog(blogId);
  res.status(201).json({ blog });
}

export async function updateBlog(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findBlog(id);
  if (!existing) return res.status(404).json({ message: "Blog not found" });

  const d = req.body;

  if (!(await referencesValid(d, res))) return;

  const content = cleanContent(d, res);
  if (!content) return;

  const publishedAt = d.status === "published" ? existing.published_at || new Date() : null;

  const conn = await pool.getConnection();

  try {
    await conn.beginTransaction();

    await conn.query(
      `UPDATE blogs SET
        title = ?, excerpt = ?, content = ?, featured_image_url = ?,
        featured_image_public_id = ?, category_id = ?, author_name = ?,
        status = ?, published_at = ?
       WHERE id = ?`,
      [
        d.title,
        d.excerpt,
        content,
        d.featured_image_url,
        d.featured_image_public_id,
        d.category_id,
        d.author_name,
        d.status,
        publishedAt,
        id,
      ]
    );

    await saveTags(conn, id, d.tag_ids);

    await conn.commit();
  } catch (error) {
    await conn.rollback();
    throw error;
  } finally {
    conn.release();
  }

  if (
    existing.featured_image_public_id &&
    existing.featured_image_public_id !== d.featured_image_public_id
  ) {
    await deleteImage(existing.featured_image_public_id);
  }

  const blog = await findBlog(id);
  res.json({ blog });
}

export async function setBlogStatus(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findBlog(id);
  if (!existing) return res.status(404).json({ message: "Blog not found" });

  const { status } = req.body;
  const publishedAt = status === "published" ? existing.published_at || new Date() : null;

  await pool.query("UPDATE blogs SET status = ?, published_at = ? WHERE id = ?", [
    status,
    publishedAt,
    id,
  ]);

  const blog = await findBlog(id);
  res.json({ blog });
}

export async function deleteBlog(req, res) {
  const id = parseId(req, res);
  if (!id) return;

  const existing = await findBlog(id);
  if (!existing) return res.status(404).json({ message: "Blog not found" });

  await pool.query("DELETE FROM blogs WHERE id = ?", [id]);
  await deleteImage(existing.featured_image_public_id);

  res.json({ message: "Blog deleted" });
}

export async function listPublicBlogs(req, res) {
  const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, Number.parseInt(req.query.limit, 10) || 9));
  const offset = (page - 1) * limit;

  const conditions = ["b.status = 'published'"];
  const params = [];

  if (typeof req.query.category === "string" && req.query.category) {
    conditions.push("c.slug = ?");
    params.push(req.query.category);
  }

  if (typeof req.query.tag === "string" && req.query.tag) {
    conditions.push(
      `EXISTS (
        SELECT 1 FROM blog_post_tags pt
        JOIN blog_tags t ON t.id = pt.tag_id
        WHERE pt.blog_id = b.id AND t.slug = ?
      )`
    );
    params.push(req.query.tag);
  }

  const where = `WHERE ${conditions.join(" AND ")}`;

  const [countRows] = await pool.query(
    `SELECT COUNT(*) AS total
     FROM blogs b
     LEFT JOIN blog_categories c ON c.id = b.category_id
     ${where}`,
    params
  );

  const total = countRows[0].total;

  const [rows] = await pool.query(
    `SELECT ${listColumns}
     FROM blogs b
     LEFT JOIN blog_categories c ON c.id = b.category_id
     ${where}
     ORDER BY b.published_at DESC, b.id DESC
     LIMIT ? OFFSET ?`,
    [...params, limit, offset]
  );

  const blogs = (await attachTags(rows)).map(
    ({ status, created_at, category_id, ...rest }) => rest
  );

  res.json({
    blogs,
    page,
    limit,
    total,
    total_pages: Math.ceil(total / limit),
  });
}

export async function getPublicBlog(req, res) {
  const [rows] = await pool.query(
    `SELECT b.id, b.title, b.slug, b.excerpt, b.content, b.featured_image_url,
            c.name AS category_name, c.slug AS category_slug,
            b.author_name, b.published_at
     FROM blogs b
     LEFT JOIN blog_categories c ON c.id = b.category_id
     WHERE b.slug = ? AND b.status = 'published'`,
    [req.params.slug]
  );

  if (rows.length === 0) return res.status(404).json({ message: "Blog not found" });

  const [blog] = await attachTags(rows);
  res.json({ blog });
}