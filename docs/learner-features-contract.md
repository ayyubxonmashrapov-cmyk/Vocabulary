# Learner features: Phase 0 contract

Date: 2026-12-09. Phase 0 (foundation) is done. Four agents now work **in parallel**:

- **L** (Lists)
- **S** (Study)
- **D** (Discovery)
- **R** (Relations)

This file is the single source of truth. If something here conflicts with the research report, this file wins.

Repos:

- Backend: `Vocabulary/` (NestJS 11, Prisma 7). Global prefix `/api/v1`.
- Frontend: `Vocabulary-frontend/` (React 18 + Vite).

---

## 0. Global rules (all agents)

1. **Edit only files you own (listed below).** If you need a change anywhere else, don't make it. Write it in your final report under "Requests for integration".
2. **Forbidden for everyone:**
   - `prisma/schema.prisma`, `prisma/migrations/**`, and the generated client `generated/prisma/**`. Do not run `prisma migrate` or `db push`. `prisma generate` is OK but not needed.
   - `src/app.module.ts`
   - `src/common/helper/permissions.ts`
   - `src/common/helper/date.ts`
   - `src/module/activity/**`
   - all other existing `src/module/*` and `src/common/*` files, **except** the ones listed under Agent D
   - `package.json` and lockfiles, in both repos. Add no dependencies.
   - Frontend:
     - `src/app/**`
     - `src/components/layout/navigation.ts`, `Header.tsx`, `GlobalSearch.tsx`
     - `src/components/ui/**`
     - `src/lib/**`
     - `src/api/**`, including `schema.d.ts` and `resources.ts`
     - `src/features/auth/**`
     - `src/features/dictionary/**`, which holds the existing pages and already renders your slots
     - `README.md`
     - `docs/openapi.json`
3. **API types:** do not run `npm run gen:api`. Hand-write request and response types in `src/features/<yours>/types.ts`. A final integration step regenerates `docs/openapi.json` and `schema.d.ts`.
4. **Auth:** every new endpoint uses the controller-level guards already in place: `@ApiAuth()` + `@UseGuards(AuthGuard, RolesGuard, PermissionGuard)`. Get the caller with `@UserId()`.
   - Learner endpoints are per-user and need **no permission**.
   - Rows owned by another user return **404**, never 403.
   - Admin mutations use `@RequirePermission(PERMISSIONS.X.Y)`.
5. **Response envelope:** `successRes(data, status?)` → `{ statusCode, data }`. Paginated responses use `paginatedRes(items, total, query)` → `data: { items, meta: { total, page, limit, totalPages } }`. Pagination DTOs come from `src/common/dto/pagination.dto.ts` (`limit` ≤ 100). Validate every DTO with class-validator. The global ValidationPipe uses whitelist + forbidNonWhitelisted. Write UI and error text in Uzbek.
6. **Days and timezone:** calendar days are always **Asia/Tashkent**. Use only `src/common/helper/date.ts`:
   - `tashkentDay(now?)` → `'YYYY-MM-DD'`
   - `dayToDate(day)` → a Date for `@db.Date` columns
   - `dateToDay(date)`
   - `addDays(day, n)`
   - `diffDays(a, b)`
   - `startOfTashkentDay(day)` → the UTC instant of local midnight
   - `isDayString(s)`
7. **Text normalization:** use `normalizeText()` from `src/common/helper/normalize.ts`. It trims, collapses spaces and lowercases, and turns every Uzbek apostrophe variant (`ʻ ʼ ‘ ’ \` ´ ′`) into ASCII `'`. Agent D owns this file but must keep the signature `normalizeText(value: string): string`.
8. **Streak and XP:** the only write path is `ActivityService` (section 1). Nobody writes `user_activity_days` or `user_stats` directly. The one exception: Agent S may update `user_stats.daily_goal_xp`.
9. **Before finishing:**
   - Backend: `npx tsc --noEmit -p tsconfig.json`, `npx eslint src` and `npx jest` must all pass.
   - Frontend: `npx tsc -b --noEmit`, `npm run lint` and `npm run build` must all pass.
   - The user's dev server runs in watch mode on :3000. Don't stop it.
   - Don't commit.
10. **Frontend conventions:** follow the frontend README ("Feature agent contract": UI kit, Uzbek text, design tokens, 360px width and dark mode).
    - Custom react-query keys must start with your resource name (see `features/<x>/api.ts`).
    - A `.tsx` file exports components only.
    - Other agents' features are referenced **only by URL** (string links), never by import. The one exception is the slot components that Phase 0 already wired in.

