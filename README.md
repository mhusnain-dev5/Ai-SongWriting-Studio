# AI Songwriting Studio

An AI-powered web application that generates song lyrics and music production prompts from users' ideas. It includes user accounts, usage credits, and generation history.

**Live Application:** https://ai-song-writing-studio.vercel.app/

**GitHub Repository:** https://github.com/mhusnain-dev5/Ai-SongWriting-Studio

## Features

- **AI Lyrics Generator:** Generate structured song lyrics using a topic, genre, mood, and language.
- **Music Prompt Generator:** Create music production prompts using an idea, genre, mood, instruments, vocal style, and tempo.
- **User Authentication:** Sign up and log in using Supabase Auth with email confirmation.
- **Credit System:** New users receive 10 credits. Lyrics generation costs 5 credits, and music prompt generation costs 2 credits.
- **Generation History:** View and copy previously generated lyrics and music prompts.
- **Protected Pages:** Restrict access to authenticated users.
- **User Data Protection:** Use PostgreSQL Row Level Security (RLS) to scope user data.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Full-stack application framework |
| React | User interface |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Supabase Auth | User authentication |
| Supabase PostgreSQL | Database and credit management |
| Groq API | AI text generation |
| `openai/gpt-oss-20b` | AI model used for generation |
| Vercel | Application deployment |

## Application Architecture

```mermaid
flowchart LR
    B[Browser] --> A[Next.js API Routes]
    A -->|Verify user and check credits| S[(Supabase PostgreSQL)]
    A -->|Generate text| G[Groq API]
    A -->|Save result and charge credits| S
    A -->|Return result and balance| B
```

### API Endpoints

| Endpoint | Method | Purpose |
|---|---|---|
| `/api/generate-lyrics` | POST | Generate song lyrics |
| `/api/generate-music-prompt` | POST | Generate music production prompts |

## Engineering Decisions

- **Server-side API key protection:** The Groq API key is kept on the server. The browser does not call Groq directly.
- **Authentication and validation:** API routes verify the authenticated user and validate incoming requests before processing them.
- **Credit management:** The application checks the user's available credits before making an AI request.
- **Database-level credit handling:** The `complete_generation` PostgreSQL function re-checks the available balance and records the generation and credit transaction together.
- **Failed generation handling:** Credits are not charged when the AI request fails before the database completion operation.
- **User data isolation:** Row Level Security policies restrict access to user-specific records.

## Database Design

The application uses three main PostgreSQL tables.

| Table | Purpose |
|---|---|
| `profiles` | Stores user profiles and credit balances |
| `generations` | Stores generation inputs and generated content |
| `credit_transactions` | Records credit additions and deductions |

The `complete_generation` database function handles the final credit check and stores the generation and corresponding credit transaction in the same database operation.

## Local Setup

### Requirements

- Node.js 22 or later
- npm
- A Supabase project
- A Groq API key

### Installation

Clone the repository:

```bash
git clone https://github.com/mhusnain-dev5/Ai-SongWriting-Studio.git
```

Move into the project directory:

```bash
cd Ai-SongWriting-Studio
```

Install dependencies:

```bash
npm install
```

Create your environment file:

```bash
cp .env.example .env.local
```

Add the required Supabase and Groq credentials using the variable names provided in `.env.example`.

### Supabase Configuration

In your Supabase project:

1. Create the `profiles`, `generations`, and `credit_transactions` tables.
2. Configure the required Row Level Security policies.
3. Create the sign-up profile trigger.
4. Create the `complete_generation` PostgreSQL function.
5. Add the local authentication redirect URL:

```text
http://localhost:3000/**
```

### Start the Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## Validation and Checks

The following checks were run during development:

**TypeScript:**

```bash
npx tsc --noEmit
```

**ESLint:**

```bash
npx eslint .
```

**Production Build:**

```bash
npm run build
```

### Manual Testing

The following application flows were tested manually:

- User sign-up and email confirmation
- User login and dashboard access
- Generation history
- Copying generated content
- Production authentication redirect

There is currently no automated test suite.

## Known Limitations

- Credits are checked before the AI request and charged after successful generation. Simultaneous requests can therefore reach Groq before either request completes its final database credit check.
- The application does not currently have its own API rate-limiting mechanism.
- Groq's free tier has usage and request limits.
- Automated API and database tests have not yet been added.

## Planned Improvements

1. **Automated Testing:** Add tests for API routes, authentication, and the credit management function.
2. **History Management:** Add search, filtering, and deletion options to generation history.
3. **More Generation Controls:** Add song structure and rhyme controls to give users more control over generated lyrics.

## AI Assistance and Development Tools

AI tools were used as supporting tools during development and documentation.

**ChatGPT**
- Used for technical research, debugging support, and reviewing selected implementation details.
- Helped investigate errors and understand implementation approaches.
- Assisted with reviewing parts of the application during development.

**Claude**
- Used to assist with preparing and organizing the project README documentation.

**Groq API**
- Used as the application's AI generation provider.
- The `openai/gpt-oss-20b` model generates lyrics and music production prompts.
- Groq is used by the application itself, not as a development assistant.

Examples of development tasks discussed with AI tools included:
- Reviewing approaches for Supabase authentication and protected pages.
- Investigating credit handling and database operations.
- Debugging application issues and reviewing UI implementation.
- Organizing the project documentation.

AI tools provided assistance, but the application implementation, integration, testing, and deployment were part of the development work.

## Developer

**Muhammad Husnain**

Full Stack Software Engineer

- [GitHub](https://github.com/mhusnain-dev5)
- [LinkedIn](https://linkedin.com/in/muhammad-husnain-full-stack-engineer)
