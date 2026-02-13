import { sqliteTable, text, integer, real } from "drizzle-orm/sqlite-core";

// Patients table - stores basic patient information
export const patients = sqliteTable("patients", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  registrationNo: text("registration_no").notNull().unique(),
  name: text("name").notNull(),
  sex: text("sex").notNull(), // Male, Female, Other
  age: integer("age").notNull(),
  contactNo: text("contact_no").notNull(),
  address: text("address").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// OPD Registrations
export const opdRegistrations = sqliteTable("opd_registrations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  patientId: integer("patient_id").notNull().references(() => patients.id),
  hospitalName: text("hospital_name").notNull(),
  doctorName: text("doctor_name").notNull(),
  registrationDate: integer("registration_date", { mode: "timestamp" }).notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// IPD Registrations
export const ipdRegistrations = sqliteTable("ipd_registrations", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  patientId: integer("patient_id").notNull().references(() => patients.id),
  hospitalName: text("hospital_name").notNull(),
  doctorName: text("doctor_name").notNull(),
  wardName: text("ward_name").notNull(),
  admissionDate: integer("admission_date", { mode: "timestamp" }).notNull(),
  dischargeDate: integer("discharge_date", { mode: "timestamp" }),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Patient Attender Information
export const patientAttenders = sqliteTable("patient_attenders", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  patientId: integer("patient_id").notNull().references(() => patients.id),
  registrationId: integer("registration_id").notNull(), // Can be OPD or IPD registration ID
  registrationType: text("registration_type").notNull(), // "OPD" or "IPD"
  attenderName: text("attender_name").notNull(),
  relationship: text("relationship").notNull(),
  contactNo: text("contact_no").notNull(),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Bills
export const bills = sqliteTable("bills", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  patientId: integer("patient_id").notNull().references(() => patients.id),
  registrationId: integer("registration_id").notNull(),
  registrationType: text("registration_type").notNull(), // "OPD" or "IPD"
  billType: text("bill_type").notNull(), // "draft" or "final"
  totalAmount: real("total_amount").notNull().default(0),
  advancePaid: real("advance_paid").notNull().default(0),
  balanceAmount: real("balance_amount").notNull().default(0),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
  finalizedAt: integer("finalized_at", { mode: "timestamp" }),
});

// Bill Items - itemized billing with rate and quantity
export const billItems = sqliteTable("bill_items", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  billId: integer("bill_id").notNull().references(() => bills.id),
  itemName: text("item_name").notNull(),
  description: text("description"),
  rate: real("rate").notNull(),
  quantity: integer("quantity").notNull().default(1),
  amount: real("amount").notNull(), // rate * quantity
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});

// Advance Payments
export const advancePayments = sqliteTable("advance_payments", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  billId: integer("bill_id").notNull().references(() => bills.id),
  amount: real("amount").notNull(),
  paymentDate: integer("payment_date", { mode: "timestamp" }).$defaultFn(() => new Date()),
  paymentMethod: text("payment_method").notNull(), // Cash, Card, UPI, etc.
  notes: text("notes"),
  createdAt: integer("created_at", { mode: "timestamp" }).$defaultFn(() => new Date()),
});