---

## 1. Shared services (implemented in Phase 0, frozen)

### `ActivityService`: `src/module/activity/activity.service.ts` (global module)

Inject it with `constructor(private readonly activity: ActivityService)`. No module import is needed.

```ts
import { ActivityService } from '../activity/activity.service';
import { XP_RULES, type ActivityKind } from '../activity/activity.logic';

record(userId: number, kind: ActivityKind, xp = 0, now = new Date()): Promise<ActivitySummary>
getSummary(userId: number, now = new Date()): Promise<ActivitySummary>

type ActivityKind = 'review' | 'quiz' | 'card_added' | 'word_saved';
// counters: review→reviews, quiz→quizzes, card_added→newCards, word_saved→savedWords

interface ActivitySummary {
  currentStreak: number;      // effective: 0 if the last active day is before yesterday
  longestStreak: number;
  lastActiveDate: string | null; // 'YYYY-MM-DD'
  activeToday: boolean;
  todayXp: number;
  totalXp: number;
  dailyGoalXp: number;        // default 20
  today: string;              // 'YYYY-MM-DD' (Tashkent)
}

XP_RULES = { REVIEW: 2, QUIZ_CORRECT_ANSWER: 1, QUIZ_COMPLETED: 5, WORD_SAVED: 1, CARD_ADDED: 0 }
```

How `record()` works:

- It upserts today's `user_activity_days` row, adding `xp` and 1 to the kind's counter.
- It updates `user_stats`: the streak goes +1 if yesterday was active, resets to 1 after a gap, and stays unchanged for a second activity on the same day. It also updates `longestStreak` and `totalXp`.
- It runs in a single transaction with a per-user `FOR UPDATE` lock.
- Any recorded activity, including one worth 0 XP, counts the day for the streak.

**Call it only when something new actually happened**, not on idempotent repeats:

| Who | When | Call |
|---|---|---|
| L | A meaning is saved for the first time (toggle on, or added to any list). Saving it again gives nothing: `word_save_rewards` keeps one row per user and meaning | `record(uid, 'word_saved', XP_RULES.WORD_SAVED)` |
| S | Each flashcard review | `record(uid, 'review', XP_RULES.REVIEW)` |
| S | A review card is newly created (single or bulk: one call per created card, or once with the count of cards × 0 XP) | `record(uid, 'card_added', XP_RULES.CARD_ADDED)` |
| S | A quiz is submitted | `record(uid, 'quiz', correct * XP_RULES.QUIZ_CORRECT_ANSWER + XP_RULES.QUIZ_COMPLETED)` |
| D, R | Never | n/a |

Tests: `src/module/activity/activity.service.spec.ts`, `src/common/helper/date.spec.ts` and `src/common/helper/normalize.spec.ts`.

### Frontend shared helpers (Phase 0)

- **`useSpeech()` from `@/lib/speech`** returns `{ supported, speaking, speak(text, lang?, {rate}?), cancel, hasVoice(lang?) }`.
  - `speechLang(shortCode, categoryTitle?)` maps to a BCP-47 tag: `('en','UK')` → `en-GB`, `('en','US')` → `en-US`, `'uz'` → `uz-UZ`.
- **`<SpeakButton text lang? label? className? />` from `@/components/ui`** is a TTS button. It renders nothing when no voice is available.
  - It is already shown next to the headword.
  - It is also shown on pronunciations that have no audio file.
- **`<AudioButton src label />`** plays a recorded audio file. It is exported from `features/dictionary/components/EntryBits.tsx`, so agents may copy it but not import it from there.

---

## 2. Database (migration `20261209200000_learner_features`, already applied)

The migration is additive only:

- `CREATE EXTENSION IF NOT EXISTS pg_trgm`
- 4 enums
- 11 tables
- indexes, including GIN `gin_trgm_ops` indexes on `words.normalized_value` and `meanings.normalized_value`, and a btree index on `meanings.cefr_level`
- FKs, which cascade to User, Word and Meaning (`setBy` and `createdBy` use SET NULL)

Prisma model names:

