CREATE TABLE "warehouse_cost_shares" (
	"cost_id" uuid NOT NULL,
	"purchase_lot_id" uuid NOT NULL,
	"deal_type" text NOT NULL,
	"weight" numeric(18, 2) NOT NULL,
	"amount_usd" numeric(18, 2) NOT NULL,
	CONSTRAINT "warehouse_cost_shares_cost_id_purchase_lot_id_pk" PRIMARY KEY("cost_id","purchase_lot_id")
);
--> statement-breakpoint
CREATE TABLE "warehouse_costs" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"code" text NOT NULL,
	"kind" text NOT NULL,
	"facility_id" uuid NOT NULL,
	"period_from" text,
	"period_to" text,
	"processing_order_id" uuid,
	"amount" numeric(18, 2) NOT NULL,
	"currency" text NOT NULL,
	"fx_per_usd" numeric(18, 4),
	"amount_usd" numeric(18, 2) NOT NULL,
	"invoice_ref" text,
	"note" text,
	"voided_at" timestamp with time zone,
	"voided_by" uuid,
	"void_reason" text,
	"created_by" uuid NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "facilities" ADD COLUMN "storage_rate" numeric(18, 2);--> statement-breakpoint
ALTER TABLE "facilities" ADD COLUMN "storage_rate_currency" text;--> statement-breakpoint
ALTER TABLE "warehouse_cost_shares" ADD CONSTRAINT "warehouse_cost_shares_cost_id_warehouse_costs_id_fk" FOREIGN KEY ("cost_id") REFERENCES "public"."warehouse_costs"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warehouse_cost_shares" ADD CONSTRAINT "warehouse_cost_shares_purchase_lot_id_purchase_lots_id_fk" FOREIGN KEY ("purchase_lot_id") REFERENCES "public"."purchase_lots"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warehouse_costs" ADD CONSTRAINT "warehouse_costs_facility_id_facilities_id_fk" FOREIGN KEY ("facility_id") REFERENCES "public"."facilities"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warehouse_costs" ADD CONSTRAINT "warehouse_costs_processing_order_id_processing_orders_id_fk" FOREIGN KEY ("processing_order_id") REFERENCES "public"."processing_orders"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warehouse_costs" ADD CONSTRAINT "warehouse_costs_voided_by_users_id_fk" FOREIGN KEY ("voided_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "warehouse_costs" ADD CONSTRAINT "warehouse_costs_created_by_users_id_fk" FOREIGN KEY ("created_by") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "warehouse_cost_shares_purchase_idx" ON "warehouse_cost_shares" USING btree ("purchase_lot_id");--> statement-breakpoint
CREATE UNIQUE INDEX "warehouse_costs_code_uq" ON "warehouse_costs" USING btree ("code");--> statement-breakpoint
CREATE INDEX "warehouse_costs_facility_idx" ON "warehouse_costs" USING btree ("facility_id");