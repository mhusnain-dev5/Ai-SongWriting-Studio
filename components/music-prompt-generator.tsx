
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";

export default function MusicPromptGenerator() {
  const router = useRouter();

  const [idea, setIdea] = useState("");
  const [genre, setGenre] = useState("Pop");
  const [mood, setMood] = useState("Energetic");
  const [instruments, setInstruments] = useState("Piano, drums, guitar");
  const [vocalStyle, setVocalStyle] = useState("Male vocals");
  const [tempo, setTempo] = useState("Medium");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [musicPrompt, setMusicPrompt] = useState("");

  async function handleGenerate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");
    setMusicPrompt("");

    try {
      const response = await fetch("/api/generate-music-prompt", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          idea,
          genre,
          mood,
          instruments,
          vocalStyle,
          tempo,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Music prompt generation failed.");
      }

      setMusicPrompt(result.output);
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
    "w-full rounded-xl border border-white/10 bg-[#0b0a14] px-4 py-3.5 text-sm text-white outline-none transition placeholder:text-gray-600 hover:border-white/20 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/10";

  const labelClass =
    "mb-2 block text-sm font-medium text-gray-300";

  return (
    <section>
      {/* Generator heading */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-indigo-500/15 text-indigo-300">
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
              AI Music Prompt Generator
            </h2>
            <p className="mt-1 text-sm text-gray-500">
              Design the sound, style, and atmosphere of your music.
            </p>
          </div>
        </div>

        <span className="w-fit rounded-full border border-indigo-500/20 bg-indigo-500/10 px-3 py-1.5 text-xs font-semibold text-indigo-300">
          2 credits per generation
        </span>
      </div>

      {/* Generator form */}
      <form onSubmit={handleGenerate} className="space-y-6">
        {/* Music idea */}
        <div>
          <label className={labelClass}>
            Music Idea
          </label>

          <textarea
            value={idea}
            onChange={(e) => setIdea(e.target.value)}
            placeholder="Describe the music you imagine. What feeling, atmosphere, or story should it create?"
            maxLength={500}
            required
            rows={4}
            className={`${inputClass} min-h-32 resize-y`}
          />

          <p className="mt-2 text-right text-xs tabular-nums text-gray-500">
            {idea.length}/500
          </p>
        </div>

        {/* Genre and mood */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>
              Genre
            </label>

            <select
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className={inputClass}
            >
              {[
                "Pop", "Rock", "Hip-Hop", "R&B", "Jazz",
                "Classical", "Electronic", "Ambient", "Cinematic", "Lo-fi",
              ].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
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
              {[
                "Energetic", "Happy", "Sad", "Romantic",
                "Peaceful", "Dark", "Emotional", "Inspirational",
              ].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Instruments */}
        <div>
          <label className={labelClass}>
            Instruments
          </label>

          <input
            type="text"
            value={instruments}
            onChange={(e) => setInstruments(e.target.value)}
            maxLength={200}
            required
            placeholder="Piano, drums, guitar"
            className={inputClass}
          />

          <p className="mt-2 text-xs text-gray-600">
            Separate instruments with commas.
          </p>
        </div>

        {/* Vocal style and tempo */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>
              Vocal Style
            </label>

            <select
              value={vocalStyle}
              onChange={(e) => setVocalStyle(e.target.value)}
              className={inputClass}
            >
              {[
                "Male vocals", "Female vocals", "Duet",
                "Choir", "Instrumental only",
              ].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className={labelClass}>
              Tempo / Energy
            </label>

            <select
              value={tempo}
              onChange={(e) => setTempo(e.target.value)}
              className={inputClass}
            >
              {["Slow", "Medium", "Fast", "Very energetic"].map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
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
          disabled={loading || idea.trim().length < 5 || !instruments.trim()}
          className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-indigo-950/30 transition duration-200 hover:from-indigo-500 hover:to-purple-500 hover:shadow-indigo-900/30 disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto sm:min-w-72"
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
              Generating music prompt...
            </>
          ) : (
            <>
              Generate Music Prompt
              <span aria-hidden="true">✦</span>
              <span className="text-xs text-indigo-200">
                (2 credits)
              </span>
            </>
          )}
        </button>
      </form>

      {/* Generated music prompt */}
      {musicPrompt && (
        <div className="mt-8 overflow-hidden rounded-2xl border border-indigo-500/20 bg-[#0b0a14]">
          <div className="flex items-center gap-3 border-b border-white/10 bg-indigo-500/5 px-5 py-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/15 text-indigo-300">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-5 w-5"
              >
                <path d="M9 18V5l12-2v13" />
                <circle cx="6" cy="18" r="3" />
                <circle cx="18" cy="16" r="3" />
              </svg>
            </div>

            <div>
              <h3 className="font-semibold text-white">
                Your Generated Music Prompt
              </h3>
              <p className="text-xs text-gray-500">
                Your production prompt is ready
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
                  <h2 className="mb-3 mt-6 text-xl font-bold text-indigo-300">
                    {children}
                  </h2>
                ),
                h3: ({ children }) => (
                  <h3 className="mb-2 mt-5 text-lg font-semibold text-indigo-200">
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
              {musicPrompt.replace(/\\([*_])/g, "$1")}
            </ReactMarkdown>
          </div>
        </div>
      )}
    </section>
  );
}