| Model (table) | Key fields | Owner (writes) |
|---|---|---|
| `WordList` (`word_lists`) | `id, userId, title(128), description?(512), isDefault, isPublic, createdAt, updatedAt` | L |
| `WordListItem` (`word_list_items`) | PK `(listId, meaningId)`, `wordId` (denormalized: set it from `meaning.wordId`), `note?(256)`, `addedAt` | L |
| `ReviewCard` (`review_cards`) | `id, userId, meaningId` (unique together), `easeFactor=2.5, intervalDays=0, repetitions=0, lapses=0, dueAt=now, lastReviewedAt?, removedAt?, createdAt` | S |
| `ReviewLog` (`review_logs`) | `id, cardId, userId, grade: ReviewGrade, prevInterval, newInterval, easeFactor, reviewedAt` | S |
| `QuizAttempt` (`quiz_attempts`) | `id, userId, source: QuizSource, sourceId?, mode: QuizMode, total, correct=0, xpEarned=0, durationMs?, questions: Json` (answer key, never sent to the client), `answers: Json?, createdAt, completedAt?` | S |
| `UserActivityDay` (`user_activity_days`) | PK `(userId, date @db.Date)`, `xp, reviews, quizzes, newCards, savedWords` | ActivityService only |
| `UserStats` (`user_stats`) | PK `userId`, `currentStreak, longestStreak, lastActiveDate?, totalXp, dailyGoalXp=20` | ActivityService (S may update `dailyGoalXp`) |
| `WordOfTheDay` (`word_of_the_day`) | PK `date @db.Date`, `wordId, isManual=false, setById?, createdAt` | D |
| `WordView` (`word_views`) | PK `(userId, wordId)`, `viewCount=1, firstViewedAt, lastViewedAt` | D |
| `SearchHistory` (`search_history`) | `id, userId, query(128), normalizedQuery(128), dictionaryId?` (no FK), `resultCount?, createdAt` | D |
| `WordRelation` (`word_relations`) | `id, wordId, relatedWordId, type: WordRelationType, meaningId?` (a sense of `wordId`), `note?(256), position=1, createdById?, createdAt`, unique `(wordId, relatedWordId, type)` | R |

The four enums:

- `ReviewGrade`: `again | hard | good | easy`
- `QuizMode`: `word_to_meaning | meaning_to_word | typing | mixed`
- `QuizSource`: `saved | list | srs | dictionary`
- `WordRelationType`: `synonym | antonym | related | idiom | phrasal_verb`

Import them from `../../../generated/prisma/client`.

Back-relations added (no new columns):

- `User`: `wordLists`, `reviewCards`, `reviewLogs`, `quizAttempts`, `activityDays`, `stats`, `wordViews`, `searchHistory`, `wordsOfTheDaySet`, `wordRelations`
- `Word`: `listItems`, `wordsOfTheDay`, `views`, `relationsFrom`, `relationsTo`
- `Meaning`: `listItems`, `reviewCards`, `wordRelations`

New permissions are seeded on startup and granted to superadmin:

- `word-relations:create`, `word-relations:update`, `word-relations:delete` (`PERMISSIONS.WORD_RELATIONS.*`)
- `word-of-the-day:update` (`PERMISSIONS.WORD_OF_THE_DAY.UPDATE`)

The frontend `PermissionKey` already includes them.

Shared shapes used in the responses below:

- `PosBrief` = `{ id, title }`
- `MeaningBrief` = `{ id, shortValue, value, cefrLevel }`
- `PronBrief` = `{ value, audio, category: { title } }`
- `WordBrief` = `{ id, value, dictionaryId, partOfSpeech: PosBrief, firstMeaning: MeaningBrief | null }`

`firstMeaning` means the meaning with the lowest `position`, then the lowest `id`, as in `GET /words`.

---

## 3. Agent L: Lists (saved words and personal word lists)

### Owns

- Backend: `src/module/word-list/**`. Add more controllers (for example `saved.controller.ts`) to `word-list.module.ts`.
- Frontend: `src/features/word-lists/**`
  - `routes.tsx`, `nav.ts`, `api.ts`, `types.ts`
  - `pages/ListsPage.tsx`, `pages/ListDetailPage.tsx`
  - the slot `SaveWordButton.tsx`
  - any `components/` and `hooks`

### Rules

- **Default list:** each user has exactly one `isDefault = true` list, titled **"Saqlanganlar"**. Create it lazily, inside a transaction, on the first `GET /word-lists` or the first save.
  - It can't be deleted (400).
  - It can be renamed.
  - `isDefault` is never client-settable.
