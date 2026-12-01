CREATE TABLE `myth_messages` (
	`id` text PRIMARY KEY NOT NULL,
	`submission_id` text NOT NULL,
	`sender_key` text NOT NULL,
	`sender_role` text NOT NULL,
	`body` text NOT NULL,
	`created_at` text NOT NULL,
	FOREIGN KEY (`submission_id`) REFERENCES `myth_submissions`(`id`) ON UPDATE no action ON DELETE cascade,
	CONSTRAINT "myth_messages_role_check" CHECK("myth_messages"."sender_role" IN ('user','team','reviewer'))
);
--> statement-breakpoint
CREATE INDEX `myth_messages_ticket` ON `myth_messages` (`submission_id`,`created_at`);--> statement-breakpoint
CREATE TABLE `myth_rate_windows` (
	`scope` text NOT NULL,
	`actor_key` text NOT NULL,
	`window_start` integer NOT NULL,
	`hits` integer NOT NULL,
	PRIMARY KEY(`scope`, `actor_key`, `window_start`)
);
--> statement-breakpoint
CREATE TABLE `myth_review_audit` (
	`id` text PRIMARY KEY NOT NULL,
	`submission_id` text NOT NULL,
	`actor_key` text NOT NULL,
	`action` text NOT NULL,
	`created_at` text NOT NULL,
	FOREIGN KEY (`submission_id`) REFERENCES `myth_submissions`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `myth_submissions` (
	`id` text PRIMARY KEY NOT NULL,
	`owner_key` text NOT NULL,
	`claim` text NOT NULL,
	`context` text DEFAULT '' NOT NULL,
	`wants_reply` integer DEFAULT 0 NOT NULL,
	`consent_public` integer DEFAULT 0 NOT NULL,
	`status` text DEFAULT 'received' NOT NULL,
	`public_title` text,
	`answer_json` text,
	`reviewed_by` text,
	`reviewer_name` text,
	`reviewed_at` text,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	CONSTRAINT "myth_submissions_status_check" CHECK("myth_submissions"."status" IN ('received','candidate','published','closed','rejected'))
);
--> statement-breakpoint
CREATE INDEX `myth_submissions_owner` ON `myth_submissions` (`owner_key`,`created_at`);--> statement-breakpoint
CREATE INDEX `myth_submissions_status` ON `myth_submissions` (`status`,`created_at`);--> statement-breakpoint
CREATE TABLE `myth_votes` (
	`topic_id` text NOT NULL,
	`voter_key` text NOT NULL,
	`created_at` text NOT NULL,
	PRIMARY KEY(`topic_id`, `voter_key`)
);
--> statement-breakpoint
CREATE INDEX `myth_votes_actor` ON `myth_votes` (`voter_key`);