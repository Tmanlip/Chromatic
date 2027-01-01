# Chromatic — Expo Product & Engineering Specification

**Status:** Proposed small MVP  
**Starter:** [`Tmanlip/expo-starter-template`](https://github.com/Tmanlip/expo-starter-template)  
**Platforms:** Android and iOS first; web is validated feature-by-feature

> An interactive colour playground for building palettes and playing colour challenges.

## Expo template baseline

These specifications target the cloned [Tmanlip/expo-starter-template](https://github.com/Tmanlip/expo-starter-template).

**Confirmed from the inspected `main` branch:** Expo SDK `~58.1.5`, React Native `0.88.2`, React `19.3.0`, TypeScript `~6.0.3` (strict mode), Expo Router `~58.1.2`, TanStack Query, Axios, Zustand, Zod, React Hook Form, `expo-sqlite`, AsyncStorage, SecureStore, Reanimated, Gesture Handler, Expo Image, Expo Dev Client, Jest, jest-expo and React Native Testing Library. The template uses `src/app` for routes and the `@/*` alias for `src/*`.

### Implementation conventions
- Use Expo Router file-based navigation. Keep route files in `src/app`; put reusable components, domain logic, hooks, schemas, services and repositories outside it.
- Use TanStack Query for remote/server state; Axios for HTTP; SQLite for relational/offline records; AsyncStorage for small non-sensitive preferences; SecureStore only for credentials/secrets.
- Use Zustand for shared client state, not as a replacement for server-state caching. Use Zod at API/form boundaries and React Hook Form for complex forms.
- Reuse Reanimated and Gesture Handler for meaningful interactions. Reuse existing Jest tooling for domain and component tests.
- Follow the repository `AGENTS.md`: consult current SDK-specific Expo docs before implementing Expo APIs; install packages with `npx @expo/agent-cli install <package>`; run `npx @expo/agent-cli status` after native dependency changes; never hand-edit generated `ios/` or `android/` directories.
- Expo Go does not include every native module. Use a development build when required and test native integrations on physical devices. EAS Build can produce cloud Android/iOS builds.
- Treat web as a separately verified target. Do not promise parity for native location, screen-time, mapping, notifications or low-latency audio.
- Before completion run `npx @expo/agent-cli typecheck` and `npx @expo/agent-cli lint`, plus relevant tests and platform smoke checks.
- Candidate dependencies mentioned below are not instructions to install them all. Check SDK compatibility first.

### Suggested source layout
```text
src/
  app/                  # Expo Router routes/layouts
  components/           # shared UI
  features/<feature>/   # components, hooks, schemas, services
  db/                   # SQLite client, migrations, repositories
  stores/               # Zustand stores
  constants/
  hooks/
```

---

## 1. Product overview

Chromatic is a Colour Lab, not just a HEX converter. Users manipulate colours, generate harmony palettes, lock swatches and complete colour-matching challenges.

**Target users:** Casual visual creators, designers, developers and people learning colour theory.

**Core interaction:** Choose colour → adjust → generate palette → lock/regenerate → play challenge → save.

## 2. Product differentiation

Make experimentation primary: lock one swatch while regenerating others, adjust with a wheel/sliders and include a matching mini-game.

## 3. MVP scope

### Must have
- Colour wheel or HSV/HSL controls.
- HEX/RGB/HSL display and copy.
- Complementary, analogous, triadic and monochromatic palettes.
- Lock swatches and regenerate unlocked colours.
- Save palettes and favourite colours.
- One colour-matching challenge.
- Offline operation.

### Later expansion
- Photo palette extraction.
- Contrast/accessibility helper and colour-vision simulation.
- Gradient editor, export and palette sharing.

Keep the initial release deliberately small. Do not add accounts, social features, a general-purpose backend or automatic integrations unless the core product requires them.

## 4. UX and Expo Router screen map

| `src/app/(tabs)/index.tsx` | Home and quick actions |
| `src/app/(tabs)/explore.tsx` | Colour Lab |
| `src/app/(tabs)/saved.tsx` | Saved palettes/colours |
| `src/app/palette/new.tsx` | Palette generator |
| `src/app/color/[hex].tsx` | Colour detail/shades |
| `src/app/challenge.tsx` | Matching challenge |

These are suggested file-based routes. Keep route components thin and place reusable feature UI outside `src/app`.

## 5. Data model and domain rules

```ts
type ColorValue = { hex: string; r: number; g: number; b: number; h: number; s: number; l: number };
type Palette = {
  id: string; name: string;
  harmony: 'complementary' | 'analogous' | 'triadic' | 'monochromatic';
  colors: { color: ColorValue; locked: boolean }[];
  createdAt: string;
};
```

## 6. Expo architecture

- **Domain:** pure TypeScript conversion, palette, contrast and scoring functions.
- **Gestures:** existing Reanimated + Gesture Handler for wheel/drag controls.
- **State:** Zustand only for shared Colour Lab state; local state otherwise.
- **Persistence:** SQLite for palettes/favourites; AsyncStorage for lightweight preferences.
- **Rendering:** start with React Native Views and gradients. Evaluate custom canvas/GL/Skia only if standard components are insufficient, and verify SDK compatibility/dev-build needs first.
- **Backend:** none. Test colour algorithms as pure functions.

Reuse existing template packages before adding dependencies. For every proposed native package, verify SDK compatibility and whether a development build is required.

## 7. Development milestones

1. Define colour types, conversion functions and tests.
2. Build Colour Lab controls and live preview.
3. Implement harmony modes, swatch locking and regeneration.
4. Persist palettes/favourites with SQLite.
5. Add matching challenge and deterministic scoring.
6. Polish contrast preview, accessibility and animations; verify web and native.

## 8. Acceptance criteria

- HEX/RGB/HSL conversions pass boundary/common-value tests.
- Palette modes generate expected hue relationships.
- Locked swatches remain unchanged.
- Saved palettes persist after restart.
- Copy actions show feedback.
- Challenge scoring is deterministic.
- Controls work offline and expose accessible values/labels.

## 9. Risks and mitigations

It may feel generic. Prioritise Colour Lab and the challenge. Use perceptual colour difference for polished scoring; do not claim simple RGB distance is perceptually accurate.

## 10. Success measures

Track completion of the main interaction, repeat use, saved items/configurations and crash/performance indicators. Add analytics only after defining what data is strictly necessary and how it will be handled.

## 11. MVP definition of done

A user can create, adjust, save and copy palettes and complete a matching challenge offline on Android/iOS, with the core colour editor separately checked on web.

## 12. Build, test and release checklist

- [ ] Check current SDK docs and run `npx @expo/agent-cli status`.
- [ ] Install only needed packages using `npx @expo/agent-cli install <package>`.
- [ ] Add and test SQLite migrations/repositories where applicable.
- [ ] Unit-test domain logic independently from screen components.
- [ ] Run `npx @expo/agent-cli typecheck` and `npx @expo/agent-cli lint`.
- [ ] Verify Android and iOS development builds; test native integrations on physical devices.
- [ ] Validate web separately and document unsupported features.
- [ ] Configure app identity, scheme, icons, permissions and config plugins in `app.json`; do not hand-edit generated native folders.
- [ ] Use EAS cloud builds for signed Android/iOS artifacts and verify current store submission requirements.