- **Items are meanings.** Set `wordId` from `meaning.wordId`. Saving a word that has no meanings is impossible, so the button doesn't render.

### Endpoints (no permission; scoped to the caller)

| Method | Path | Body / query | Response `data` |
|---|---|---|---|
| GET | `/word-lists` | — | `{ items: Array<WordList & { itemCount }> }`, default list first, then `createdAt` asc. Replaces the Phase 0 placeholder. |
| POST | `/word-lists` | `{ title: 1..128, description?: ≤512 \| null }` | `WordList & { itemCount: 0 }` (201) |
| GET | `/word-lists/:id` | — | `WordList & { itemCount }` |
| PATCH | `/word-lists/:id` | `{ title?, description? }` | `WordList` |
| DELETE | `/word-lists/:id` | — | `{}` (400 for the default list) |
| GET | `/word-lists/:id/items` | `page, limit, search?` (matches word value or meaning text) | paginated `{ listId, meaningId, wordId, note, addedAt, word: { id, value, dictionaryId, partOfSpeech: PosBrief, pronunciation: PronBrief \| null }, meaning: MeaningBrief }`, `addedAt` desc |
| POST | `/word-lists/:id/items` | `{ meaningId, note?: ≤256 }` | the item. Idempotent: 201 when created, 200 when it already exists. Calls `record(word_saved)` only the first time the user saves that meaning. |
| DELETE | `/word-lists/:id/items/:meaningId` | — | `{}` |
| GET | `/saved/status` | `meaningIds=1,2,3` (≤100) | `{ items: [{ meaningId, inDefault: boolean, listIds: number[] }] }`, only meanings saved in at least one list |
| POST | `/saved/toggle` | `{ meaningId }` | `{ meaningId, saved: boolean, listId }`. Toggles the meaning in the default list. Calls `record(word_saved)` only the first time the user saves that meaning. |

### Frontend

| Item | Detail |
|---|---|
| Routes | `/lists` (grid of lists with counts and a create/edit modal) and `/lists/:id` (item table with remove buttons) |
| Nav | "Mening ro'yxatlarim" (already wired) |
| List detail buttons | "O'rganish" (study) → link to `/study/review?listId=:id`; "Test" → link to `/study/quiz?source=list&sourceId=:id` |
| Slot | `SaveWordButton({ wordId, meaningId?, size?: 'sm'\|'md', className? })` |

`SaveWordButton` details:

- It is rendered:
  - in `MeaningItem`, next to each meaning's "…" menu (`size="md"`)
  - in `WordResultItem`, outside the `<Link>` on the right side (`size="sm"`, `meaningId = firstMeaning?.id`)
- When `meaningId` is missing, it renders `null`.
- It shows a star toggle (`POST /saved/toggle`). An optional popover offers "Ro'yxatga qo'shish…" (add to list…).
- Star states: batch `GET /saved/status` if you can. A per-button query with a shared cache key is acceptable.
- Invalidate `['saved']` and `['word-lists']` after mutations.

---

## 4. Agent S: Study (SM-2 flashcards, quizzes, progress)

### Owns

- Backend: `src/module/study/**`
  - `study.module.ts`, `study.controller.ts`, `study.service.ts`, `dto/`
  - new files: `sm2.ts` + `sm2.spec.ts` (a **pure** SM-2 function with a Jest test), quiz and progress services or controllers
  - All routes stay under `/study`.
- Frontend: `src/features/study/**`
  - pages `StudyPage` (`/study`), `ReviewPage` (`/study/review`), `QuizPage` (`/study/quiz`), `ProgressPage` (`/progress`)
  - slot `StreakBadge.tsx`
  - `api.ts`, `types.ts`

### SM-2

```ts
sm2(card: { easeFactor; intervalDays; repetitions; lapses }, grade: ReviewGrade, now: Date)
  → { easeFactor, intervalDays, repetitions, lapses, dueAt }
```

- Grades map to q: `again` = 1, `hard` = 3, `good` = 4, `easy` = 5.
- If q < 3: `repetitions = 0`, `lapses += 1`, `intervalDays = 0`, `dueAt = now + 10 min`.
- Otherwise: `interval` = 1 when `repetitions` = 0, 6 when `repetitions` = 1, otherwise `round(interval × EF)`. Then `repetitions += 1` and `dueAt = startOfTashkentDay(addDays(tashkentDay(now), interval))`.
- `EF = max(1.3, EF + 0.1 − (5−q)(0.08 + (5−q)·0.02))`.
- Card state:
  - **new:** `lastReviewedAt` is null
  - **learning:** `intervalDays` < 21
  - **mature:** `intervalDays` ≥ 21

