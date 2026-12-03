# DEV@Deakin Platform

Consists of a HTML/CSS frontend and an Express.js backend

The API includes the `/newsletter-signup` endpoint which sends the user an email via Mailgun

## Getting started

1. Install Node.js
2. Create an `.env.local` file and add the mailgun domain and API key to it as the following:
- MAILGUN_EMAIL_DOMAIN="domain.com"
- MAILGUN_API_KEY="key"
3. Install dependencies with `npm i`
4. Start the website with `npm run start`