-- Enable pgvector extension for vector type support
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE "achievements" (
	"id" serial PRIMARY KEY NOT NULL,
	"content" text NOT NULL,
	"category" text NOT NULL,
	"metadata" jsonb,
	"embedding" vector(768),
	"user_id" integer,
	"updated_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL
);

CREATE INDEX IF NOT EXISTS "embeddingIndex" ON "achievements" USING hnsw (embedding vector_cosine_ops);


--> statement-breakpoint
CREATE TABLE "users" (
	"id" serial PRIMARY KEY NOT NULL,
	"name" text,
	"email" text,
	"updated_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
ALTER TABLE "achievements" ADD CONSTRAINT "achievements_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "embedding_idx" ON "achievements" USING hnsw ("embedding" vector_cosine_ops);--> statement-breakpoint
CREATE UNIQUE INDEX "email_idx" ON "users" USING btree ("email");