### Endpoints (no permission; scoped to the caller)

| Method | Path | Body / query | Response `data` |
|---|---|---|---|
| GET | `/study/streak` | — | `ActivitySummary`. **Already implemented**; keep the shape, because the header badge uses it. |
| GET | `/study/cards/summary` | — | `{ new, learning, mature, dueToday, total }`. Replaces the placeholder. |
| POST | `/study/cards` | `{ meaningId }` | `ReviewCard`. Idempotent (201 or 200). Calls `record(card_added)` only on create. |
| POST | `/study/cards/sync` | `{ listId? }` | `{ created }`. Creates cards for every item of that list, or for all of the user's list items. Uses `createMany({ skipDuplicates: true })`. |
| GET | `/study/queue` | `listId?`, `limit` = 20 (≤50), `newLimit` = 10 | `{ dueCount, newCount, cards: QueueCard[] }` |
| POST | `/study/cards/:id/review` | `{ grade: 'again'\|'hard'\|'good'\|'easy' }` | `{ card, activity: ActivitySummary }`. Writes a `ReviewLog`. Calls `record(review, 2)`. |
| DELETE | `/study/cards/:id` | — | `{}`. Sets `removedAt`, so the queue does not create the card again. Saving the word again or `POST /study/cards` brings the card back with its progress. |
| POST | `/study/quiz` | `{ mode: QuizMode, source: QuizSource, sourceId?, dictionaryId?, cefr?: CefrLevel[], count` = 10 (4..20) `}` | `{ attemptId, mode, total, questions: QuizQuestion[] }`. Creates a `QuizAttempt` with the answer key in `questions`. |
| POST | `/study/quiz/:attemptId/submit` | `{ answers: [{ index, optionId?, text? }], durationMs? }` | `{ attemptId, total, correct, xpEarned, results: [{ index, correct, given, expected: { wordId, word, meaningId, meaning } }], activity: ActivitySummary }`. 409 if already submitted. |
| GET | `/study/quiz/attempts` | `page, limit` | paginated completed attempts `{ id, mode, source, sourceId, total, correct, xpEarned, durationMs, createdAt, completedAt }` |
| GET | `/study/progress` | — | `{ streak: ActivitySummary, heatmap: [{ date: 'YYYY-MM-DD', xp, reviews, quizzes }]` (last 90 Tashkent days, only days with rows, ascending) `, cards: { new, learning, mature, dueToday, total }, savedCount, quiz: { attempts, avgScore: 0..1 } }` |
| PATCH | `/study/progress/goal` | `{ dailyGoalXp: 5..500 }` | `ActivitySummary`. Upserts `user_stats.daily_goal_xp`. |

`GET /study/queue` details:

