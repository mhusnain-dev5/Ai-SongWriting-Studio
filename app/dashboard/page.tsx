
import { redirect } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import LogoutButton from "@/components/logout-button";
import LyricsGenerator from "@/components/lyrics-generator";
import MusicPromptGenerator from "@/components/music-prompt-generator";

export default async function DashboardPage() {
    const supabase = await createClient();

    const {
        data: { user },
        error,
    } = await supabase.auth.getUser();

    if (error || !user) {
        redirect("/login");
    }

    const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("credits")
        .eq("id", user.id)
        .single();

    if (profileError || !profile) {
        throw new Error("Could not load your profile.");
    }

    return (
        <main className="relative min-h-screen overflow-hidden bg-[#080711] px-4 py-8 text-white sm:px-6 lg:px-8">
            {/* Background decoration */}
            <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-purple-700/10 blur-[120px]" />
            <div className="pointer-events-none absolute -right-40 top-80 h-96 w-96 rounded-full bg-indigo-600/10 blur-[120px]" />

            <div className="relative mx-auto max-w-6xl">

                {/* Header */}
                <header className="flex flex-col gap-5 border-b border-white/10 pb-6 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 shadow-lg shadow-purple-900/30">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="h-6 w-6"
                            >
                                <path d="M9 18V5l12-2v13" />
                                <circle cx="6" cy="18" r="3" />
                                <circle cx="18" cy="16" r="3" />
                            </svg>
                        </div>

                        <div>
                            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
                                AI Songwriting Studio
                            </h1>
                            <p className="text-xs text-gray-500">
                                Your creative music workspace
                            </p>
                        </div>
                    </div>

                    <nav className="flex flex-wrap items-center gap-2">
                        <Link
                            href="/history"
                            className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-medium text-gray-300 transition hover:border-purple-500/40 hover:bg-purple-500/10 hover:text-white"
                        >
                            View History
                        </Link>

                        <LogoutButton />
                    </nav>
                </header>

                {/* Welcome section */}
                <section className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
                    <div>
                        <p className="text-sm font-medium text-purple-400">
                            YOUR CREATIVE WORKSPACE
                        </p>

                        <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
                            Turn your ideas into
                            <span className="block bg-gradient-to-r from-purple-400 to-indigo-400 bg-clip-text text-transparent">
                                something musical.
                            </span>
                        </h2>

                        <p className="mt-4 max-w-xl text-sm leading-6 text-gray-400 sm:text-base">
                            Welcome, {user.email}. Create original lyrics and
                            detailed music production prompts with AI.
                        </p>
                    </div>

                    {/* Credits card */}
                    <div className="w-full rounded-2xl border border-purple-500/20 bg-gradient-to-br from-purple-950/50 via-gray-900 to-gray-900 p-5 shadow-xl shadow-purple-950/20 md:max-w-xs">
                        <div className="flex items-center justify-between">
                            <p className="text-sm font-medium text-gray-400">
                                Available credits
                            </p>
                            <span className="rounded-lg bg-purple-500/15 px-2.5 py-1 text-xs font-medium text-purple-300">
                                Your balance
                            </span>
                        </div>

                        <div className="mt-3 flex items-end gap-2">
                            <span className="text-5xl font-bold tracking-tight text-white">
                                {profile.credits}
                            </span>
                            <span className="mb-1 text-sm text-gray-500">
                                credits
                            </span>
                        </div>

                        <div className="mt-5 border-t border-white/10 pt-4">
                            <div className="flex justify-between text-xs text-gray-400">
                                <span>Lyrics generation</span>
                                <span className="text-purple-300">5 credits</span>
                            </div>
                            <div className="mt-2 flex justify-between text-xs text-gray-400">
                                <span>Music prompt</span>
                                <span className="text-purple-300">2 credits</span>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Generators */}
                <section className="mt-12">
                    <div className="mb-6">
                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-purple-400">
                            Create something new
                        </p>
                        <h2 className="mt-2 text-2xl font-bold tracking-tight">
                            Your AI creative tools
                        </h2>
                        <p className="mt-2 text-sm text-gray-500">
                            Choose a tool and start creating.
                        </p>
                    </div>

                    <div className="space-y-8">
                        <div className="rounded-2xl border border-white/10 bg-[#11101c]/90 p-5 shadow-xl shadow-black/20 sm:p-7">
                            <LyricsGenerator />
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-[#11101c]/90 p-5 shadow-xl shadow-black/20 sm:p-7">
                            <MusicPromptGenerator />
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="mt-14 border-t border-white/10 py-6 text-center">
                    <p className="text-xs text-gray-600">
                        AI Songwriting Studio · Create music with imagination.
                    </p>
                </footer>
            </div>
        </main>
    );
}
