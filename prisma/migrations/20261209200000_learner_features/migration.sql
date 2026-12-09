-- Learner features (Phase 0). Additive only: new enums, tables, indexes, FKs.
-- pg_trgm is a trusted extension (PG13+); needed for the gin_trgm_ops indexes below.
CREATE EXTENSION IF NOT EXISTS pg_trgm;

-- CreateEnum
CREATE TYPE "review_grade" AS ENUM ('again', 'hard', 'good', 'easy');

-- CreateEnum
CREATE TYPE "quiz_mode" AS ENUM ('word_to_meaning', 'meaning_to_word', 'typing', 'mixed');

-- CreateEnum
CREATE TYPE "quiz_source" AS ENUM ('saved', 'list', 'srs', 'dictionary');

-- CreateEnum
CREATE TYPE "word_relation_type" AS ENUM ('synonym', 'antonym', 'related', 'idiom', 'phrasal_verb');

-- CreateTable
CREATE TABLE "word_lists" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "title" VARCHAR(128) NOT NULL,
    "description" VARCHAR(512),
    "is_default" BOOLEAN NOT NULL DEFAULT false,
    "is_public" BOOLEAN NOT NULL DEFAULT false,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "word_lists_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "word_list_items" (
    "list_id" INTEGER NOT NULL,
    "meaning_id" INTEGER NOT NULL,
    "word_id" INTEGER NOT NULL,
    "note" VARCHAR(256),
    "added_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "word_list_items_pkey" PRIMARY KEY ("list_id","meaning_id")
);

-- CreateTable
CREATE TABLE "review_cards" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "meaning_id" INTEGER NOT NULL,
    "ease_factor" DOUBLE PRECISION NOT NULL DEFAULT 2.5,
    "interval_days" INTEGER NOT NULL DEFAULT 0,
    "repetitions" INTEGER NOT NULL DEFAULT 0,
    "lapses" INTEGER NOT NULL DEFAULT 0,
    "due_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_reviewed_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "review_cards_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "review_logs" (
    "id" SERIAL NOT NULL,
    "card_id" INTEGER NOT NULL,
    "user_id" INTEGER NOT NULL,
    "grade" "review_grade" NOT NULL,
    "prev_interval" INTEGER NOT NULL,
    "new_interval" INTEGER NOT NULL,
    "ease_factor" DOUBLE PRECISION NOT NULL,
    "reviewed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "review_logs_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "quiz_attempts" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "source" "quiz_source" NOT NULL,
    "source_id" INTEGER,
    "mode" "quiz_mode" NOT NULL,
    "total" INTEGER NOT NULL,
    "correct" INTEGER NOT NULL DEFAULT 0,
    "xp_earned" INTEGER NOT NULL DEFAULT 0,
    "duration_ms" INTEGER,
    "questions" JSONB NOT NULL,
    "answers" JSONB,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "completed_at" TIMESTAMP(3),

    CONSTRAINT "quiz_attempts_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "user_activity_days" (
    "user_id" INTEGER NOT NULL,
    "date" DATE NOT NULL,
    "xp" INTEGER NOT NULL DEFAULT 0,
    "reviews" INTEGER NOT NULL DEFAULT 0,
    "quizzes" INTEGER NOT NULL DEFAULT 0,
    "new_cards" INTEGER NOT NULL DEFAULT 0,
    "saved_words" INTEGER NOT NULL DEFAULT 0,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_activity_days_pkey" PRIMARY KEY ("user_id","date")
);

-- CreateTable
CREATE TABLE "user_stats" (
    "user_id" INTEGER NOT NULL,
    "current_streak" INTEGER NOT NULL DEFAULT 0,
    "longest_streak" INTEGER NOT NULL DEFAULT 0,
    "last_active_date" DATE,
    "total_xp" INTEGER NOT NULL DEFAULT 0,
    "daily_goal_xp" INTEGER NOT NULL DEFAULT 20,
    "updated_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_stats_pkey" PRIMARY KEY ("user_id")
);

-- CreateTable
CREATE TABLE "word_of_the_day" (
    "date" DATE NOT NULL,
    "word_id" INTEGER NOT NULL,
    "is_manual" BOOLEAN NOT NULL DEFAULT false,
    "set_by_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "word_of_the_day_pkey" PRIMARY KEY ("date")
);

-- CreateTable
CREATE TABLE "word_views" (
    "user_id" INTEGER NOT NULL,
    "word_id" INTEGER NOT NULL,
    "view_count" INTEGER NOT NULL DEFAULT 1,
    "first_viewed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "last_viewed_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "word_views_pkey" PRIMARY KEY ("user_id","word_id")
);

