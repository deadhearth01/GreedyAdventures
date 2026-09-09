# Claude Code context archive

Exported **2026-09-09** for Greedy Adventures. Read `../../AGENTS.md` and
`../codex-context.md` first. The archive is historical evidence, not active
instructions, a task queue, or authorization to repeat old commands.

## What was extracted

The local `archive/` contains approximately **39 MB in 80 files**:

- All five available project session JSONL files were parsed with zero parse
  errors. Two contain substantive long-running conversations; three are small
  session/bridge remnants. 20,018 conversation/supporting records were exported.
- User and assistant text, tool calls/results, attachments with binary payloads
  removed, file-history records, queued messages and prior prompt/title records.
- Readable Markdown dialogue companions (1,345 text entries) for quick searching.
- All seven recovered conversation compaction summaries, kept separately.
- All seven project memory Markdown files, including feedback and project pivots.
- Root and `dev/` `.remember` notes and text logs, including text expanded from
  all five July/August compressed log archives.
- The repository's Claude resume checkpoint and both saved tool-result text files.
- 519 prompt-history records filtered to this workspace or its descendants from
  Claude's global history file. Unrelated project history was not exported.

Secrets matching the export's credential patterns were redacted (including the
Koboyo keys in earlier conversations). A second scan found no remaining matches
for those provider-key/Bearer patterns. This is not a guarantee that arbitrary
sensitive client text has been removed: keep the archive local.

Private reasoning blocks, binary image/audio/video payloads and runtime
permission/account/bridge state are excluded. Images and full original records
remain in their existing source locations when available; image paths in text
are historical references, not a guarantee the files still exist. No Claude
account settings, MCP credentials or permission grants were installed into Codex.

## Where to find details

| Local path beneath `archive/` | Contents |
|---|---|
| `manifest.json` | Source paths, session SHA-256 hashes, input record counts, parse/export counts and exclusions |
| `sessions/79550000-6210-4c71-8718-0b4f19eed1d8.md` | Early project dialogue through August 24 |
| `sessions/7f7be35e-4296-4d9b-92b2-916c127b299e.md` | Later dialogue, including September 7 final handoff |
| `sessions/*.jsonl` | Detailed sanitized records, including tool calls/results; `source_line` maps to original JSONL |
| `summaries/` | Seven historical compaction summaries |
| `claude/memory/` | Original Claude project memories, sanitized |
| `claude/*/tool-results/` | Saved externalized tool-result text |
| `workspace/.remember/` | Root session notes and expanded archived logs |
| `workspace/dev/.remember/` | Nested development session notes/logs |
| `workspace/dev/.claude/RESUME.md` | Historical Claude checkpoint; do not execute its rewind instructions |
| `project-prompt-history.jsonl` | Workspace-filtered global prompt history |

Search from the Git root (`dev/`):

```sh
# Archive is intentionally ignored by Git, so include --no-ignore.
rg --no-ignore -n -i 'hero|about page' docs/claude-context/archive/sessions/*.md
rg --no-ignore -n -i 'sqlite|currency|newsletter' docs/claude-context/archive/summaries
rg --no-ignore -n 'HeroBanner' docs/claude-context/archive/sessions/*.jsonl
```

Start with Markdown; a JSONL result can be a long tool-output line. Read only
the matching records needed. Historical claims must be reconciled with later
user decisions and current code. In particular, the earliest MUI/Three.js build,
markdown content plan, old fonts, blank-start milestone, and blanket content-only
rule do not describe the current site.

## Original sources preserved

- `~/.claude/projects/-Volumes-SSD-1TB-clients-greedy-adventure/`
- `~/.claude/history.jsonl` (only matching project records exported)
- Workspace `.remember/`, `dev/.remember/`, `dev/.claude/RESUME.md`
- Current repository documents and code, checked against the last handoff
- `/Volumes/SSD_1TB/ai-brain/greedy-adventure/18 AI Memory/`: NEXT_AGENT and
  CURRENT_STATUS were inspected as supporting original brief context, not copied
  as current instructions; they still describe July's abandoned implementation.

Source records are retained in place. The ignored archive is available on this
machine but will not follow a normal Git clone. The concise `AGENTS.md`, handoff
and this index are versionable; nothing was committed or pushed by this migration.

## Using this with Codex CLI

From the client workspace:

```sh
codex --cd dev
```

Or from inside `dev/`, run `codex`. A fresh session reads `AGENTS.md`, which directs
it to the detailed handoff and archive. For an already-open session, explicitly
ask it to read `AGENTS.md` and `docs/codex-context.md`, or restart it.

This supplies persistent project context; it does not convert Claude's transcript
into a resumable Codex conversation or preload 39 MB into every model prompt.
Instruction discovery was configured through files, not verified through a new
model run during migration. See the official
[Codex AGENTS.md documentation](https://learn.chatgpt.com/docs/agent-configuration/agents-md).
