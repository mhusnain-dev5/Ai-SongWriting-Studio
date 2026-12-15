
import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { groq } from "@/lib/groq";

const genres = [
  "Pop", "Rock", "Hip-Hop", "R&B", "Jazz",
  "Classical", "Electronic", "Ambient", "Cinematic", "Lo-fi",
];

const moods = [
  "Energetic", "Happy", "Sad", "Romantic", "Peaceful",
  "Dark", "Emotional", "Inspirational",
];

const vocalStyles = [
  "Male vocals", "Female vocals", "Duet", "Choir", "Instrumental only",
];

const tempos = ["Slow", "Medium", "Fast", "Very energetic"];

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

    // Check the logged-in user.
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json(
        { error: "Please log in to continue." },
        { status: 401 }
      );
    }

    const body = await request.json();

    const {
      idea,
      genre,
      mood,
      instruments,
      vocalStyle,
      tempo,
    } = body;

    // Validate the user's input.
    if (
      typeof idea !== "string" ||
      idea.trim().length < 5 ||
      idea.trim().length > 500
    ) {
      return NextResponse.json(
        { error: "Music idea must be between 5 and 500 characters." },
        { status: 400 }
      );
    }

    if (!genres.includes(genre) || !moods.includes(mood)) {
      return NextResponse.json(
        { error: "Invalid genre or mood." },
        { status: 400 }
      );
    }

    if (
      typeof instruments !== "string" ||
      instruments.trim().length === 0 ||
      instruments.trim().length > 200
    ) {
      return NextResponse.json(
        { error: "Instruments must be between 1 and 200 characters." },
        { status: 400 }
      );
    }

    if (
      !vocalStyles.includes(vocalStyle) ||
      !tempos.includes(tempo)
    ) {
      return NextResponse.json(
        { error: "Invalid vocal style or tempo." },
        { status: 400 }
      );
    }

    // Check the user's available credits.
    const { data: profile, error: profileError } = await supabase
      .from("profiles")
      .select("credits")
      .eq("id", user.id)
      .single();

    if (profileError || !profile) {
      throw new Error("Could not load your credit balance.");
    }

    if (profile.credits < 2) {
      return NextResponse.json(
        { error: "You need at least 2 credits to generate a music prompt." },
        { status: 403 }
      );
    }

    // Generate the music prompt using Groq.
    const completion = await groq.chat.completions.create({
      model: "openai/gpt-oss-20b",
      messages: [
        {
          role: "system",
          content:
            "You are an expert music producer. Create a detailed, practical music production prompt for an AI music generation tool. Use the user's idea, genre, mood, instruments, vocal style, and tempo. Describe the sound, arrangement, rhythm, atmosphere, and production style. Do not write song lyrics. Return only the music prompt.",
        },
        {
          role: "user",
          content: `Music idea: ${idea.trim()}
Genre: ${genre}
Mood: ${mood}
Instruments: ${instruments.trim()}
Vocal style: ${vocalStyle}
Tempo: ${tempo}`,
        },
      ],
    });

    const output = completion.choices[0]?.message?.content?.trim();

    if (!output) {
      throw new Error("The AI returned an empty music prompt.");
    }

    // Save the result and deduct 2 credits atomically.
    const { data: savedGeneration, error: saveError } = await supabase.rpc(
      "complete_generation",
      {
        p_type: "music_prompt",
        p_input_data: {
          idea: idea.trim(),
          genre,
          mood,
          instruments: instruments.trim(),
          vocalStyle,
          tempo,
        },
        p_output: output,
      }
    );

    if (saveError) {
      console.error("Music prompt save error:", saveError);

      if (saveError.message.includes("Insufficient credits")) {
        return NextResponse.json(
          { error: "You don't have enough credits." },
          { status: 403 }
        );
      }

      throw new Error("Could not save the generated music prompt.");
    }

    return NextResponse.json({
      success: true,
      output,
      creditsRemaining: savedGeneration.credits_remaining,
    });
  } catch (error) {
    console.error("Music prompt generation error:", error);

    return NextResponse.json(
      { error: "Music prompt generation failed. Please try again." },
      { status: 500 }
    );
  }
}
