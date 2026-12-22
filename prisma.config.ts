import "dotenv/config";

import {
  defineConfig,
} from "prisma/config";

/*
 * A integração Neon da Vercel injeta as conexões com o
 * prefixo WORLD_NEWSPAPER_ — têm prioridade sobre as
 * variáveis manuais (DIRECT_URL / DATABASE_URL).
 */
const datasourceUrl =
  process.env.WORLD_NEWSPAPER_DATABASE_URL_UNPOOLED ??
  process.env.DIRECT_URL ??
  process.env.WORLD_NEWSPAPER_DATABASE_URL ??
  process.env.DATABASE_URL;

if (!datasourceUrl) {
  throw new Error(
    [
      "Prisma datasource URL is missing.",
      "Configure DIRECT_URL or DATABASE_URL.",
    ].join(
      " ",
    ),
  );
}

export default defineConfig({
  schema:
    "prisma/schema.prisma",

  migrations: {
    path:
      "prisma/migrations",
  },

  datasource: {
    url:
      datasourceUrl,
  },
});
