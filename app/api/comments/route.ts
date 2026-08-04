import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";
import { randomIcon } from "@/lib/icons";
import { z } from "zod";

const schema = z.object({
  name: z.string().min(1).max(50),
  comment: z.string().min(1).max(500),
});

export async function GET() {
  const { data, error } = await supabase
    .from("comments")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ comments: data });
}

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = schema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }

  const { name, comment } = parsed.data;

  const { error } = await supabase.from("comments").insert({
    name,
    comment,
    icon: randomIcon(),
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ success: true });
}