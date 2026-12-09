-- 1) Re-derive "normalized_value" server-side for every word
--    (collapse whitespace, trim, lowercase) - same rule as WordService.normalize().
UPDATE "words"
SET "normalized_value" = lower(btrim(regexp_replace("value", '\s+', ' ', 'g')))
WHERE "normalized_value" IS DISTINCT FROM lower(btrim(regexp_replace("value", '\s+', ' ', 'g')));

-- 2) Merge duplicate words (same dictionary + normalized value + part of speech),
--    keeping the row with the lowest id. Meanings and pronunciations of the
--    duplicates are moved to the kept word so nothing is lost on delete (CASCADE).
UPDATE "meanings" m
SET "word_id" = k."keep_id"
FROM (
    SELECT "id", MIN("id") OVER (
        PARTITION BY "dictionary_id", "normalized_value", "part_of_speech_id"
    ) AS "keep_id"
    FROM "words"
) k
WHERE m."word_id" = k."id" AND k."id" <> k."keep_id";

UPDATE "pronunciations" p
SET "word_id" = k."keep_id"
FROM (
    SELECT "id", MIN("id") OVER (
        PARTITION BY "dictionary_id", "normalized_value", "part_of_speech_id"
    ) AS "keep_id"
    FROM "words"
) k
WHERE p."word_id" = k."id" AND k."id" <> k."keep_id";

DELETE FROM "words" w
USING "words" k
WHERE w."dictionary_id" = k."dictionary_id"
  AND w."normalized_value" = k."normalized_value"
  AND w."part_of_speech_id" = k."part_of_speech_id"
  AND w."id" > k."id";

-- 3) Re-sync the denormalized word counter (also fixes any earlier drift).
UPDATE "dictionaries" d
SET "word_count" = COALESCE(c."cnt", 0)
FROM (
    SELECT d2."id", COUNT(w."id")::int AS "cnt"
    FROM "dictionaries" d2
    LEFT JOIN "words" w ON w."dictionary_id" = d2."id"
    GROUP BY d2."id"
) c
WHERE c."id" = d."id" AND d."word_count" <> COALESCE(c."cnt", 0);

-- CreateIndex
CREATE INDEX "words_normalized_value_idx" ON "words"("normalized_value");

-- CreateIndex
CREATE INDEX "words_part_of_speech_id_idx" ON "words"("part_of_speech_id");

-- CreateIndex
CREATE UNIQUE INDEX "words_dictionary_id_normalized_value_part_of_speech_id_key" ON "words"("dictionary_id", "normalized_value", "part_of_speech_id");

-- CreateIndex
CREATE INDEX "meanings_word_id_idx" ON "meanings"("word_id");

-- CreateIndex
CREATE INDEX "examples_meaning_id_idx" ON "examples"("meaning_id");

-- CreateIndex
CREATE INDEX "pronunciations_word_id_idx" ON "pronunciations"("word_id");

-- CreateIndex
CREATE INDEX "pronunciations_category_id_idx" ON "pronunciations"("category_id");

-- Property: bir kategoriyada takrorlangan (category_id, value) larni birlashtirish.
-- Avval ma'no bog'lanishlari eng kichik id li nusxaga ko'chiriladi, keyin takrorlar o'chiriladi.
INSERT INTO "meaning_properties" ("meaning_id", "property_id")
SELECT mp."meaning_id", k."keep_id"
FROM "meaning_properties" mp
JOIN (
  SELECT "id", MIN("id") OVER (PARTITION BY "category_id", "value") AS "keep_id"
  FROM "properties"
) k ON k."id" = mp."property_id"
WHERE k."id" <> k."keep_id"
ON CONFLICT DO NOTHING;

DELETE FROM "properties" p
USING "properties" q
WHERE p."category_id" = q."category_id" AND p."value" = q."value" AND p."id" > q."id";

-- CreateIndex
CREATE UNIQUE INDEX "properties_category_id_value_key" ON "properties"("category_id", "value");
