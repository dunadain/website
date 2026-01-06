# Nexus Games Website

This is the official website for Nexus Games, built with [Next.js](https://nextjs.org) and [Tailwind CSS](https://tailwindcss.com).

## Getting Started

First, install dependencies:

```bash
yarn install
```

Then, run the development server:

```bash
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

- `src/app/page.tsx`: The main landing page.
- `src/app/globals.css`: Global styles and Tailwind configuration.

## Features

- Modern, dark-themed design suitable for a game company.
- Responsive layout.
- "Our Games" showcase section.

## Deployment (Self-Hosting)

Since Vercel services may be unstable in China, it is recommended to deploy to a Virtual Private Server (VPS) provided by cloud vendors like **Aliyun (阿里云)** or **Tencent Cloud (腾讯云)**.

### 1. Build for Production

On your server (or locally and then transfer):

```bash
yarn build
```

### 2. Run with PM2

Use [PM2](https://pm2.keymetrics.io/) to keep your application running in the background.

```bash
# Install PM2 globally
npm install -g pm2

# Start the application
pm2 start npm --name "nexus-games" -- start
```

### 3. Configure Nginx (Recommended)

Using Nginx as a reverse proxy is highly recommended to handle port forwarding (80 -> 3000) and SSL.

Example Nginx configuration (`/etc/nginx/sites-available/default`):

```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

