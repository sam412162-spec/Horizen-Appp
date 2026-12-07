CREATE TYPE "public"."plan_category" AS ENUM('membership', 'personal-training');--> statement-breakpoint
CREATE TYPE "public"."plan_term" AS ENUM('day', 'week', 'month', 'quarter');--> statement-breakpoint
ALTER TYPE "public"."billing_interval" ADD VALUE 'quarter';--> statement-breakpoint
ALTER TYPE "public"."billing_interval" ADD VALUE 'half-year';--> statement-breakpoint
ALTER TYPE "public"."billing_interval" ADD VALUE 'once';--> statement-breakpoint
ALTER TABLE "plans" ADD COLUMN "description" text;--> statement-breakpoint
ALTER TABLE "plans" ADD COLUMN "category" "plan_category" DEFAULT 'membership' NOT NULL;--> statement-breakpoint
ALTER TABLE "plans" ADD COLUMN "term" "plan_term";