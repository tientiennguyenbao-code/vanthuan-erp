CREATE TABLE "cold_readings" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"zone_id" uuid NOT NULL,
	"read_at" timestamp with time zone NOT NULL,
	"temp_c" numeric(5, 1) NOT NULL,
	"note" text,
	"recorded_by" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "stock_lots" ADD COLUMN "expires_on" text;--> statement-breakpoint
ALTER TABLE "cold_readings" ADD CONSTRAINT "cold_readings_zone_id_facility_zones_id_fk" FOREIGN KEY ("zone_id") REFERENCES "public"."facility_zones"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "cold_readings" ADD CONSTRAINT "cold_readings_recorded_by_users_id_fk" FOREIGN KEY ("recorded_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "cold_readings_zone_idx" ON "cold_readings" USING btree ("zone_id","read_at");