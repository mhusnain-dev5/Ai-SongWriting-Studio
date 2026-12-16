# AI Songwriting Studio

An AI-powered songwriting platform that enables users to generate original song lyrics and structured music production prompts based on their creative ideas.

**Live Application:** https://ai-song-writing-studio.vercel.app/

**GitHub Repository:** https://github.com/mhusnain-dev5/Ai-SongWriting-Studio

## Overview

AI Songwriting Studio provides two AI-powered generation tools in a single application:

- **Lyrics Generator:** Generates structured song lyrics based on topic, genre, mood, and language.
- **Music Prompt Generator:** Creates detailed music production prompts based on musical ideas, genre, mood, instruments, vocal style, and energy.

The application includes user authentication, a credit-based usage system, persistent generation history, and server-side AI integration.

The system was designed with particular attention to secure API handling, user-specific data access, and consistent credit transactions.

## Core Features

### 1. AI Lyrics Generator

- Generate lyrics from user-provided topics.
- Select genre, mood, and language.
- Generate structured lyrics with appropriate song sections.
- Render generated content in a readable format.
- Store generated lyrics in the user's history.

### 2. AI Music Prompt Generator

- Generate detailed music production prompts.
- Configure genre and mood.
- Select instruments and vocal style.
- Customize tempo and energy.
- Display and copy generated prompts.
- Save generated prompts to history.

### 3. Authentication and User Management

- User registration and login through Supabase Authentication.
- Email confirmation support.
- Protected dashboard and history pages.
- Authenticated user identification on server-side API requests.
- User-specific database access through Row Level Security.

### 4. Credit Management

Each new user receives 10 credits.

| Operation | Credit Cost |
|---|---:|
| Account registration | 10 initial credits |
| Lyrics generation | 5 credits |
| Music prompt generation | 2 credits |

Credit management follows these rules:

- Credits are deducted only after successful AI generation.
- Failed generation requests do not consume credits.
- Requests with insufficient credits are rejected.
- Credit balances are maintained in the database.
- Credit changes are recorded in a transaction history.

### 5. Generation History

- View previously generated content.
- Access the original generation inputs.
- Review generated outputs.
- Track credits used for each generation.
- Copy previously generated content.

### 6. User Interface

- Responsive application layout.
- Dark interface with purple and indigo styling.
- Dedicated authentication pages.
- Dashboard with credit balance.
- Separate generation interfaces.
- Loading, success, and error states.

---

## Technology Stack

| Technology | Implementation |
|---|---|
| Next.js 16 | Application framework and server-side API routes |
| React | Component-based user interface |
| TypeScript | Application type safety |
| Tailwind CSS | Responsive styling |
| Supabase Auth | Authentication and session management |
| PostgreSQL | Relational data storage |
| Supabase | Database access and backend services |
| Groq API | AI text generation |
| `openai/gpt-oss-20b` | Language model |
| React Markdown | Generated content rendering |
| Vercel | Production deployment |

---

## System Architecture

The application follows a server-side generation architecture using Next.js API routes, Supabase Authentication, and PostgreSQL.

### Generation Workflow

1. The user submits a lyrics or music prompt request.
2. The server validates the request and identifies the authenticated user.
3. The application checks the user's available credit balance.
4. The server sends the generation request to the Groq API.
5. The generated response is received and processed.
6. The application calls the `complete_generation` PostgreSQL function.
7. The database function validates the available credits and records the generation and credit transaction.
8. The generated result and updated credit balance are returned to the client.

The Groq API key remains on the server and is not exposed to the browser.

### API Endpoints

| Method | Endpoint | Responsibility |
|---|---|---|
| POST | `/api/generate-lyrics` | Process lyrics generation requests |
| POST | `/api/generate-music-prompt` | Process music prompt generation requests |

### Database Design

The application uses three primary PostgreSQL tables.

**profiles**

Stores user profile information and available credits.

**generations**

Stores generated lyrics, music prompts, input data, and generation records.

**credit_transactions**

Maintains records of credit changes and related transactions.

### Data Security

- Row Level Security is enabled on the database tables.
- User-specific records are protected by database policies.
- Authentication is validated on server-side generation requests.
- The Groq API key is stored in a server-side environment variable.
- Database operations use the authenticated user's identity.

### Credit Transaction Integrity

Credit deduction and generation storage are handled through a PostgreSQL function named `complete_generation`.

The function performs a conditional credit update and records the generation and credit transaction as part of the same database operation.

This approach provides transaction-level consistency and helps prevent concurrent requests from spending the same available credits.

