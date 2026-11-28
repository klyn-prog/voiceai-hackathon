# ChitChamp 🗣️⭐

**A free, friendly voice-AI coach for the Singapore PSLE English Oral exam (Primary 5–6).**

Children practise the exam's *Stimulus-Based Conversation*: they look at a real photo, then chat with a warm AI examiner who asks follow-up questions like a real one. They also build a "Story Vault" of their own real-life experiences to use as examples, and get gentle, rubric-inspired feedback.

> Our feedback is inspired by the PSLE Oral format. It is **not** official SEAB marking.

## Status

Built in phases.
- **Phase 1 (done):** parent accounts, consent, child profiles, parent PIN, invite codes, and real data deletion.
- **Phase 2 (done):** design system and a clickable prototype of the main screens, using fake data. No login is needed to see them:
  - **`/prototype`**: splash, home, theme picker, photo drill with the prep timer, live conversation with the examiner, feedback, Story Vault and progress.
  - **`/design`**: every colour, font and component on one page.
  - It can also be installed as a home-screen app (PWA).
- **Live voice (done):** at **`/talk`** you really talk to Mrs Lim using your voice, powered by the Inworld Realtime API over WebRTC. Our server creates a short-lived token, so the API key never reaches the browser, and audio is never recorded. To use it, add `INWORLD_API_KEY` (a Realtime-only key) to `.env.local`. Allow the microphone when the browser asks.
- **Not built yet:** AI scoring of the conversation (the feedback screen uses example data), the Story Vault interviewer, admin pages and real exam photos.

## Look and feel (v2)

- **Chip, the mascot:** a speech bubble with big eyes, "the chit-chat champ". Chip guides children around the app, and Mrs Lim stays the examiner in the exam room.
- **Type:** Fredoka Bold for the logo, headings and buttons, DM Sans for reading, and Lexend as the easy-read (dyslexia-friendly) option.
- **Colour:** solid blocks on cream, with no tints or gradients. Coral means "do this", mint/teal means "you", sun means rewards, and each exam theme owns one bold colour. Every pairing passes WCAG AA, and right/wrong is never shown by colour alone.
- **Shapes:** big pill cards with illustrations running off the edge, colourful theme tiles with "theme buddy" eyes, chunky buttons that sink when pressed, and a tab bar with a raised mic button.
- **Calm by design:** the timer turns amber in the last minute and never red or flashing. Celebrations are short and skippable, and everything honours "reduce motion".
- **One theme file:** `src/app/theme.css`. You can see everything at `/design`.
- **Examiners are settings, not code:** each one is a file in `src/config/personas/`, and the placeholder art can be swapped for an illustrator's Rive animation.
- **Art:** all original. Sources and licences are in `assets/README.md`.

## Privacy and safety by design

- **Parent first.** A parent creates the account and gives consent before a child can use it. Children only ever give a first name or nickname.
- **Parent PIN.** Children use the app on a parent's logged-in device. Settings and deleting data are locked behind a 4-digit parent PIN.
- **Really delete.** Deleting a child or an account removes all linked data at once, including the database's temporary files. Automated tests check this.
- **No audio is kept.** Only transcripts and scores are stored (from Phase 3).
- **Local by default.** All data lives in one database file on the computer running ChitChamp (`data/chitchamp.db`). It is never uploaded to GitHub.
- Passwords and PINs are stored only as scrambled hashes (scrypt). Logins lock after repeated wrong guesses.

## Run it on your computer

You need **Node.js 24** (download the "LTS" version from nodejs.org).

```bash
git clone <this repository's URL>
cd voiceai-hackathon
npm install
cp .env.example .env.local
```

Open `.env.local` and fill it in:
- `APP_SECRET`: paste the output of `node -e "console.log(require('crypto').randomBytes(32).toString('base64url'))"`
- `ADMIN_EMAILS`: the email you'll sign up with (this makes you the admin)
- `INVITE_CODES_REQUIRED`: `false` to let anyone sign up, `true` for invite-only

Then start it:

```bash
npm run dev
```

and open **http://localhost:3000**. The database is created automatically the first time.

**On a phone:** run `npm run phone` instead (this builds the finished version, which phones can use). Connect the phone to the same Wi-Fi and open your computer's address with `:3000` at the end, for example `http://192.168.1.20:3000`. On a Mac, find the address in **System Settings → Wi-Fi → Details → IP address**.

## Useful commands

| Command | What it does |
|---|---|
| `npm run dev` | Starts ChitChamp on your computer (for development). |
| `npm run phone` | Starts the finished version so phones on the same Wi-Fi can use it. |
| `npm test` | Runs the automated tests. |
| `npm run seed-demo` | Resets the demo family (Mei and Jun) to fresh. |

### Quick demo (no sign-up)

With `DEMO_LOGIN=true` in `.env.local` (the default in `.env.example`), the home page shows **"▶ Try the demo — no login needed"**. It opens a ready-made demo family with two children, Mei (P5) and Jun (P6). The parent PIN, **2468**, is shown on the PIN screen. Turn this off if real families use your copy.
| `npm run create-invite -- 3 "Tan family"` | Makes an invite code that 3 families can use (you can also do this at `/admin`). |
| `npm run reset-password -- parent@example.com` | Gives a parent a temporary password if they forget theirs. |

## Settings

- **Numbers** (preparation time, daily limits, PIN rules) are in `src/config/app.ts`.
- **Secret keys and switches** are in `.env.local`, which is never uploaded. `.env.example` lists every setting.

## How it's built

- **Next.js 16** (React) in TypeScript. Pages that need the login sit inside `<Suspense>` because of Next.js "Cache Components". See `AGENTS.md`.
- **Database:** SQLite, built into Node.js (`node:sqlite`), in a single file. All data access goes through `src/lib/store.ts`, so it can be swapped for a hosted database later.
- **Database changes:** SQL files in `db/migrations/` are applied automatically on start. Every table holding family data must reference `parents` or `children` with `on delete cascade`.
- **Coming in later phases:** Inworld Realtime API (live voice examiner) and the OpenAI API (scoring, Story Cards, safety checks), each behind a small adapter so it can be swapped.

## Licence

Code: see `LICENSE` (to be added). Artwork credits will be listed in `assets/README.md`.
