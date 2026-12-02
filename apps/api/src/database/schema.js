import {
  index,
  int,
  mysqlEnum,
  mysqlTable,
  text,
  timestamp,
  tinyint,
  varchar,
} from "drizzle-orm/mysql-core";

export const adminUsers = mysqlTable("admin_users", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  username: varchar("username", { length: 100 }).notNull().unique(),
  name: varchar("name", { length: 150 }).notNull(),
  email: varchar("email", { length: 190 }).notNull().unique(),
  status: mysqlEnum("status", ["Active", "Inactive"]).notNull().default("Active"),
  passwordHash: varchar("password_hash", { length: 255 }).notNull(),
  lastLogin: timestamp("last_login"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

export const adminSessions = mysqlTable("admin_sessions", {
  adminId: int("admin_id", { unsigned: true }).primaryKey().references(() => adminUsers.id, { onDelete: "cascade" }),
  token: text("token").notNull(),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
});

export const services = mysqlTable(
  "services",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    slug: varchar("slug", { length: 150 }).notNull().unique(),
    title: varchar("title", { length: 150 }).notNull(),
    description: text("description"),
    icon: varchar("icon", { length: 100 }).notNull().default("Sparkles"),
    image: varchar("image", { length: 500 }),
    sortOrder: int("sort_order", { unsigned: true }).notNull().default(0),
    isActive: tinyint("is_active").notNull().default(1),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
  },
  (table) => [index("idx_services_active").on(table.isActive)],
);

export const jobs = mysqlTable(
  "jobs",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    title: varchar("title", { length: 200 }).notNull(),
    serviceId: int("service_id", { unsigned: true }).references(() => services.id, { onDelete: "set null" }),
    location: varchar("location", { length: 200 }),
    description: text("description"),
    beforeImage: varchar("before_image", { length: 500 }).notNull(),
    afterImage: varchar("after_image", { length: 500 }).notNull(),
    isFeatured: tinyint("is_featured").notNull().default(0),
    sortOrder: int("sort_order", { unsigned: true }).notNull().default(0),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow().onUpdateNow(),
  },
  (table) => [
    index("idx_jobs_service").on(table.serviceId),
    index("idx_jobs_featured").on(table.isFeatured),
  ],
);

export const inquiries = mysqlTable(
  "inquiries",
  {
    id: int("id", { unsigned: true }).autoincrement().primaryKey(),
    name: varchar("name", { length: 150 }).notNull(),
    phone: varchar("phone", { length: 50 }).notNull(),
    email: varchar("email", { length: 190 }),
    serviceId: int("service_id", { unsigned: true }).references(() => services.id, { onDelete: "set null" }),
    message: text("message"),
    status: mysqlEnum("status", ["New", "Contacted", "Closed"]).notNull().default("New"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (table) => [
    index("idx_inquiries_status").on(table.status),
    index("idx_inquiries_service").on(table.serviceId),
  ],
);

export const settings = mysqlTable("settings", {
  id: int("id", { unsigned: true }).autoincrement().primaryKey(),
  name: varchar("name", { length: 150 }).notNull().unique(),
  value: text("value").notNull(),
});
