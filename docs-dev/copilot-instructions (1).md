# Chromatic

Expo app in TypeScript for Android and iOS. Chromatic.md is the source of truth. Also follow AGENTS.md.

- Routes only in src/app; keep them thin. Put feature code in src/features/<feature>, database code in src/db.
- Keep colour logic as pure TypeScript with no React or Expo imports, with unit tests.
- No backend, accounts or network calls. Must work offline.
- SQLite for palettes and favourites, AsyncStorage for small preferences, Zustand only for shared Colour Lab state.
- Install packages with `npx @expo/agent-cli install <package>`, only when needed.
- Never hand-edit ios/ or android/.
- Before finishing, run `npx @expo/agent-cli typecheck`, `npx @expo/agent-cli lint` and the relevant tests.
- Do one milestone or less at a time. Ask before adding features not in the spec.
