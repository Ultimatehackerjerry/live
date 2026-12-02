import { boolean, index, integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';

export const posts = pgTable('posts', {
  id: serial().primaryKey(),
  author: text().notNull(),
  title: text().notNull(),
  body: text().notNull(),
  published: boolean().notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [index('posts_public_idx').on(table.published, table.id)]);

export const comments = pgTable('comments', {
  id: serial().primaryKey(),
  article: text().notNull(),
  author: text().notNull(),
  body: text().notNull(),
  published: boolean().notNull().default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
}, (table) => [index('comments_article_idx').on(table.article, table.published, table.id)]);

export const leads = pgTable('leads', {
  id: serial().primaryKey(),
  service: text().notNull(),
  name: text().notNull(),
  email: text().notNull(),
  phone: text().notNull(),
  company: text().notNull(),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
});

export const quota = pgTable('request_quota', {
  key: text().primaryKey(),
  count: integer().notNull(),
  expiresAt: timestamp('expires_at', { withTimezone: true }).notNull(),
}, (table) => [index('request_quota_expiry_idx').on(table.expiresAt)]);
