# Surau Phone Store

Surau Phone Store is a Vite + React storefront and admin panel for M Sugau Phones. It lets customers browse available devices, open a product detail page, and continue purchases on WhatsApp. It also includes a password-protected admin area backed by Supabase for managing inventory, uploads, and admin password changes.

## Features

- Customer storefront with search, condition filters, and price sorting
- Product detail pages with WhatsApp purchase links
- About and Contact pages for the business
- Admin dashboard for adding, editing, deleting, and marking phones as sold
- Image uploads through a Supabase Edge Function and storage bucket
- Password-based admin access using Supabase Edge Functions

## Tech Stack

- React 18
- TypeScript
- Vite
- Tailwind CSS
- shadcn/ui
- TanStack Query
- Supabase
- Vitest

## Routes

- `/` - storefront
- `/phone/:id` - phone details
- `/admin` - admin login and inventory management
- `/about` - business information
- `/contact` - contact details and WhatsApp shortcut

## Prerequisites

- Node.js 20.19+ or 22.12+
- npm
- A Supabase project
- Supabase Edge Functions deployed for `verify-admin` and `admin-phones`

## Environment Variables

Create a local `.env` file with:

```bash
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_PUBLISHABLE_KEY=your_supabase_anon_key
```

The deployed Edge Functions also expect these server-side secrets in Supabase:

```bash
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
ADMIN_PASSWORD=optional_fallback_admin_password
```

## Supabase Requirements

This app expects the following resources in Supabase:

- Table `phones`
- Table `admin_config`
- Storage bucket `phone-images`
- Edge Function `verify-admin`
- Edge Function `admin-phones`

The generated client types live in `src/integrations/supabase/types.ts`.

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Add the required environment variables to `.env`.

3. Make sure your Supabase tables, storage bucket, and Edge Functions are available.

4. Start the development server:

```bash
npm run dev
```

5. Open the app in your browser at the local Vite URL, usually `http://localhost:8080`.

## Available Scripts

```bash
npm run dev
npm run build
npm run build:dev
npm run preview
npm run lint
npm run test
npm run test:watch
```

## Admin Flow

- Visit `/admin`
- Enter the configured admin password
- Manage phones, upload images, mark devices as sold, or change the admin password
- Password verification is handled by the `verify-admin` Edge Function
- Inventory mutations and uploads are handled by the `admin-phones` Edge Function

## Project Structure

```text
src/
  components/        Reusable UI and app components
  hooks/             Shared React hooks
  integrations/      Supabase client and generated types
  lib/               Data helpers and utilities
  pages/             Route-level pages
supabase/
  functions/         Edge Functions for admin auth and inventory actions
public/
  phones/            Static phone images
```

## Testing

Unit tests run with Vitest:

```bash
npm run test
```

## Build

Create a production build with:

```bash
npm run build
```

## Notes

- The storefront currently links buyers to WhatsApp using the phone number configured in `src/lib/phones.ts`.
- Branding text in the UI currently uses the business name "M Sugau Phones".
