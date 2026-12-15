# AI Songwriting Studio

An AI-powered songwriting application that helps users generate song lyrics and music prompts based on their creative ideas.

Built with **Next.js, TypeScript, Tailwind CSS, Supabase, and Groq AI**.

## Features

### 1. AI Lyrics Generator
- Generate song lyrics from a user-provided topic.
- Choose a music genre.
- Select the mood.
- Select the output language.
- View the generated lyrics in a readable format.
- Save generated lyrics to generation history.

### 2. AI Music Prompt Generator
- Generate detailed music prompts from a creative idea.
- Choose a genre and mood.
- Configure music-related options such as instruments, vocal style, and energy.
- View and copy the generated music prompt.
- Save generated prompts to history.

### 3. Authentication
- User registration and login with Supabase Authentication.
- Email confirmation support.
- Protected dashboard and history pages.
- User-specific data access.

### 4. Credit System

Each new user receives 10 credits after registration.

| Action | Credit Cost |
|---|---:|
| New account | 10 credits |
| Generate lyrics | 5 credits |
| Generate music prompt | 2 credits |

Credits are deducted only after successful AI generation and database storage.

If an AI request fails, credits are not deducted. Users cannot generate content when their available credits are insufficient.

### 5. Generation History
- View previously generated lyrics and music prompts.
- View the input used for each generation.
- View generated output and credits used.
- Copy previously generated content.

### 6. User Interface
- Dark interface with purple and indigo accents.
- Responsive layout.
- Loading and error states.
- Dedicated dashboard, login, signup, and history pages.

## Technology Stack

| Technology | Purpose |
|---|---|
| Next.js 16 | Application framework |
| React | UI development |
| TypeScript | Type safety |
| Tailwind CSS | Styling |
| Supabase | Authentication and database |
| PostgreSQL | Data storage |
| Groq API | AI text generation |
| `openai/gpt-oss-20b` | AI model |
| React Markdown | Rendering generated Markdown |
| Vercel | Planned deployment platform |

## Application Architecture

The application uses Next.js API routes for server-side AI generation.

The main generation flow is:

1. User submits a form.
2. The server verifies the authenticated user.
3. The server validates the request.
4. Available credits are checked.
5. The server sends the request to Groq AI.
6. The generated result is saved through a Supabase database function.
7. Credits are deducted and the result is returned to the user.

The database function handles generation storage and credit deduction together, helping prevent users from being charged for failed requests.

### API Routes

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/generate-lyrics` | Generate song lyrics |
| POST | `/api/generate-music-prompt` | Generate music prompts |

### Database Tables

- `profiles`: Stores user profiles and available credits.
- `generations`: Stores generated lyrics and music prompts.
- `credit_transactions`: Records credit changes.

Row Level Security (RLS) is enabled to protect user data.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js 22 or later
- npm
- A Supabase account
- A Groq API account

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### 2. Open the Project

```bash
cd ai-songwriting-studio
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root.

Add the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
GROQ_API_KEY=your_groq_api_key
```

Replace the placeholder values with your own credentials.

**Important:** Never commit your `.env` file or expose your Groq API key in client-side code.

### 5. Configure Supabase

Create a Supabase project and configure the database with the required tables, Row Level Security policies, signup profile trigger, and `complete_generation` database function.

The application requires these tables:

- `profiles`
- `generations`
- `credit_transactions`

Configure Supabase Authentication and email confirmation as required.

### 6. Run the Development Server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### 7. Production Build

Run the following commands to check the project:

```bash
npx tsc --noEmit
npx eslint .
npm run build
```

## AI Provider and Model

**Provider:** Groq

**Model:** `openai/gpt-oss-20b`

The application uses Groq's API for AI-generated lyrics and music prompts.

The API key is stored in a server-side environment variable and is not exposed to the browser.

**Free-tier information:** Groq's available free access, rate limits, and usage restrictions depend on its current account and model policies. Check the [Groq documentation](https://console.groq.com/docs) for current details.

## AI Usage Disclosure

AI was used as a development assistant during this project.

It helped with:
- Understanding and planning application requirements.
- Reviewing and debugging code.
- Improving UI layout and styling.
- Reviewing implementation and error handling.
- Improving project documentation.

The application itself uses the Groq API to generate lyrics and music prompts from user input.

AI-generated code and suggestions were reviewed, tested, and adjusted during development.

### Example AI Generation Instructions

**Lyrics generation:**

"Write original song lyrics based on the user's topic, selected genre, mood, and language. Organize the lyrics into suitable song sections, such as verses, chorus, and bridge. Return clear and structured lyrics."

**Music prompt generation:**

"Create a detailed music production prompt based on the user's idea, genre, mood, instruments, vocal style, and energy. Describe the musical arrangement, atmosphere, and sound characteristics clearly."

## Testing

The following development checks have been completed:

- TypeScript check: Passed.
- ESLint check: Passed.
- Production build: Passed.
- Signup and email confirmation: Tested.
- Login and dashboard access: Tested.
- Generation history display: Tested.
- Generated content and copy controls: Tested.

Further testing should cover:
- Successful lyrics generation.
- Successful music prompt generation.
- Credit deduction after successful generation.
- No credit deduction after failed generation.
- Insufficient-credit rejection.
- User data isolation between accounts.
- Production deployment and authentication redirects.

## Test Account

**Application URL:** [ADD DEPLOYED APPLICATION URL]

**Test email:** [ADD TEST ACCOUNT EMAIL]

**Test password:** [SHARE SECURELY WITH THE ASSESSMENT TEAM, NOT IN THIS PUBLIC README]

For security, use a dedicated test account rather than sharing personal account credentials.

## Planned Improvements

The following improvements could be completed with approximately two additional hours of development:

1. **Improve generation controls:** Add more customization options for song structure, rhyme style, and musical arrangement.

2. **Improve history management:** Add search, filtering, and deletion options to make saved generations easier to manage.

3. **Improve error handling and testing:** Add more automated tests for API routes, credit transactions, and failed AI requests.

## Deployment

The application is planned for deployment on Vercel.

Deployment requires the Supabase and Groq environment variables to be configured in the Vercel project settings.

See the [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more information.

## Author

**Muhammad Husnain**

Full Stack Engineer

GitHub: https://github.com/mhusnain-dev5