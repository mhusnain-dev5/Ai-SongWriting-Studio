
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import ReactMarkdown from "react-markdown";
import CopyButton from "@/components/copy-button";

export default async function HistoryPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error: authError,
  } = await supabase.auth.getUser();

  if (authError || !user) {
    redirect("/login");
  }

  const { data: generations, error } = await supabase
    .from("generations")
    .select("id, type, input_data, output, credits_used, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error("Could not load generation history.");
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#080711] px-4 py-8 text-white sm:px-6 sm:py-12">
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-purple-700/15 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 top-96 h-80 w-80 rounded-full bg-indigo-700/15 blur-[120px]" />

      <div className="relative mx-auto max-w-5xl">
        <header className="mb-10 flex flex-wrap items-center justify-between gap-5">
          <div>
            <Link
              href="/dashboard"
              className="mb-6 inline-flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
              Back to Dashboard
            </Link>

            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Generation <span className="text-purple-400">History</span>
            </h1>

            <p className="mt-2 text-sm text-gray-400 sm:text-base">
              All your previously generated lyrics and music prompts in one place.
            </p>
          </div>

          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/10 px-4 py-2.5 text-sm font-medium text-purple-300 transition hover:border-purple-400/50 hover:bg-purple-500/20"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
            Create New
          </Link>
        </header>

        <section className="mb-8 rounded-2xl border border-white/10 bg-white/[0.03] p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm text-gray-400">Total generations</p>
              <p className="mt-1 text-3xl font-bold text-white">
                {generations?.length ?? 0}
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="25"
                height="25"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 8v4l3 2" />
                <circle cx="12" cy="12" r="9" />
              </svg>
            </div>
          </div>
        </section>

        {generations && generations.length > 0 ? (
          <div className="space-y-6">
            {generations.map((item) => (
              <article
                key={item.id}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#11101d]/90 shadow-xl shadow-black/10"
              >
                <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-400">
                      {item.type === "lyrics" ? (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M9 18V5l12-2v13" />
                          <circle cx="6" cy="18" r="3" />
                          <circle cx="18" cy="16" r="3" />
                        </svg>
                      ) : (
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="22"
                          height="22"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M9 18V5l12-2v13" />
                          <circle cx="6" cy="18" r="3" />
                          <circle cx="18" cy="16" r="3" />
                        </svg>
                      )}
                    </div>

                    <div>
                      <h2 className="font-semibold text-white sm:text-lg">
                        {item.type === "lyrics"
                          ? "AI Generated Lyrics"
                          : "AI Music Prompt"}
                      </h2>
                      <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                        {new Date(item.created_at).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1.5 text-xs font-medium text-purple-300">
                    {item.credits_used} credits used
                  </span>
                </div>

                <div className="space-y-5 p-5 sm:p-6">
                  <div className="rounded-xl border border-white/[0.06] bg-black/20 p-4">
                    <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-indigo-400" />
                      Your Input
                    </h3>

                    <pre className="overflow-x-auto whitespace-pre-wrap break-words text-sm leading-6 text-gray-400">
                      {JSON.stringify(item.input_data, null, 2)}
                    </pre>
                  </div>

                  <div className="rounded-xl border border-purple-500/15 bg-purple-500/[0.03] p-4 sm:p-5">
                    <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                      <h3 className="flex items-center gap-2 font-semibold text-purple-300">
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M8 3H5a2 2 0 0 0-2 2v3" />
                          <path d="M16 3h3a2 2 0 0 1 2 2v3" />
                          <path d="M8 21H5a2 2 0 0 1-2-2v-3" />
                          <path d="M16 21h3a2 2 0 0 0 2-2v-3" />
                        </svg>
                        Generated Result
                      </h3>

                      <CopyButton text={item.output} />
                    </div>

                    <div className="break-words text-gray-300">
                      <ReactMarkdown
                        components={{
                          h1: ({ children }) => (
                            <h1 className="mb-3 text-2xl font-bold text-white">
                              {children}
                            </h1>
                          ),
                          h2: ({ children }) => (
                            <h2 className="mb-3 mt-5 text-xl font-bold text-purple-300">
                              {children}
                            </h2>
                          ),
                          strong: ({ children }) => (
                            <strong className="font-bold text-white">
                              {children}
                            </strong>
                          ),
                          p: ({ children }) => (
                            <p className="mb-3 leading-7 text-gray-200">
                              {children}
                            </p>
                          ),
                          li: ({ children }) => (
                            <li className="ml-5 list-disc text-gray-200">
                              {children}
                            </li>
                          ),
                        }}
                      >
                        {item.output.replace(/\\([*_])/g, "$1")}
                      </ReactMarkdown>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-white/10 bg-[#11101d]/90 px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-purple-500/10 text-purple-400">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
            </div>

            <h2 className="mt-5 text-xl font-semibold text-white">
              No generations yet
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-400">
              Your generated lyrics and music prompts will appear here once you
              create your first one.
            </p>

            <Link
              href="/dashboard"
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-purple-900/20 transition hover:brightness-110"
            >
              Start Creating
            </Link>
          </div>
        )}

        <footer className="mt-12 border-t border-white/[0.06] py-6 text-center text-xs text-gray-600">
          AI Songwriting Studio
        </footer>
      </div>
    </main>
  );
}
