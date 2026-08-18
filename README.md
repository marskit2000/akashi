# Akashi

A small guidance and entertainment app, like the Book of Answers. Swipe the book open to reveal one
sentence, review past guidance on a calendar, and see your profile stats.

## Stack

Expo (SDK 57) · Expo Router · TypeScript · NativeWind v5 (Tailwind v4) · Zustand + AsyncStorage ·
Clerk

## Setup

```bash
npm install
cp .env.example .env   # add your Clerk publishable key
npm start
```

`EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` is required; without it the app shows a setup notice instead of
the sign-in screen. Secret keys never live in the app — only the publishable key.

## Structure

```txt
src/app/(auth)     sign-in, sign-up
src/app/(tabs)     book, calendar, profile
src/components     AnswerBook, AuthField
src/data           answers.ts (hardcoded, typed content)
src/lib            date helpers, Clerk error formatting
src/store          Zustand store persisted to AsyncStorage
src/types          shared types
```

## Checks

```bash
npm run lint
npm run typecheck
```
