# Coding Rules

## General Rules

- Use TypeScript everywhere
- Avoid using "any"
- Keep files under 300 lines
- Prefer composition over large components

---

## Architecture Rules

- No business logic in UI components
- API calls must go through /services
- No direct fetch inside components
- Keep features isolated

---

## Quality Rules

- No duplicate utilities
- No silent refactors
- No renaming unrelated files
- Preserve existing structure unless explicitly told

---

## State Rules

- Use Zustand for global state
- Keep local state local when possible