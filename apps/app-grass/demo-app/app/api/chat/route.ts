import { NextRequest } from "next/server";
import { ask } from "@/lib/mock-ai";

export async function POST(req: NextRequest) {
  const body = await req.json();
  const q = body.q || "";
  // 模拟智能体思考延时
  await new Promise((r) => setTimeout(r, 550));
  const resp = ask(q);
  return Response.json(resp);
}
