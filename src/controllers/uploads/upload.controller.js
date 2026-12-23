import { FOLDERS } from "../../config/cloudinary/cloudinaryfolders.js";
import { pool } from "../../config/db.js";
import { deleteImage, uploadBuffer } from "../../utils/cloudinaryupload.js";

const imageTypes = ["team_members", "projects", "blogs", "reviews", "partners", "popups", "services", "settings"];

const referenceQuery = `
  SELECT 1 FROM teams WHERE image_public_id = ?
  UNION ALL SELECT 1 FROM team_settings WHERE image_public_id = ?
  UNION ALL SELECT 1 FROM projects WHERE image_public_id = ?
  UNION ALL SELECT 1 FROM reviews WHERE image_public_id = ?
  UNION ALL SELECT 1 FROM partners WHERE logo_public_id = ?
  UNION ALL SELECT 1 FROM blogs WHERE featured_image_public_id = ?
  UNION ALL SELECT 1 FROM popup_slides WHERE image_public_id = ?
  UNION ALL SELECT 1 FROM services
    WHERE icon_public_id = ? OR image_public_id = ? OR hero_image_public_id = ?
  UNION ALL SELECT 1 FROM site_settings WHERE logo_public_id = ?
  LIMIT 1`;

export async function uploadImage(req, res, next) {
  if (!req.file) {
    return res.status(400).json({ message: "No image uploaded" });
  }

  const type = req.body?.type;

  if (!imageTypes.includes(type)) {
    return res.status(400).json({ message: `type must be one of :${imageTypes.join(", ")}` });
  }

  try {
    const result = await uploadBuffer(req.file.buffer, FOLDERS[type], {
      resource_type: "image",
      transformation: [{ width: 1600, height: 1600, crop: "limit" }],
    });
    res.status(201).json({
      image_url: result.secure_url,
      image_public_id: result.public_id,
    });
  } catch (error) {
    next(error);
  }
}

export async function discardImage(req, res) {
  const publicId = req.body?.image_public_id;

  if (typeof publicId !== "string" || !publicId.startsWith("iconiqnp/") || publicId.length > 255) {
    return res.status(400).json({ message: "Invalid image id" });
  }

  const [rows] = await pool.query(referenceQuery, Array(11).fill(publicId));

  if (rows.length > 0) {
    return res.json({ message: "Image is in use, not deleted" });
  }

  await deleteImage(publicId);
  res.json({ message: "Image deleted" });
}