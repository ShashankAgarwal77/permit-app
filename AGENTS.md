<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Screen design & build rules

## Always / Never

**Always:**
- Read `PRODUCT.md`, `DESIGN.md`, and `ai/INDEX.md` before designing or building any screen.
- Open the specific role, jobs, and workflow files in `ai/product/` that are relevant to the brief at hand.
- Use only tokens, components, and patterns already defined in `DESIGN.md`.
- If context is missing or out of date in `ai/` or `DESIGN.md`, draft it first, show it in chat, and wait for approval before writing it to disk.
- Stop at each Gate below and wait for explicit approval before moving to the next one.

**Never:**
- Never invent a color, token, component, or pattern inline that isn't already in `DESIGN.md`.
- Never build a screen that doesn't map to a documented role, job, and workflow in `ai/product/`.
- Never skip a Gate, even if the needed context or component seems like it should already exist.
- Never silently update `PRODUCT.md`, `DESIGN.md`, or any file in `ai/` without showing the change and getting approval first.

## Gates

Before building or changing any screen, follow these gates in order. STOP and wait for explicit approval at each one before moving to the next.

### 1. Context-setup gate

Read `ai/INDEX.md`, `PRODUCT.md` (product vision), `DESIGN.md` (design vision), and the relevant role, jobs, and workflow files under `ai/product/` for the brief (execution vision). If any of these is missing or needs updating for the brief, draft it, show it in chat, and wait for approval before writing it.

### 2. Design-system gate

If the screen needs a color, token, component, or pattern that isn't already in `DESIGN.md`, do NOT invent it inline. Propose the addition for `DESIGN.md` in chat, show the exact change, and wait for approval before writing it — then build using the approved addition.

### 3. Screen-execution gate

Build using only `DESIGN.md` tokens, components, and patterns, plus the relevant `ai/product/workflows` context. When done, show the result and wait for review before calling it finished.

NEVER skip a gate. If unsure whether context or a component exists, run the context-setup gate. If it doesn't exist, propose the context (product or design) in chat and build only once approved.
