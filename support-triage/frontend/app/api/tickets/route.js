// Server-side proxy: the API key never reaches the browser.
export async function POST(req) {
  try {
    const res = await fetch(`${process.env.BACKEND_URL}/tickets`, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-API-Key": process.env.API_KEY },
      body: await req.text(),
      signal: AbortSignal.timeout(25000),
    });
    return Response.json(await res.json(), { status: res.status });
  } catch {
    return Response.json({ detail: "Support service unreachable" }, { status: 502 });
  }
}
