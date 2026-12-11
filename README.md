# Student Services Marketplace

Web Development I course project - Borg El Arab Technological University.

Built with **React** (Vite) and **Supabase** (database + login).

## Pages
Home, Services (search + category filter), Service Details, Service Request, Categories, Providers, Offer Service, How It Works, FAQ, About, Contact, Login, Sign Up.

## Run the project

1. Create a project on [supabase.com](https://supabase.com) and run `supabase.sql` in the SQL Editor.
2. Copy `.env.example` to `.env` and fill in your project URL and publishable key.
3. In Supabase go to Authentication > Sign In / Providers > Email and turn off "Confirm email".
4. Install and start:

```
npm install
npm run dev
```

## Build for the server

```
npm run build
```

Upload the content of the `dist` folder.

## Folders

- `src/pages` - one file for each page
- `src/Form.jsx` - one form component with validation, used by all forms
- `src/supabase.js` - Supabase connection and the function that loads services
- `supabase.sql` - tables, security rules and sample data