- It first auto-creates cards for list items that have none (all of the user's lists, or only `listId`).
- It returns due cards (`dueAt <= now`, earliest first), then up to `newLimit` new cards.
- `QueueCard` = `{ id, state, intervalDays, dueAt, meaning: MeaningBrief & { examples: [{ value, usage }] }, word: { id, value, partOfSpeech: PosBrief, pronunciations: PronBrief[], sourceLanguageCode } }`

`POST /study/quiz` details:

- Sources:
  - `saved`: all of the user's list items
  - `list`: `sourceId` is the list id
  - `srs`: due cards
  - `dictionary`: requires `dictionaryId`, with an optional `cefr` filter
- If fewer than 4 meanings are available, return 400 "Kamida 4 ta so'z kerak" (at least 4 words are needed).
- `QuizQuestion` = `{ index, type: 'word_to_meaning'|'meaning_to_word'|'typing', prompt, hint?: { partOfSpeech?, cefrLevel? }, options?: [{ id: 0..3, text }] }`
- **The payload must not contain answers, `meaningId`s or `wordId`s.**
- Distractors come from the same dictionary, preferring the same part of speech, and must be distinct from the answer.
- `mixed` randomizes the type per question.

Grading on submit:

- MCQ: `optionId` must equal the stored correct index.
- Typing: `normalizeText(text) === normalizeText(word.value)`.
- XP is `correct × 1 + 5`.

### Frontend

| Item | Detail |
|---|---|
| Nav | "O'rganish" (`/study`), "Testlar" (`/study/quiz`), "Natijalarim" (`/progress`), all already wired |
| `/study` | Summary and a start button → `/study/review` (reads `?listId=`) |
| `/study/review` | Full-screen card. Space flips; keys 1–4 grade; a progress bar; a "session complete" screen. Use `useSpeech` for TTS. |
| `/study/quiz` | Setup form. Reads `?source=&sourceId=` to prefill. Then play, result and history views. |
| `/progress` | Stat tiles, a 90-day heatmap, a goal ring and card-state bars |
| Slot | `StreakBadge()` in the header before the theme toggle: a flame and `currentStreak` from `GET /study/streak` (query key `['study','streak']`). Invalidate `['study']` after reviews and quizzes. |

---

## 5. Agent D: Discovery (word of the day, history, search)

### Owns

- Backend:
  - `src/module/discovery/**`. Add `history.controller.ts` (`@Controller('me/history')`) and `search.controller.ts` (`@Controller('search')`) to `discovery.module.ts`.
  - **Existing files handed over to D:**
    - `src/common/helper/normalize.ts` (+ spec)
    - `src/module/word/word.service.ts`: only `normalize` → `normalizeText` and `findAll` (CEFR filter, apostrophe-normalized search)
    - `src/module/word/dto/query-word.dto.ts`
    - `src/module/meaning/meaning.service.ts`: only to compute `normalizedValue = normalizeText(dto.normalizedValue ?? dto.value)` on create and update
  - New file `prisma/renormalize.ts`: a one-off re-normalization script, run with `npx tsx prisma/renormalize.ts`. It must:
    - update `words.normalized_value` and `meanings.normalized_value` with `normalizeText`
    - support `--dry-run`
    - skip and report words whose new value would violate `@@unique([dictionaryId, normalizedValue, partOfSpeechId])`
    - never delete anything
- Frontend: `src/features/discovery/**`
  - pages `HistoryPage` (`/history`) and `WordOfTheDayPage` (`/word-of-the-day`)
  - `api.ts`, `types.ts`
  - slots `WordOfTheDayCard.tsx`, `RecentlyViewed.tsx`, `SearchAutocomplete.tsx`, `SearchResults.tsx` and `useRecordView.ts`

### Endpoints

| Method | Path | Body / query | Permission | Response `data` |
|---|---|---|---|---|
| GET | `/word-of-the-day` | `date?=YYYY-MM-DD` (default: today in Tashkent) | — | `{ date, isManual, word: WotdWord \| null }`. Replaces the placeholder. |
| GET | `/word-of-the-day/history` | `limit` = 30 (≤100) | — | `{ items: Array<{ date, isManual, word: WotdWord }> }`, dates ≤ today, newest first |
| PUT | `/word-of-the-day/:date` | `{ wordId }` | `word-of-the-day:update` | `{ date, isManual: true, word: WotdWord }`. Upsert; sets `setById`. |
| POST | `/me/history/views` | `{ wordId }` | — | `{ wordId, viewCount, lastViewedAt }`. Upsert with `viewCount + 1`. 404 for an unknown word. |
| GET | `/me/history/views` | `limit` = 10 (≤50) | — | `{ items: [{ wordId, viewCount, lastViewedAt, word: WordBrief }] }`, `lastViewedAt` desc |
| DELETE | `/me/history/views/:wordId` | — | — | `{}` |
| DELETE | `/me/history/views` | — | — | `{ count }` |
| POST | `/me/history/searches` | `{ query: 1..128, dictionaryId?, resultCount? }` | — | the row (see rules below) |
| GET | `/me/history/searches` | `limit` = 10 (≤50) | — | `{ items: [{ id, query, dictionaryId, resultCount, createdAt }] }`, distinct by `normalizedQuery`, newest first |
| DELETE | `/me/history/searches/:id` | — | — | `{}` |
| DELETE | `/me/history/searches` | — | — | `{ count }` |
| DELETE | `/me/history` | — | — | `{ views, searches }`. Clears both. |
| GET | `/search/suggest` | `q` (1..128), `dictionaryId?`, `limit` = 8 (≤20) | — | `{ items: WordBrief[] }`: prefix match on `normalizedValue` (`normalizeText(q)`), active dictionaries unless `dictionaryId` is given, ordered by length then value |
| GET | `/search/meanings` | `q`, `dictionaryId?`, `cefr?`, `page`, `limit` | — | paginated `{ meaning: MeaningBrief, word: { id, value, dictionaryId, partOfSpeech: PosBrief } }` (reverse search in meanings via `normalizedValue`/`value` contains) |
| GET | `/words` (existing) | adds `cefr?: CefrLevel[]` (repeated or comma-separated) | — | unchanged shape; filters `meanings.some.cefrLevel in`. `search` is normalized with `normalizeText`. |

`WotdWord` is `WordBrief` plus:

- `dictionary: { id, title, sourceLanguageCode }`
- `pronunciations: PronBrief[]` (at most 2)
- `example: { value, usage } | null`, the first example of `firstMeaning`

Word of the day rules:

- Auto-pick **only for today** when the row is missing. Past or future dates without a row return `word: null`.
- The pick is a random word that:
  - is in an active dictionary
  - has at least one meaning (prefer words that also have an example)
  - was not used in the last 365 days
- Insert it and catch P2002 by re-reading.

Search history rules (`POST /me/history/searches`):

- If the same `normalizedQuery` was saved in the last 10 minutes, update that row (`createdAt`, `resultCount`) instead of inserting.
- Keep at most 100 rows per user.

### Frontend

- **`useRecordView(wordId | undefined)`** is called on every render of the word page. Send `POST /me/history/views` once per `wordId` (`useEffect`). Swallow errors silently.
- **`<WordOfTheDayCard />`** and **`<RecentlyViewed />`** are rendered on the home page, between the results and "Faol lug'atlar" (active dictionaries), in a `grid lg:grid-cols-2` wrapper that is hidden while empty.
  - The WotD card shows the word, IPA, a `SpeakButton`/`AudioButton`, the first meaning and the example, plus a link to `/words/:id`.
  - It may render `SaveWordButton` from `@/features/word-lists/SaveWordButton`, an allowed slot import.
- **`<SearchAutocomplete value onChange delay? dictionaryId? placeholder? className? inputClassName? autoFocus? aria-label? />`** is used by:
  - the header `GlobalSearch` (`delay` = 0; inside a `<form>`, where Enter submits → `/?q=`)
  - the home hero (`delay` = 350)

  Add:
  - the suggestions dropdown (↑/↓/Enter/Esc; `preventDefault` on Enter when an item is highlighted; navigate to `/words/:id`)
  - recent searches when the input is empty and focused
  - `POST /me/history/searches` on submit or selection

  Keep the props backward compatible.
- **`<SearchResults q dictionaryId page onPageChange dictTitles />`** is the home results block. Phase 0 moved it out of HomePage. Add:
  - CEFR filter chips (URL param `cefr`)
  - "So'zlar" / "Ma'nolarda" (words / in meanings) tabs (URL param `in=meanings`)
  - the meanings-result list
  - optionally, recording the search after results settle

  It may keep importing `WordResultItem` and `HOME_RESULTS_LIMIT` from `features/dictionary`.
- **Pages:** `/history` (views and searches, with clear buttons) and `/word-of-the-day` (archive). For admins, add a "Kun so'zini almashtirish" (change the word of the day) action guarded by `<Can perm="word-of-the-day:update">`.

---

## 6. Agent R: Relations (synonyms, antonyms, related words, idioms, phrasal verbs)

### Owns

- Backend: `src/module/word-relation/**`
- Frontend: `src/features/word-relations/**`
  - the slot `WordRelationsSection.tsx`
  - `components/LinkWordModal.tsx`, `api.ts`, `types.ts`
  - `routes.tsx` and `nav.ts`, which are empty for now

### Semantics

- A row means `wordId --type--> relatedWordId`.
  - **Symmetric types** (`synonym`, `antonym`, `related`) are stored as two rows, A→B and B→A. Create and delete both in one transaction. With `symmetric: false`, only one row is stored.
  - **Directional types** (`idiom`, `phrasal_verb`): A→B means "B is an idiom or phrasal verb of A".
    - On A's page it is listed under "Iboralar" (idioms) or "Frazali fe'llar" (phrasal verbs), with `direction: 'out'`.
    - On B's page it shows as `direction: 'in'`, meaning "the base word".
- Validation:
  - `wordId ≠ relatedWordId`
  - both words exist
  - `meaningId`, if given, must belong to `wordId`
  - a duplicate `(wordId, relatedWordId, type)` returns 409
- Phrases and phrasal verbs are ordinary `Word`s. No new content model is needed.

### Endpoints

| Method | Path | Body / query | Permission | Response `data` |
|---|---|---|---|---|
| GET | `/word-relations` | `wordId` (required) | — | `{ wordId, groups: [{ type, direction: 'out'\|'in', items: [{ id, type, direction, meaningId, note, position, word: WordBrief }] }] }`. Includes out rows, plus in rows **only for idiom and phrasal_verb**. Ordered by type, then position, then id. Replaces the placeholder. |
| POST | `/word-relations` | `{ wordId, relatedWordId, type, meaningId?, note?: ≤256, position?, symmetric?: boolean }` | `word-relations:create` | `{ items: WordRelation[] }` (1 or 2 rows, 201). `symmetric` defaults to true for synonym/antonym/related and is always false for idiom/phrasal_verb. |
| PATCH | `/word-relations/:id` | `{ note?, position?, meaningId? }` | `word-relations:update` | `WordRelation` |
| DELETE | `/word-relations/:id` | `pair?: boolean` (default true: also delete the reverse row of the same type) | `word-relations:delete` | `{ count }` |

### Frontend

**`<WordRelationsSection wordId dictionaryId? />`** is rendered on the word page after the meanings card. It renders `null` when there are no relations and the user can't create any.

It shows chips grouped by type, each linking to `/words/:id`:

| Type | Uzbek label | English |
|---|---|---|
| synonym | Sinonimlar | Synonyms |
| antonym | Antonimlar | Antonyms |
| related | Bog'liq so'zlar | Related words |
| idiom | Iboralar | Idioms |
| phrasal_verb | Frazali fe'llar | Phrasal verbs |
| incoming | Asosiy so'z | Base word |

The admin action "Bog'lash" (link) is guarded by `<Can perm="word-relations:create">`. It opens a modal with:

- a word search picker using `GET /words?search=&dictionaryId=&limit=10`
- a type select
- an optional sense (meaning) select
- a note field
- a "symmetric" checkbox

Removing a chip with an × is guarded by `word-relations:delete`. Invalidate `['word-relations']` after mutations.

---

## 7. Slots already wired in existing files (Phase 0; do not edit the host files)

| Host file | Slot | Owner |
|---|---|---|
| `components/layout/Header.tsx` | `<StreakBadge />` | S |
| `components/layout/GlobalSearch.tsx` | `<SearchAutocomplete … />` | D |
| `features/dictionary/pages/HomePage.tsx` | `<SearchAutocomplete delay={350} … />`, `<SearchResults … />`, `<WordOfTheDayCard />`, `<RecentlyViewed />` | D |
| `features/dictionary/pages/WordDetailPage.tsx` | `useRecordView(w?.id)` | D |
| `features/dictionary/pages/WordDetailPage.tsx` | `<WordRelationsSection wordId dictionaryId />` | R |
| `features/dictionary/pages/WordDetailPage.tsx` | `<SpeakButton>` (shared, done) | — |
| `features/dictionary/components/word/MeaningItem.tsx` | `<SaveWordButton wordId meaningId size="md" />` | L |
| `features/dictionary/components/WordResultItem.tsx` | `<SaveWordButton wordId meaningId size="sm" />` (outside the Link) | L |
| `features/dictionary/components/word/PronunciationList.tsx` | TTS `SpeakButton` for pronunciations without audio (shared, done) | — |

Wiring that is already done:

- Router: `app/router.tsx` spreads `wordListsRoutes`, `studyRoutes`, `discoveryRoutes` and `wordRelationsRoutes`.
- Nav: `components/layout/navigation.ts` spreads each feature's `navItems`.

Change only your own `routes.tsx` and `nav.ts`.

Slot props are a contract. Keep the exported names and props backward compatible. You may add optional props, but the host file will not pass them.

---

## 8. Final integration step (not part of any feature agent)

1. Restart or confirm the backend.
2. Export `/docs-json` to `Vocabulary-frontend/docs/openapi.json`, then run `npm run gen:api`.
3. Optionally replace the hand-written `features/*/types.ts` with generated types.
4. Update the frontend README ownership table.
5. Run `npx tsx prisma/renormalize.ts --dry-run`, then run it for real.
6. Seed demo data (lists, reviews, 7 days of activity, relations, a word of the day).
7. Run the full lint, typecheck, test and build suite in both repos.
