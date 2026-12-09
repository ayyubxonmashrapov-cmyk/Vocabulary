-- Deduplicate "permissions" by (resource, action), keeping the row with the lowest id.
-- Links of the duplicate rows are first moved to the kept row so no role/user
-- loses access when the duplicates are deleted (ON DELETE CASCADE).

-- Move role links of duplicates to the kept permission
INSERT INTO "role_permissions" ("role_id", "permission_id")
SELECT rp."role_id", k."keep_id"
FROM "role_permissions" rp
JOIN (
    SELECT "id", MIN("id") OVER (PARTITION BY "resource", "action") AS "keep_id"
    FROM "permissions"
) k ON k."id" = rp."permission_id"
WHERE k."id" <> k."keep_id"
ON CONFLICT DO NOTHING;

-- Move user overrides of duplicates to the kept permission
-- (an existing override on the kept row wins; among duplicates a deny wins)
INSERT INTO "user_permissions" ("user_id", "permission_id", "is_allowed")
SELECT up."user_id", k."keep_id", BOOL_AND(up."is_allowed")
FROM "user_permissions" up
JOIN (
    SELECT "id", MIN("id") OVER (PARTITION BY "resource", "action") AS "keep_id"
    FROM "permissions"
) k ON k."id" = up."permission_id"
WHERE k."id" <> k."keep_id"
GROUP BY up."user_id", k."keep_id"
ON CONFLICT DO NOTHING;

-- Delete duplicate permissions (cascades their now-redundant links)
DELETE FROM "permissions" p
USING "permissions" k
WHERE p."resource" = k."resource"
  AND p."action" = k."action"
  AND p."id" > k."id";

-- CreateIndex
CREATE UNIQUE INDEX "permissions_resource_action_key" ON "permissions"("resource", "action");
