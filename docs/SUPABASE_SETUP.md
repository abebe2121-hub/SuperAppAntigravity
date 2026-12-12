# Supabase Setup Guide

This project is pre-configured to connect to **Supabase** using JavaScript, `AsyncStorage`, and Expo environment variables.

## 1. Find Your Supabase Project Credentials

1. Sign in at [https://supabase.com](https://supabase.com) and open your project.
2. In your Supabase Dashboard, open **Project Settings -> API Keys** (or **Data API**).
3. Copy:
   - **Project URL** (looks like `https://your-project-id.supabase.co`)
   - **Publishable key** (your client-safe publishable key)

## 2. Configure Local Environment Variables

1. If `.env` does not exist yet, copy `.env.example` to `.env`:
   ```cmd
   copy .env.example .env
   ```
2. Open `.env` in the root of `MySuperApp` and set your credentials:
   ```env
   EXPO_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
   EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
   ```
3. Restart the Expo server with cache cleared so Expo picks up the new variables:
   ```cmd
   npx expo start -c
   ```

## 3. Security Rules

- **Never** commit `.env` to Git (`.env` is already listed in `.gitignore`).
- **Never** place your `service_role` (or secret) key inside `.env` or any file in this mobile app—anything prefixed with `EXPO_PUBLIC_` is bundled into the client app.
- Always use Supabase **Row Level Security (RLS)** policies to protect your database tables.

## 4. Using the Client in Code

Import the pre-configured client from `src/services/supabase.js`:

```js
import { supabase, isSupabaseConfigured, getSupabaseClient } from '../src/services/supabase';
```

`src/services/supabase.js` automatically configures:
- `react-native-url-polyfill/auto` for React Native URL support
- `@react-native-async-storage/async-storage` for persisting login sessions
- `autoRefreshToken: true`, `persistSession: true`, and `detectSessionInUrl: false`
