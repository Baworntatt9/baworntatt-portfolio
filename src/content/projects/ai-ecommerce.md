---
title: "AI-Powered E-Commerce Platform"
summary: "A multi-vendor marketplace for buyers, sellers and admins, with an AI shopping assistant and product recommendations."
label: "Full-stack · AI"
categories: ["AI & ML", "Web apps", "Backend & APIs"]
stack: ["Next.js", "Go", "Fiber", "PostgreSQL", "Redis", "MCP", "OpenRouter", "Docker"]
cover: /projects/ai-ecommerce/cover.webp
featured: true
order: 2
---

## Overview

Many sellers run their own stores in one marketplace. Buyers shop across them, chat with sellers and get help from an AI assistant. Admins approve sellers and keep the platform clean. The whole site works in Thai and English.

<figure><img src="/projects/ai-ecommerce/home.webp" alt="Lumo marketplace home page" loading="lazy" /><figcaption>Home page of the marketplace, shown in English (it also runs in Thai)</figcaption></figure>

## What I built

- The platform in Next.js with a Go and Fiber backend, PostgreSQL and Redis
- Sign-in with email or Google, and role-based access for buyers, sellers and admins
- AI features through MCP and OpenRouter: a chat assistant that streams its replies and shows matching products from the catalogue (cover image: asking for running shoes under 2,000 baht), and personalized product recommendations

## Features

- **Buyers:** browse, wishlist, cart, checkout, reviews and direct chat with sellers
- **Sellers:** manage their store, products and orders, and reply to buyers
- **Admins:** approve sellers, ban users and remove content
- **AI:** recommendations from the current product or the buyer's past orders, and a shopping assistant

<figure><img src="/projects/ai-ecommerce/product.webp" alt="Product page with gallery, price and actions" loading="lazy" /><figcaption>Product page</figcaption></figure>

<figure><img src="/projects/ai-ecommerce/search.webp" alt="Search results with category and price filters" loading="lazy" /><figcaption>Search with filters and sorting</figcaption></figure>

## Quality

- Unit tests on both sides (Vitest and Go tests), end-to-end tests with Playwright and load tests with k6
- Linting and SonarQube scans
- The whole stack runs with one Docker Compose command

