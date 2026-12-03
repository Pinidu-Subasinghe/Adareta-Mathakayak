import { NextRequest, NextResponse } from "next/server";
import { toNextJsHandler } from "better-auth/next-js";
import { getAuth } from "@/lib/auth";
import { isDatabaseConfigured } from "@/lib/env";

function unconfiguredResponse() {
  return NextResponse.json(
    {
      error:
        "Authentication backend is not configured yet. Configure DATABASE_URL in .env and push the Drizzle schema.",
    },
    { status: 503 }
  );
}

export async function GET(request: NextRequest) {
  if (!isDatabaseConfigured()) return unconfiguredResponse();
  const handler = toNextJsHandler(getAuth());
  return handler.GET(request);
}

export async function POST(request: NextRequest) {
  if (!isDatabaseConfigured()) return unconfiguredResponse();
  const handler = toNextJsHandler(getAuth());
  return handler.POST(request);
}
