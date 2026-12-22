CREATE TYPE "public"."club" AS ENUM('sea-point', 'gardens');--> statement-breakpoint
CREATE TYPE "public"."credential_type" AS ENUM('qr', 'phone', 'fingerprint', 'face', 'card');--> statement-breakpoint
CREATE TABLE "access_events" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"device_id" uuid,
	"member_id" uuid,
	"club" "club",
	"credential_type" "credential_type" NOT NULL,
	"direction" text,
	"allowed" boolean NOT NULL,
	"reason" text,
	"at" timestamp with time zone NOT NULL
);
--> statement-breakpoint
CREATE TABLE "credentials" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"member_id" uuid NOT NULL,
	"type" "credential_type" NOT NULL,
	"external_id" text NOT NULL,
	"label" text,
	"active" boolean DEFAULT true NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "devices" ADD COLUMN "club" "club";--> statement-breakpoint
ALTER TABLE "visits" ADD COLUMN "club" "club";--> statement-breakpoint
ALTER TABLE "access_events" ADD CONSTRAINT "access_events_device_id_devices_id_fk" FOREIGN KEY ("device_id") REFERENCES "public"."devices"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "access_events" ADD CONSTRAINT "access_events_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "credentials" ADD CONSTRAINT "credentials_member_id_members_id_fk" FOREIGN KEY ("member_id") REFERENCES "public"."members"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "access_events_at" ON "access_events" USING btree ("at");--> statement-breakpoint
CREATE INDEX "access_events_member" ON "access_events" USING btree ("member_id","at");--> statement-breakpoint
CREATE UNIQUE INDEX "credentials_type_external" ON "credentials" USING btree ("type","external_id");--> statement-breakpoint
CREATE INDEX "credentials_member" ON "credentials" USING btree ("member_id");