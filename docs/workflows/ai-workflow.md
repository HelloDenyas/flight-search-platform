# AI Workflow Rules

## Step 1 — Planning Mode (mandatory)

Before writing code:
- analyze architecture
- identify affected modules
- list dependencies
- identify risks

DO NOT write code in this step.

Output must include:
- file structure
- component structure
- state plan
- edge cases

---

## Step 2 — Review

Human (you) must approve the plan before implementation.

---

## Step 3 — Implementation Mode

- implement ONLY approved plan
- no unrelated changes
- no refactors outside scope
- use TypeScript
- keep components small

---

## Step 4 — After Changes

- update docs if architecture changed
- keep feature modules consistent