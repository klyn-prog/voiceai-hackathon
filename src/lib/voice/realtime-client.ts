"use client";

// Live voice conversation with Inworld Realtime over WebRTC (OpenAI-Realtime-style events).
// Docs: https://docs.inworld.ai/realtime/connect/webrtc.md
// Audio is streamed live and never stored by ChitChamp.

export type VoiceStatus = "connecting" | "examiner" | "you" | "thinking" | "ended" | "error";

export type VoiceEvents = {
  onStatus: (s: VoiceStatus) => void;
  /** A finished line of the conversation. */
  onLine: (speaker: "examiner" | "child", text: string) => void;
  /** Mrs Lim's words as she says them (live caption). */
  onExaminerPartial: (text: string) => void;
  onError: (message: string) => void;
};

type SessionInfo = {
  token: string;
  iceServers: RTCIceServer[];
  callUrl: string;
  voice: string;
  model: string | null;
  instructions: string;
  opening: string;
};

export class RealtimeVoice {
  private pc?: RTCPeerConnection;
  private dc?: RTCDataChannel;
  private mic?: MediaStream;
  private audioEl?: HTMLAudioElement;
  private ctx?: AudioContext;
  private examinerAnalyser?: AnalyserNode;
  private micAnalyser?: AnalyserNode;
  private partial = "";
  private closed = false;

  constructor(private ev: VoiceEvents) {}

  async start() {
    this.ev.onStatus("connecting");
    // 1. Ask our server for a short-lived token (the API key never reaches the browser).
    const res = await fetch("/api/voice/session", { method: "POST" });
    const info = (await res.json()) as SessionInfo & { error?: string };
    if (!res.ok) throw new Error(info.error ?? "Couldn't start the conversation.");

    // 2. Microphone (the browser asks the child/parent for permission).
    try {
      this.mic = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
    } catch {
      throw new Error("ChitChamp needs the microphone. Please allow it in your browser settings, then try again.");
    }

    this.ctx = new AudioContext();
    this.micAnalyser = this.analyse(this.mic);

    // 3. WebRTC call to Inworld.
    const pc = new RTCPeerConnection({ iceServers: info.iceServers });
    this.pc = pc;
    this.audioEl = new Audio();
    this.audioEl.autoplay = true;
    pc.ontrack = (e) => {
      const stream = e.streams[0];
      this.audioEl!.srcObject = stream;
      this.audioEl!.play().catch(() => {});
      this.examinerAnalyser = this.analyse(stream);
    };
    pc.onconnectionstatechange = () => {
      if (!this.closed && (pc.connectionState === "failed" || pc.connectionState === "disconnected")) {
        this.ev.onError("The connection dropped. Please tap Try again.");
        this.ev.onStatus("error");
      }
    };
    this.mic.getTracks().forEach((t) => pc.addTrack(t, this.mic!));

    const dc = pc.createDataChannel("oai-events", { ordered: true });
    this.dc = dc;
    dc.onopen = () => {
      this.send({
        type: "session.update",
        session: {
          type: "realtime",
          ...(info.model ? { model: info.model } : {}),
          instructions: info.instructions,
          output_modalities: ["audio", "text"],
          audio: {
            input: {
              transcription: { model: "inworld/inworld-stt-1" },
              turn_detection: { type: "semantic_vad", eagerness: "low", create_response: true, interrupt_response: true },
            },
            output: { voice: info.voice, model: "inworld-tts-2", speed: 0.95 },
          },
        },
      });
      // Mrs Lim speaks first with a fixed, friendly opening and the first question.
      this.send({ type: "response.speak", text: info.opening });
    };
    dc.onmessage = (m) => this.handle(m.data);

    const offer = await pc.createOffer();
    await pc.setLocalDescription(offer);
    await this.waitForIce(pc);

    const answer = await fetch(info.callUrl, {
      method: "POST",
      headers: { Authorization: `Bearer ${info.token}`, "Content-Type": "application/sdp" },
      body: pc.localDescription!.sdp,
    });
    if (!answer.ok) throw new Error("Couldn't connect to Mrs Lim. Please try again.");
    await pc.setRemoteDescription({ type: "answer", sdp: await answer.text() });
  }

