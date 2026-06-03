# Folder Structure Rules

## Core Principle
Every feature is isolated inside its own module.

---

## Structure

src/
├── app/                # Next.js routes
├── components/        # Reusable UI components
├── features/          # Feature-based modules
├── services/          # API / external calls
├── hooks/             # Custom React hooks
├── store/             # Global state (Zustand)
├── lib/               # Utilities
├── types/             # TypeScript types

---

## Rules

- Components must not contain business logic
- Feature logic stays inside /features
- Shared logic goes into /lib
- API calls only inside /services
- No duplicate utilities allowed