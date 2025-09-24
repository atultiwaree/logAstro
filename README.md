# Astro Journal App

A React Native mobile app that allows users to view daily horoscopes for their selected zodiac sign and write personal journal entries for each day. The app supports offline storage, theme switching, and multiple languages.

## Features

- View daily horoscopes in a clean, user-friendly interface
- Add, edit, and view personal journal entries with offline persistence
- Browse a list of previously saved journal entries
- Auto-save journal entries as you type
- Theme switching (light/dark)
- Multilingual support
- State management using Redux Toolkit
- Local storage using AsyncStorage / MMKV

## Tech Stack

- **React Native** (0.80.2)
- **Redux Toolkit** for state management
- **Redux Persist** for local persistence
- **AsyncStorage / MMKV** for offline storage
- **React Navigation** for routing
- **React Native Linear Gradient** for gradient UI
- **TypeScript** for type safety
- **Jest & React Native Testing Library** for testing
- **i18next** for translations

## Installation

1. Clone the repository:

```bash
git clone https://github.com/atultiwaree/logastro.git
cd logastro
npm run android
npm run dev