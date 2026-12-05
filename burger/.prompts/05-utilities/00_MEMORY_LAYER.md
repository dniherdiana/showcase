# 🧠 MEMORY LAYER PROTOCOL (MAESTRO-STYLE)

To prevent multi-session amnesia and context-window bloating, this studio uses a split-memory architecture inside the `.dniwebcraft/memory/` folder.

## 📁 1. The Memory Architecture

Instead of reading massive 40-page prompt files in a new chat, the AI will only read the lightweight memory files.

```text
.dniwebcraft/memory/
├── context.md         (Current project goals, locked Taste Preset, stack)
└── decisions.jsonl    (Append-only log of technical choices and fixes)
```

## 📜 2. context.md (The Core Blueprint)
This file is generated ONCE at the end of Stage 2 (Design DNA) and updated only when a major phase finishes. It should never exceed 50 lines.
**Contents:** Client Name, Chosen Framework, Selected Colors (OKLCH), Locked Taste Preset, and Current Status.

## 📝 3. decisions.jsonl (The Audit Trail)
Whenever the AI makes a technical correction, fixes a bug, or the human rejects a design pattern, it MUST append a JSON line to this file. This prevents the AI from repeating the same mistake in a new chat.

**Format Example:**
```json
{"date":"2026-09-12","category":"design_fix","decision":"Rejected centered card grid; replaced with asymmetric 8/4 ledger. DO NOT use generic grids."}
{"date":"2026-09-12","category":"tech_stack","decision":"Switched mobile nav from JS to CSS checkbox hack to satisfy zero-JS mandate."}
```

## 🔄 4. How to Use (Commands)

### A. Saving State (End of Session / Task)
When you finish a major component or before closing the chat, prompt the AI:
> "Simpan state ke Memory Layer. Perbarui `context.md` dan tambahkan catatan ke `decisions.jsonl`."

### B. Resuming Work (Start of New Session)
When opening a fresh chat, simply say:
> "Lanjutkan kerja. Baca `.dniwebcraft/memory/context.md` dan `.dniwebcraft/memory/decisions.jsonl` (5 baris terakhir), lalu cek apa yang harus dikerjakan selanjutnya."
