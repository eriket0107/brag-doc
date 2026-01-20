DROP INDEX "slug_idx";--> statement-breakpoint
ALTER TABLE "achievements" ALTER COLUMN "slug" DROP NOT NULL;--> statement-breakpoint
CREATE INDEX "slug_idx" ON "achievements" USING btree ("slug");