  /** Ask Mrs Lim to wrap up now. */
  finish() {
    this.send({
      type: "response.create",
      response: {
        output_modalities: ["audio", "text"],
        instructions: 'Thank the student warmly in one or two sentences and say: "That\'s the end of our conversation. Well done!"',
      },
    });
  }

  setMuted(muted: boolean) {
    this.mic?.getTracks().forEach((t) => (t.enabled = !muted));
  }

  /** How loud Mrs Lim is right now, 0–1 (drives her mouth). */
  examinerLevel() {
    return this.level(this.examinerAnalyser);
  }

  /** How loud the child is right now, 0–1 (drives the mic bars). */
  micLevel() {
    return this.level(this.micAnalyser);
  }

  stop() {
    this.closed = true;
    try {
      this.dc?.close();
      this.pc?.close();
    } catch {}
    this.mic?.getTracks().forEach((t) => t.stop());
    if (this.audioEl) this.audioEl.srcObject = null;
    this.ctx?.close().catch(() => {});
  }

  // ---------- internals ----------

  private send(event: object) {
    if (this.dc?.readyState === "open") this.dc.send(JSON.stringify(event));
  }

  private handle(raw: string) {
    let e: Record<string, unknown>;
    try {
      e = JSON.parse(raw);
    } catch {
      return;
    }
    switch (e.type) {
      case "input_audio_buffer.speech_started":
        this.ev.onStatus("you");
        break;
      case "input_audio_buffer.speech_stopped":
        this.ev.onStatus("thinking");
        break;
      case "conversation.item.input_audio_transcription.completed": {
        const text = String(e.transcript ?? "").trim();
        if (text) this.ev.onLine("child", text);
        break;
      }
      case "response.created":
        this.partial = "";
        this.ev.onStatus("thinking");
        break;
      case "response.output_audio_transcript.delta":
        this.partial += String(e.delta ?? "");
        this.ev.onStatus("examiner");
        this.ev.onExaminerPartial(this.partial);
        break;
      case "response.output_audio_transcript.done": {
        const text = String(e.transcript ?? this.partial).trim();
        this.partial = "";
        if (text) this.ev.onLine("examiner", text);
        if (/end of our conversation/i.test(text)) {
          setTimeout(() => this.ev.onStatus("ended"), 2500);
        }
        break;
      }
      case "response.done":
        if (!this.closed) setTimeout(() => this.ev.onStatus("you"), 600);
        break;
      case "error": {
        const err = e.error as { message?: string; type?: string; code?: string } | undefined;
        // Non-fatal warnings (e.g. unsupported optional fields) shouldn't stop the chat.
        if (err?.type === "invalid_request_error" && err?.code === "unsupported_field") break;
        console.warn("Inworld error", err);
        if (err?.code === "token_expired") {
          this.ev.onError("The session timed out. Please tap Try again.");
          this.ev.onStatus("error");
        }
        break;
      }
    }
  }

  private analyse(stream: MediaStream) {
    const a = this.ctx!.createAnalyser();
    a.fftSize = 512;
    this.ctx!.createMediaStreamSource(stream).connect(a);
    return a;
  }

  private level(a?: AnalyserNode) {
    if (!a) return 0;
    const buf = new Uint8Array(a.fftSize);
    a.getByteTimeDomainData(buf);
    let sum = 0;
    for (const v of buf) sum += ((v - 128) / 128) ** 2;
    return Math.min(1, Math.sqrt(sum / buf.length) * 4);
  }

  private waitForIce(pc: RTCPeerConnection) {
    if (pc.iceGatheringState === "complete") return Promise.resolve();
    return new Promise<void>((resolve) => {
      const done = () => {
        pc.removeEventListener("icegatheringstatechange", check);
        resolve();
      };
      const check = () => pc.iceGatheringState === "complete" && done();
      pc.addEventListener("icegatheringstatechange", check);
      setTimeout(done, 2500);
    });
  }
}
