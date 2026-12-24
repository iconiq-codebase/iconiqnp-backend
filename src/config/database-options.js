import { readFileSync } from "node:fs";

export function getDatabaseOptions(env = process.env) {
  const options = env.DATABASE_URL
    ? { uri: env.DATABASE_URL }
    : {
        host: env.DB_HOST,
        port: env.DB_PORT,
        user: env.DB_USER,
        password: env.DB_PASSWORD,
        database: env.DB_NAME,
      };

  const host = env.DATABASE_URL
    ? new URL(env.DATABASE_URL).hostname
    : env.DB_HOST || "";
  const isTiDBCloud = /(^|\.)tidbcloud\.com$/i.test(host);

  // TiDB Cloud requires TLS. Node's trusted CA store verifies its certificate.
  if (isTiDBCloud || env.DB_SSL === "true" || env.DB_SSL_CA) {
    options.ssl = {
      rejectUnauthorized: true,
      verifyIdentity: true,
      minVersion: "TLSv1.2",
      ...(env.DB_SSL_CA ? { ca: readFileSync(env.DB_SSL_CA, "utf8") } : {}),
    };
  }

  return options;
}
