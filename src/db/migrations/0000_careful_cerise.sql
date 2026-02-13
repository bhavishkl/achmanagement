CREATE TABLE `advance_payments` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`bill_id` integer NOT NULL,
	`amount` real NOT NULL,
	`payment_date` integer,
	`payment_method` text NOT NULL,
	`notes` text,
	`created_at` integer,
	FOREIGN KEY (`bill_id`) REFERENCES `bills`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `bill_items` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`bill_id` integer NOT NULL,
	`item_name` text NOT NULL,
	`description` text,
	`rate` real NOT NULL,
	`quantity` integer DEFAULT 1 NOT NULL,
	`amount` real NOT NULL,
	`created_at` integer,
	FOREIGN KEY (`bill_id`) REFERENCES `bills`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `bills` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`patient_id` integer NOT NULL,
	`registration_id` integer NOT NULL,
	`registration_type` text NOT NULL,
	`bill_type` text NOT NULL,
	`total_amount` real DEFAULT 0 NOT NULL,
	`advance_paid` real DEFAULT 0 NOT NULL,
	`balance_amount` real DEFAULT 0 NOT NULL,
	`created_at` integer,
	`finalized_at` integer,
	FOREIGN KEY (`patient_id`) REFERENCES `patients`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `ipd_registrations` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`patient_id` integer NOT NULL,
	`hospital_name` text NOT NULL,
	`doctor_name` text NOT NULL,
	`ward_name` text NOT NULL,
	`admission_date` integer NOT NULL,
	`discharge_date` integer,
	`created_at` integer,
	FOREIGN KEY (`patient_id`) REFERENCES `patients`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `opd_registrations` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`patient_id` integer NOT NULL,
	`hospital_name` text NOT NULL,
	`doctor_name` text NOT NULL,
	`registration_date` integer NOT NULL,
	`created_at` integer,
	FOREIGN KEY (`patient_id`) REFERENCES `patients`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `patient_attenders` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`patient_id` integer NOT NULL,
	`registration_id` integer NOT NULL,
	`registration_type` text NOT NULL,
	`attender_name` text NOT NULL,
	`relationship` text NOT NULL,
	`contact_no` text NOT NULL,
	`created_at` integer,
	FOREIGN KEY (`patient_id`) REFERENCES `patients`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `patients` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`registration_no` text NOT NULL,
	`name` text NOT NULL,
	`sex` text NOT NULL,
	`age` integer NOT NULL,
	`contact_no` text NOT NULL,
	`address` text NOT NULL,
	`created_at` integer
);
--> statement-breakpoint
CREATE UNIQUE INDEX `patients_registration_no_unique` ON `patients` (`registration_no`);