If the user does not have sufficient credits, the database operation is rejected.

---

## AI Integration

**Provider:** Groq

**Model:** `openai/gpt-oss-20b`

Groq is integrated through server-side API routes for both generation features.

### Provider Selection

Groq was selected because it provides an accessible API and JavaScript SDK for integrating language models into server-side applications.

The `openai/gpt-oss-20b` model was selected for the application's text generation requirements, including structured lyrics and detailed music production prompts.

The assessment implementation uses Groq's Free tier.

### API Integration Considerations

- API credentials are stored in server-side environment variables.
- AI requests are processed through Next.js API routes.
- Provider errors are handled by the application.
- Generation results are persisted in PostgreSQL.
- Credit deduction occurs after successful generation.

### Provider Limitations

The Free tier is subject to model-specific rate limits and account usage restrictions. These limits can affect request availability and throughput.

For a larger production deployment, the integration can be adapted to another AI provider or a paid usage plan.

### Provider Replacement Strategy

The AI integration is isolated from the main user interface and credit management flow.

Replacing Groq would involve implementing the new provider's API integration, configuring its server-side credentials, adapting the request and response handling, and testing the generation workflow.

Official documentation: https://console.groq.com/docs

---

## Local Development Setup

### Prerequisites

- Node.js 22 or later
- npm
- Supabase project
- Groq API account

### 1. Clone the Repository

```bash
git clone https://github.com/mhusnain-dev5/Ai-SongWriting-Studio.git
```

### 2. Navigate to the Project

```bash
cd Ai-SongWriting-Studio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GROQ_API_KEY=your_groq_api_key
```

Use your own Supabase and Groq credentials.

Never commit `.env` files or expose private API credentials in client-side code.

### 5. Configure Supabase

Create a Supabase project and configure:

- `profiles` table.
- `generations` table.
- `credit_transactions` table.
- Row Level Security policies.
- Signup profile trigger.
- `complete_generation` PostgreSQL function.
- Authentication and email confirmation settings.

Configure the authentication redirect URLs for local development and production.

```text
http://localhost:3000/**
https://ai-song-writing-studio.vercel.app
https://ai-song-writing-studio.vercel.app/**
```

### 6. Start the Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### 7. Run Development Checks

```bash
npx tsc --noEmit
npx eslint .
npm run build
```

---

## Testing and Validation

The following development checks have been completed:

| Check | Result |
|---|---|
| TypeScript validation | Passed |
| ESLint validation | Passed |
| Production build | Passed |
| Signup and email confirmation | Tested |
| Login and dashboard access | Tested |
| Generation history display | Tested |
| Generated content display | Tested |
| Copy functionality | Tested |
| Production authentication redirect | Tested |
| Vercel deployment | Completed |

### Expected Credit Behavior

| Test Scenario | Expected Behavior |
|---|---|
| New user registration | Receives 10 credits |
| Successful lyrics generation | Deducts 5 credits |
| Successful music prompt generation | Deducts 2 credits |
| Failed AI request | No credit deduction |
| Insufficient credit balance | Request rejected |

The credit system uses a database-side operation to maintain consistent credit updates and generation records.

---

## AI Development Tool Disclosure

**Development assistance:** ChatGPT

ChatGPT was used as a supporting tool for technical research, debugging, and reviewing selected implementation details.

Application architecture, technology selection, implementation decisions, code changes, testing, and deployment were handled as part of the development process.

The application uses Groq, not ChatGPT, for its actual lyrics and music prompt generation functionality.

---

## Potential Future Improvements

The following enhancements could be implemented in a future iteration:

1. **Advanced Generation Controls:** Add song structure customization, rhyme schemes, lyrical length, and more detailed music arrangement settings.

2. **History Management:** Introduce search, filtering, sorting, and deletion functionality for saved generations.

3. **Automated Testing:** Expand test coverage for API endpoints, authentication, database transactions, concurrent credit requests, and AI provider failures.

---

## Deployment

The application is deployed on Vercel.

**Production URL:** https://ai-song-writing-studio.vercel.app/

Production environment variables are configured through Vercel project settings.

The deployed application uses Supabase for authentication and database services and Groq for AI generation.

Deployment documentation: https://nextjs.org/docs/app/building-your-application/deploying

---

## Author

**Muhammad Husnain**

Full Stack Engineer

- GitHub: https://github.com/mhusnain-dev5
- Project Repository: https://github.com/mhusnain-dev5/Ai-SongWriting-Studio