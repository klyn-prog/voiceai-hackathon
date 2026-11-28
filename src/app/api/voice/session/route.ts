import { env } from "@/lib/env";
import { buildExaminerInstructions } from "@/lib/voice/examiner-prompt";
import { fakePhoto } from "@/prototype/data";

// Creates a short-lived Inworld session token for the browser.
// The real API key stays on this server; the browser only ever gets the token.
// Docs: https://docs.inworld.ai/portal/session-tokens.md and /realtime/connect/webrtc.md

const INWORLD = "https://api.inworld.ai";

export async function POST(request: Request) {
  // Only our own pages may ask for a token.
  const origin = request.headers.get("origin");
  if (origin && new URL(origin).host !== request.headers.get("host")) {
    return Response.json({ error: "Not allowed." }, { status: 403 });
  }

  const key = env.inworldApiKey();
  if (!key) {
    return Response.json(
      { error: "Mrs Lim's voice isn't set up yet: INWORLD_API_KEY is missing from .env.local." },
      { status: 503 },
    );
  }
  const auth = { Authorization: `Basic ${key}` };

  const tokenRes = await fetch(`${INWORLD}/v1/sessionTokens/token:generate`, {
    method: "POST",
    headers: { ...auth, "Content-Type": "application/json" },
    body: "{}",
    cache: "no-store",
  });
  if (!tokenRes.ok) {
    const detail = await tokenRes.text().catch(() => "");
    console.error("Inworld token error", tokenRes.status, detail.slice(0, 300));
    return Response.json(
      { error: tokenRes.status === 401 || tokenRes.status === 403 ? "Inworld didn't accept the API key. Check INWORLD_API_KEY." : "Couldn't reach Inworld. Please try again." },
      { status: 502 },
    );
  }
  const token = (await tokenRes.json()) as { token: string; expirationTime?: string };

  // STUN/TURN servers for the WebRTC call (best effort; a public STUN server is the fallback).
  let iceServers: RTCIceServer[] = [{ urls: "stun:stun.l.google.com:19302" }];
  try {
    const iceRes = await fetch(`${INWORLD}/v1/realtime/ice-servers`, { headers: auth, cache: "no-store" });
    if (iceRes.ok) {
      const data = await iceRes.json();
      const list = Array.isArray(data) ? data : (data.ice_servers ?? data.iceServers);
      if (Array.isArray(list) && list.length) iceServers = list;
    }
  } catch {
    // keep the fallback
  }

  return Response.json(
    {
      token: token.token,
      expiresAt: token.expirationTime ?? null,
      iceServers,
      callUrl: `${INWORLD}/v1/realtime/calls`,
      voice: env.inworldVoice(),
      model: env.inworldModel(),
      instructions: buildExaminerInstructions(fakePhoto),
      opening: `Hello! I'm Mrs Lim. Take your time, there are no wrong answers. Let's look at the photo together. ${fakePhoto.firstQuestion}`,
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
