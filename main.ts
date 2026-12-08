import { chmodSync, mkdirSync, writeFileSync } from "node:fs";

// THE 30-SECOND LOCK — Best AI Shorts Formula: Lock Hook, Caption & Retention.
// Program/v1 entry: writes the formula as one UTF-8 text to /output/entry.txt.
// Deterministic: the entry is a single constant; no time, randomness or I/O
// other than the one write. Output dir comes from MAKEFUN_OUTPUT_DIR
// (the grader sets it to /output) and falls back to /output.
const ENTRY = `THE 30-SECOND LOCK — an AI Shorts formula to rerun tomorrow.

Three locks, in order: HOOK (0:00-0:02) stops them, CAPTIONS (all 30 s) hold them muted, RETENTION (the beat map) carries them to the end. Miss one lock and the Short loses. Same frames, lines, settings — new topic daily.

LOCK 1 — HOOK (0:00-0:02). Opening frame: phone filling the frame, alarm 06:00, one thumb dismissing it. First line (0:00.0-0:01.2): "My AI made money while I slept — and I can prove it." On-screen text, same moment, 3 words only: "IT WORKED OVERNIGHT." Open loop: the balance stays blurred until 0:24 — the only way to see the number is to keep watching. Hook template for any topic: "My AI [VERB] while I slept — [ONE IMPOSSIBLE-SOUNDING RESULT]." Never open with a greeting, a logo, or "welcome back."

LOCK 2 — CAPTION SYSTEM. Word-by-word karaoke captions, never sentence blocks: 1-3 words on screen, each popping with the voice (0.25 s per word, 0.05 s gap). Font: Anton Bold 92 pt, white, 8 px black stroke, all caps. Placement: centre, lower third, above the bottom 12% safe zone. Highlight rule: only numbers, money words and verbs turn yellow (#FFD60A) — at most 3 per line, never a whole sentence. Viewers watch muted; captions ARE the audio track. Max 6 words per caption line; longer lines get cut in two.

LOCK 3 — RETENTION (30-SECOND BEAT MAP). 0:00-0:02 hook (above). 0:02-0:06 proof tease: wallet open, balance blurred: "Three jobs ran while I slept." 0:06-0:18 the run log: three timestamped beats, one line each (see example). Re-hooks: 0:08 "But the second job almost broke everything." 0:15 "And then it did something I never told it to." 0:18-0:24 the failure: the one thing that went wrong — the error on screen. 0:22 "The fix took nine seconds." 0:24-0:30 payoff: balance unblurred, final number held 3 full seconds, then the loop-back question for tomorrow. Cut rule: a new shot every 1.5-2.5 s; any shot held past 3 s loses the viewer — punch in 105-110% on each beat change.

TOOL CHAIN + EXACT SETTINGS. Script: ChatGPT or Claude, 75 words max, one idea per line. Voice: ElevenLabs deep male, stability 0.45, similarity 0.75, speed 1.05x. Visuals: screen recordings + AI b-roll (Runway Gen-4, 9:16, 24 fps), no stock footage. Captions: CapCut auto-captions restyled to spec; export 1080x1920, 30 fps, H.264, 12 Mbps. Music: royalty-free tension bed at -24 dB under the voice. SFX: alarm 0:00, cash ding 0:24, error buzz 0:19. Render: under 12 minutes.

WORKED EXAMPLE — "I Let My AI Farm a Testnet While I Slept" (30 s, faceless).
BEAT 1 (0:00-0:06): alarm 06:00, thumb dismisses it, wallet opens, balance blurred. Voice: "My AI made money while I slept — and I can prove it."
BEAT 2 (0:06-0:18): the run log, one line each. 02:00 — "Claimed the faucet, staked 40 testnet tokens." 03:30 — "Moved the stake to the higher-yield pool." 05:00 — "Harvested the overnight yield and restaked it." On screen: timestamps yellow, actions white.
BEAT 3 (0:18-0:24): the one thing that went wrong. Voice: "At 04:12 the pool paused withdrawals — the agent waited, then rerouted in nine seconds." On screen: the paused-withdrawal error, then the reroute confirmation. No excuses: the failure is the most rewatchable 6 seconds.
FINAL BEAT (0:24-0:30): balance unblurs: "+212 testnet tokens." Voice: "212 tokens. Zero clicks from me." Tomorrow's question: "Can it do it twice in one night?" End frame: that question on screen + subscribe pulse.

SERIES LOCKS — how the three locks carry over. HOOK: every episode opens on the same 06:00 alarm frame and template ("My AI [VERB] while I slept — [RESULT]"), so episode 2's hook answers episode 1's payoff question. CAPTION: same font, size, colours and 3-word highlight rule every episode — viewers recognise the series muted in under a second. RETENTION: every episode ends on a question naming tomorrow's test; the next episode answers it in its first 6 seconds. The loop never closes, it hands off. Change the topic daily; never change the locks.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = `${outDir}/entry.txt`;
writeFileSync(outPath, ENTRY, "utf8");
chmodSync(outPath, 0o644);
console.log(`wrote ${ENTRY.length} chars to ${outPath}`);
