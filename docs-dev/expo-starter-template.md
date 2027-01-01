# Expo Starter Template

## Overview

**Repository:**
[Tmanlip/expo-starter-template](https://github.com/Tmanlip/expo-starter-template)\
**Local path:**
`C:\Aiman\Personal\Project-Personal\mobile-app-development\expo-starter-template`\
**Default branch:** `main`\
**Purpose:** A minimal, reusable Expo foundation for future Android,
iOS, and web applications.

The template is intended to provide a clean starting point for new
mobile projects without forcing every app to share the same
architecture, backend, database, or business logic.

## Technology Stack

  Area                      Technology
  ------------------------- -----------------------------------------------
  Framework                 Expo SDK 58
  Navigation                Expo Router
  UI runtime                React Native
  Language                  TypeScript
  React                     React 19.3.0
  React Native              0.88.2
  State management          Zustand
  Server-state management   TanStack Query
  HTTP client               Axios
  Form handling             React Hook Form
  Validation                Zod
  Local key-value storage   AsyncStorage
  Secure storage            Expo SecureStore
  Local database            Expo SQLite
  Image handling            Expo Image
  Animations                React Native Reanimated
  Testing                   Jest, jest-expo, React Native Testing Library
  Web support               React Native Web
  Build/development         Expo CLI and EAS-compatible Expo tooling

## Project Configuration

-   Expo Router uses `src/app` as the application route directory.
-   The project entry point is `expo-router/entry`.
-   TypeScript strict mode is enabled.
-   The `@/*` path alias maps to `src/*`.
-   Typed routes and React Compiler are enabled in Expo experiments.
-   The app uses automatic system light/dark appearance.
-   Expo SecureStore and Expo SQLite are configured as Expo plugins.

## Available Scripts

Run these commands from the project directory:

``` powershell
npm start
npm run android
npm run ios
npm run web
npm run lint
```

The `ios` command starts the iOS development target through Expo. Since
development is on Windows, use a cloud build service such as EAS Build
when an iOS native build is required.

## Validation Status

The initial template setup was validated successfully:

-   `npx expo-doctor` --- **20/20 checks passed**.
-   Expo development server started successfully.
-   Web bundling completed successfully.
-   Git working tree was clean after the initial commit.

The environment reported Expo 58.1.5, React Native 0.88.2, and React
19.3.0 at the time of setup.

## GitHub Repository

The project has been pushed to:

**https://github.com/Tmanlip/expo-starter-template**

Initial commit:

``` text
f6ba31e Initial Expo starter template
```

The remote's default branch is `main`. The repository was verified by
fetching `package.json` from the remote.

The repository was created as **Public**. If that is not the intended
visibility, change it under **GitHub → Repository Settings → General →
Danger Zone → Change repository visibility**.

The repository can be marked as a GitHub Template Repository under
**Settings → General → Template repository**. Once enabled, GitHub's
**Use this template** workflow can create a new repository from it.

## How to Start a New App from the Template

1.  Open the GitHub repository.
2.  Select **Use this template**.
3.  Create a new repository with the new app's name.
4.  Clone the new repository to the development machine.
5.  Update the app identity and configuration, including the app name,
    slug, scheme, icons, and other branding.
6.  Add only the dependencies and features required by that app.
7.  Configure its own backend, database, environment variables, and
    deployment setup where needed.

Each new app should have its own Git repository and independent
development lifecycle. It should not depend on the starter repository at
runtime.

## Template Scope and Principles

The starter is deliberately minimal. It provides common Expo and React
Native foundations while leaving product-specific decisions to each app.

Keep these principles:

-   Do not add app-specific business logic to the template.
-   Do not assume every app needs a backend or database.
-   Add dependencies only when a project needs them.
-   Configure app identity and deployment independently for each new
    project.
-   Keep each generated project independent from the template after
    creation.
-   Update the template only when a reusable foundation is genuinely
    needed.

## Status

**Setup complete.** The Expo starter project is on GitHub and is ready
to serve as the foundation for future mobile application projects.
