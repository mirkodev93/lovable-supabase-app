# Lovable Supabase App

This project is a simple web application built using Lovable and Supabase for authentication. It features a login page and an admin interface that displays a message upon successful login.

## Features

- User authentication using Supabase
- Login page with email and password fields
- Admin interface that displays a confirmation message after login

## Project Structure

```
lovable-supabase-app
├── src
│   ├── components
│   │   ├── AdminMessage.tsx
│   │   └── LoginForm.tsx
│   ├── pages
│   │   ├── index.tsx
│   │   └── admin.tsx
│   └── types
│       └── index.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd lovable-supabase-app
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Set up Supabase:
   - Create a Supabase project at [Supabase.io](https://supabase.io).
   - Obtain your Supabase URL and API key.
   - Configure your Supabase client in the project.

4. Run the application:
   ```
   npm start
   ```

5. Open your browser and navigate to `http://localhost:3000` to access the login page.

## Usage

- Enter your email and password to log in.
- Upon successful login, you will be redirected to the admin interface displaying the message:
  “I know how to use Lovable efficiently for website creation, this test project doesn't scare me.”

## Testing Credentials

For testing purposes, you can use the following credentials:
- Email: test@example.com
- Password: password123

## License

This project is licensed under the MIT License.