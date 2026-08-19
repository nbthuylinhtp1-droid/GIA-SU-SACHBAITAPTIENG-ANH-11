import confetti from "canvas-confetti";

// Web Audio API Sound Effects Engine (No external sound files required, works instantly & reliably)
class SoundFXEngine {
  private ctx: AudioContext | null = null;

  private getContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  // Âm thanh chúc mừng mạnh mẽ, hoành tráng (Triumphant Chord Fanfare)
  playCorrectFanfare() {
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      
      // Fanfare notes (Do - Mi - Sol - Do cao - Sol cao - Do vinh quang)
      const notes = [
        { freq: 523.25, time: 0.0, dur: 0.12, type: "triangle" }, // C5
        { freq: 659.25, time: 0.1, dur: 0.12, type: "triangle" }, // E5
        { freq: 783.99, time: 0.2, dur: 0.15, type: "sine" },     // G5
        { freq: 1046.5, time: 0.32, dur: 0.45, type: "triangle" }, // C6
        { freq: 1318.5, time: 0.32, dur: 0.45, type: "sine" },     // E6
      ];

      notes.forEach(({ freq, time, dur, type }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = (type as OscillatorType) || "triangle";
        osc.frequency.setValueAtTime(freq, now + time);

        gain.gain.setValueAtTime(0.01, now + time);
        gain.gain.linearRampToValueAtTime(0.28, now + time + 0.04);
        gain.gain.exponentialRampToValueAtTime(0.001, now + time + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + time);
        osc.stop(now + time + dur);
      });

      // Shimmer Bell overtone
      const bellOsc = ctx.createOscillator();
      const bellGain = ctx.createGain();
      bellOsc.type = "sine";
      bellOsc.frequency.setValueAtTime(1567.98, now + 0.32); // G6
      bellGain.gain.setValueAtTime(0.15, now + 0.32);
      bellGain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
      bellOsc.connect(bellGain);
      bellGain.connect(ctx.destination);
      bellOsc.start(now + 0.32);
      bellOsc.stop(now + 0.8);
    } catch (e) {
      console.warn("Audio play error", e);
    }
  }

  // Âm thanh nhẹ nhàng khích lệ khi làm sai (Gentle encouraging soft tone)
  playEncouragingSound() {
    try {
      const ctx = this.getContext();
      if (!ctx) return;

      const now = ctx.currentTime;
      // Soft 2-tone chime (F4 -> A4) gentle warm pad
      const notes = [
        { freq: 349.23, time: 0.0, dur: 0.28 }, // F4
        { freq: 440.0, time: 0.18, dur: 0.35 },  // A4
      ];

      notes.forEach(({ freq, time, dur }) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + time);

        gain.gain.setValueAtTime(0.01, now + time);
        gain.gain.linearRampToValueAtTime(0.12, now + time + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + time + dur);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(now + time);
        osc.stop(now + time + dur);
      });
    } catch (e) {
      console.warn("Audio play error", e);
    }
  }
}

export const soundFX = new SoundFXEngine();

// Tung bông tung hoa rực rỡ khi trả lời đúng
export const triggerCorrectConfetti = () => {
  try {
    // 2-side firework burst of flowers & colorful confetti
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { x: 0.2, y: 0.65 },
      colors: ["#3b82f6", "#f97316", "#10b981", "#fbbf24", "#ec4899", "#8b5cf6"],
      shapes: ["circle", "square"],
      scalar: 1.1,
    });
    confetti({
      particleCount: 45,
      spread: 60,
      origin: { x: 0.8, y: 0.65 },
      colors: ["#3b82f6", "#f97316", "#10b981", "#fbbf24", "#ec4899", "#8b5cf6"],
      shapes: ["circle", "square"],
      scalar: 1.1,
    });
  } catch (e) {
    // fallback safe
  }
};

// Tung hoa chúc mừng đại tiệc cấp Chứng Nhận
export const triggerGrandCertificateConfetti = () => {
  try {
    const end = Date.now() + 2.5 * 1000;
    const colors = ["#2563eb", "#ea580c", "#eab308", "#10b981", "#f43f5e"];

    (function frame() {
      confetti({
        particleCount: 4,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 4,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    })();
  } catch (e) {
    // fallback safe
  }
};
