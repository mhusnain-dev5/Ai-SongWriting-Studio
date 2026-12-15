
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { groq } from "@/lib/groq";

export async function POST(request: Request) {
  try {
    // 1. Verify the logged-in user
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { success: false, error: "Please log in first." },
        { status: 401 }
      );
    }

    // 2. Read and validate form data
    const body = await request.json();

    const { topic, genre, mood, language } = body;

    if (
      typeof topic !== "string" ||
      topic.trim().length < 5 ||
      topic.trim().length > 500
    ) {
      return NextResponse.json(
        { success: false, error: "Topic must be between 5 and 500 characters." },
        { status: 400 }
      );
    }

    const allowedGenres = [
      "Pop", "Rock", "Hip-Hop", "R&B", "Jazz",
      "Country", "Classical", "Electronic", "Folk",
    ];

    const allowedMoods = [
      "Emotional", "Happy", "Sad", "Romantic",
      "Energetic", "Peaceful", "Dark", "Inspirational",
    ];

    const allowedLanguages = [
      "English", "Urdu", "Punjabi", "Hindi", "Spanish", "Arabic",
    ];

    if (
      !allowedGenres.includes(genre) ||
      !allowedMoods.includes(mood) ||
      !allowedLanguages.includes(language)
    ) {
      return NextResponse.json(
        { success: false, error: "Invalid generation options." },
        { status: 400 }
      );
    }

    // 3. Check available credits before calling AI
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("credits")
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      return NextResponse.json(
        { success: false, error: "Could not check your credits." },
        { status: 500 }
      );
    }

    if (profile.credits < 5) {
      return NextResponse.json(
        { success: false, error: "You need at least 5 credits to generate lyrics." },
        { status: 402 }
      );
    }

    // 4. Generate lyrics with Groq
    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content:
            "You are a professional songwriter. Write original song lyrics based on the user's choices. Use clear song sections such as Verse 1, Chorus, Verse 2, and Bridge. Match the requested language, genre, and mood. Return only the lyrics, with no explanation.",
        },
        {
          role: "user",
          content: `Write original song lyrics with these details:

Topic: ${topic.trim()}
Genre: ${genre}
Mood: ${mood}
Language: ${language}`,
        },
      ],
      temperature: 0.8,
    });

    const output = completion.choices[0]?.message?.content?.trim();

    if (!output) {
      return NextResponse.json(
        { success: false, error: "AI returned an empty response. Please try again." },
        { status: 502 }
      );
    }

    // 5. Save generation and deduct credits atomically
    const { data: result, error: saveError } = await supabase.rpc(
      "complete_generation",
      {
        p_type: "lyrics",
        p_input_data: {
          topic: topic.trim(),
          genre,
          mood,
          language,
        },
        p_output: output,
      }
    );

    if (saveError || !result) {
      console.error("Generation save error:", saveError);

      return NextResponse.json(
        {
          success: false,
          error: saveError?.message?.includes("Insufficient credits")
            ? "You don't have enough credits."
            : "Could not save your lyrics. Your credits were not deducted.",
        },
        { status: saveError?.message?.includes("Insufficient credits") ? 402 : 500 }
      );
    }

    return NextResponse.json({
      success: true,
      output,
      creditsRemaining: result.credits_remaining,
    });
  } catch (error) {
    console.error("Lyrics generation error:", error);

    return NextResponse.json(
      { success: false, error: "Lyrics generation failed. Please try again." },
      { status: 500 }
    );
  }
}
