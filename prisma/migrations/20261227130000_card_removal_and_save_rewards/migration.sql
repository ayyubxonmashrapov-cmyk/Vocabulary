-- AlterTable
ALTER TABLE "review_cards" ADD COLUMN     "removed_at" TIMESTAMP(3);

-- CreateTable
CREATE TABLE "word_save_rewards" (
    "user_id" INTEGER NOT NULL,
    "meaning_id" INTEGER NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "word_save_rewards_pkey" PRIMARY KEY ("user_id","meaning_id")
);

-- CreateIndex
CREATE INDEX "word_save_rewards_meaning_id_idx" ON "word_save_rewards"("meaning_id");

-- AddForeignKey
ALTER TABLE "word_save_rewards" ADD CONSTRAINT "word_save_rewards_user_id_fkey" FOREIGN KEY ("user_id") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "word_save_rewards" ADD CONSTRAINT "word_save_rewards_meaning_id_fkey" FOREIGN KEY ("meaning_id") REFERENCES "meanings"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- Ro'yxatlarda hozir turgan ma'nolar uchun XP allaqachon berilgan
INSERT INTO "word_save_rewards" ("user_id", "meaning_id")
SELECT DISTINCT l."user_id", i."meaning_id"
FROM "word_list_items" i
JOIN "word_lists" l ON l."id" = i."list_id";
