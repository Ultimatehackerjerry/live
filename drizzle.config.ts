// Plain config object (no runtime import) so drizzle-kit can load it even when run via npx.
export default {
  dialect: 'postgresql',
  schema: './db/schema.ts',
  out: 'netlify/database/migrations',
};
