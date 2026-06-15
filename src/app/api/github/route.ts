import { NextRequest, NextResponse } from "next/server";
import { fetchGitHubRepos } from "@/lib/github";
import { rateLimit } from "@/lib/rate-limit";

export async function GET(request: NextRequest) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    request.headers.get("x-real-ip") ??
    "anonymous";

  const { success, remaining } = rateLimit(`github:${ip}`, {
    limit: 30,
    windowMs: 60_000,
  });

  if (!success) {
    return NextResponse.json(
      { error: "Too many requests" },
      {
        status: 429,
        headers: { "Retry-After": "60" },
      },
    );
  }

  try {
    const repos = await fetchGitHubRepos();
    return NextResponse.json(
      { repos },
      {
        headers: {
          "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
          "X-RateLimit-Remaining": String(remaining),
        },
      },
    );
  } catch {
    return NextResponse.json({ error: "Failed to fetch repos" }, { status: 500 });
  }
}
