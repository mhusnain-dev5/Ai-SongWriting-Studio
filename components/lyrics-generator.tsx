
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";

export default function LyricsGenerator() {
  const router = useRouter();

  const [topic, setTopic] = useState("");
  const [genre, setGenre] = useState("Pop");
  const [mood, setMood] = useState("Emotional");
  const [language, setLanguage] = useState("English");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [lyrics, setLyrics] = useState("");

  async function handleGenerate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setLyrics("");

    try {
      const response = await fetch("/api/generate-lyrics", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          topic,
          genre,
          mood,
          language,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Lyrics generation failed.");
      }

      setLyrics(result.output);
      router.refresh();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  const inputClass =
    "w-full rounded-xl border border-white/10 bg-[#0b0a14] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 hover:border-white/20 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/10";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-300";

  return (
    <section className="relative">
      {/* Generator heading */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-purple-500/15 text-purple-300">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-6 w-6"
            >
              <path d="M9 18V5l12-2v13" />
              <circle cx="6" cy="18" r="3" />
              <circle cx="18" cy="16" r="3" />
            </svg>
          </div>

          <div>
            <h2 className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              AI Lyrics Generator
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Turn your ideas into original song lyrics.
            </p>
          </div>
        </div>

        <span className="w-fit rounded-full border border-purple-500/20 bg-purple-500/10 px-3 py-1.5 text-xs font-semibold text-purple-300">
          5 credits per generation
        </span>
      </div>

      {/* Generator form */}
      <form onSubmit={handleGenerate} className="space-y-6">
        {/* Topic */}
        <div>
          <label className={labelClass}>
            Song topic
          </label>

          <textarea
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            placeholder="What should your song be about? Describe a story, feeling, memory, or idea..."
            required
            minLength={5}
            maxLength={500}
            rows={4}
            className={`${inputClass} min-h-32 resize-y`}
          />

          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="text-xs text-gray-600">
              Give your song a meaningful starting point.
            </p>
            <p className="shrink-0 text-xs tabular-nums text-gray-500">
              {topic.length}/500
            </p>
          </div>
        </div>

        {/* Options */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>
              Music genre
            </label>

            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className={inputClass}
            >
              <option>Pop</option>
              <option>Rock</option>
              <option>Hip-Hop</option>
              <option>R&B</option>
              <option>Jazz</option>
              <option>Country</option>
              <option>Classical</option>
              <option>Electronic</option>
              <option>Folk</option>
            </select>
          </div>

          <div>
            <label className={labelClass}>
              Mood
            </label>

            <select
              value={mood}
              onChange={(e) => setMood(e.target.value)}
              className={inputClass}
            >
              <option>Emotional</option>
              <option>Happy</option>
              <option>Sad</option>
              <option>Romantic</option>
              <option>Energetic</option>
              <option>Peaceful</option>
              <option>Dark</option>
              <option>Inspirational</option>
            </select>
          </div>

          <div className="sm:col-span-2">
            <label className={labelClass}>
              Language
            </label>

            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className={inputClass}
            >
              <option>English</option>
              <option>Urdu</option>
              <option>Punjabi</option>
              <option>Hindi</option>
              <option>Spanish</option>
              <option>Arabic</option>
            </select>
          </div>
        </div>

        {/* Error message */}
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-300"
          >
            {error}
          </div>
        )}

        {/* Generate button */}
        <button
          type="submit"
          disabled={loading || topic.trim().length < 5}
          className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-purple-950/30 transition duration-200 hover:from-purple-500 hover:to-indigo-500 hover:shadow-purple-900/30 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:min-w-64"
        >
          {loading ? (
            <>
              <svg
                className="h-5 w-5 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                />
              </svg>
              Generating lyrics...
            </>
          ) : (
            <>
              Generate Lyrics
              <span aria-hidden="true">✦</span>
              <span className="text-xs text-purple-200">
                (5 credits)
              </span>
            </>
          )}
        </button>
      </form>

      {/* Generated lyrics */}
      {lyrics && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-purple-500/20 bg-[#0b0a14]">
          <div className="flex items-center gap-3 border-b border-white/10 bg-purple-500/5 px-5 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-5 w-5"
              >
                <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 014 19.5v-15A2.5 2.5 0 016.5 2z" />
              </svg>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Your Generated Lyrics
              </h3>
              <p className="text-xs text-gray-500">
                Your new song is ready
              </p>
            </div>
          </div>

          <div className="p-5 sm:p-7">
            <ReactMarkdown
              components={{
                h1: ({ children }) => (
                  <h1 className="mb-4 text-2xl font-bold text-white">
                    {children}
                  </h1>
                ),
                h2: ({ children }) => (
                  <h2 className="mb-3 mt-6 text-xl font-bold text-purple-300">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="mb-2 mt-5 text-lg font-semibold text-purple-200">
                    {children}
                  </h3>
                ),
                strong: ({ children }) => (
                  <strong className="font-bold text-white">
                    {children}
                  </strong>
                ),
                p: ({ children }) => (
                  <p className="mb-4 whitespace-pre-wrap leading-8 text-gray-300">
                    {children}
                  </p>
                ),
                li: ({ children }) => (
                  <li className="mb-2 ml-5 list-disc leading-7 text-gray-300">
                    {children}
                  </li>
                ),
              }}
            >
              {lyrics.replace(/\\([*_])/g, "$1")}
            </ReactMarkdown>
          </div>
        </div>
      )}
    </section>
  );
}
