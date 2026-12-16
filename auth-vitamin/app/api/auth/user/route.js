
import { NextResponse } from "next/server";
import { createClient } from "../../../../lib/supabase-server-client";

export async function GET() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.getUser();

  if (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 401 }
    );
  }

  return NextResponse.json({ data });
}