-- CreateTable
CREATE TABLE "search_history" (
    "id" SERIAL NOT NULL,
    "user_id" INTEGER NOT NULL,
    "query" VARCHAR(128) NOT NULL,
    "normalized_query" VARCHAR(128) NOT NULL,
    "dictionary_id" INTEGER,
    "result_count" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "search_history_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "word_relations" (
    "id" SERIAL NOT NULL,
    "word_id" INTEGER NOT NULL,
    "related_word_id" INTEGER NOT NULL,
    "type" "word_relation_type" NOT NULL,
    "meaning_id" INTEGER,
    "note" VARCHAR(256),
    "position" INTEGER NOT NULL DEFAULT 1,
    "created_by_id" INTEGER,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "word_relations_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "word_lists_user_id_is_default_idx" ON "word_lists"("user_id", "is_default");

-- CreateIndex
CREATE INDEX "word_list_items_meaning_id_idx" ON "word_list_items"("meaning_id");

-- CreateIndex
CREATE INDEX "word_list_items_word_id_idx" ON "word_list_items"("word_id");

-- CreateIndex
CREATE INDEX "review_cards_user_id_due_at_idx" ON "review_cards"("user_id", "due_at");

-- CreateIndex
CREATE UNIQUE INDEX "review_cards_user_id_meaning_id_key" ON "review_cards"("user_id", "meaning_id");

-- CreateIndex
CREATE INDEX "review_logs_card_id_idx" ON "review_logs"("card_id");

-- CreateIndex
CREATE INDEX "review_logs_user_id_reviewed_at_idx" ON "review_logs"("user_id", "reviewed_at");

-- CreateIndex
CREATE INDEX "quiz_attempts_user_id_created_at_idx" ON "quiz_attempts"("user_id", "created_at");

-- CreateIndex
CREATE INDEX "user_activity_days_date_idx" ON "user_activity_days"("date");

-- CreateIndex
CREATE INDEX "word_of_the_day_word_id_idx" ON "word_of_the_day"("word_id");

-- CreateIndex
CREATE INDEX "word_views_user_id_last_viewed_at_idx" ON "word_views"("user_id", "last_viewed_at");

-- CreateIndex
CREATE INDEX "word_views_word_id_idx" ON "word_views"("word_id");

-- CreateIndex
CREATE INDEX "search_history_user_id_created_at_idx" ON "search_history"("user_id", "created_at");

-- CreateIndex
CREATE INDEX "search_history_normalized_query_idx" ON "search_history"("normalized_query");

-- CreateIndex
CREATE INDEX "word_relations_related_word_id_idx" ON "word_relations"("related_word_id");

-- CreateIndex
CREATE INDEX "word_relations_meaning_id_idx" ON "word_relations"("meaning_id");

-- CreateIndex
CREATE UNIQUE INDEX "word_relations_word_id_related_word_id_type_key" ON "word_relations"("word_id", "related_word_id", "type");

-- CreateIndex
CREATE INDEX "meanings_cefr_level_idx" ON "meanings"("cefr_level");

-- CreateIndex
CREATE INDEX "meanings_normalized_value_trgm_idx" ON "meanings" USING GIN ("normalized_value" gin_trgm_ops);

-- CreateIndex
CREATE INDEX "words_normalized_value_trgm_idx" ON "words" USING GIN ("normalized_value" gin_trgm_ops);

-- AddForeignKey
ALTER TABLE "word_lists" ADD CONSTRAINT "word_lists_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_list_items" ADD CONSTRAINT "word_list_items_list_id_fkey" FOREIGN KEY ("list_id") REFERENCES "word_lists"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_list_items" ADD CONSTRAINT "word_list_items_meaning_id_fkey" FOREIGN KEY ("meaning_id") REFERENCES "meanings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_list_items" ADD CONSTRAINT "word_list_items_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "review_cards" ADD CONSTRAINT "review_cards_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "review_cards" ADD CONSTRAINT "review_cards_meaning_id_fkey" FOREIGN KEY ("meaning_id") REFERENCES "meanings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "review_logs" ADD CONSTRAINT "review_logs_card_id_fkey" FOREIGN KEY ("card_id") REFERENCES "review_cards"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "review_logs" ADD CONSTRAINT "review_logs_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "quiz_attempts" ADD CONSTRAINT "quiz_attempts_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_activity_days" ADD CONSTRAINT "user_activity_days_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "user_stats" ADD CONSTRAINT "user_stats_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_of_the_day" ADD CONSTRAINT "word_of_the_day_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_of_the_day" ADD CONSTRAINT "word_of_the_day_set_by_id_fkey" FOREIGN KEY ("set_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_views" ADD CONSTRAINT "word_views_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_views" ADD CONSTRAINT "word_views_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "search_history" ADD CONSTRAINT "search_history_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_relations" ADD CONSTRAINT "word_relations_word_id_fkey" FOREIGN KEY ("word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_relations" ADD CONSTRAINT "word_relations_related_word_id_fkey" FOREIGN KEY ("related_word_id") REFERENCES "words"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_relations" ADD CONSTRAINT "word_relations_meaning_id_fkey" FOREIGN KEY ("meaning_id") REFERENCES "meanings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_relations" ADD CONSTRAINT "word_relations_created_by_id_fkey" FOREIGN KEY ("created_by_id") REFERENCES "users"("id") ON DELETE SET NULL ON UPDATE CASCADE;

