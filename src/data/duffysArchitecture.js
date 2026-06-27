export const duffysMarkdown = `
# Duffy's Furniture E-Commerce

[Visit Duffy's Furniture](https://www.duffysfurniture.com.au/)

> **A High-Performance International E-Commerce Platform** built for a prominent furniture retailer. Features robust inventory management, dynamic search, and a bespoke internal Admin Dashboard for logistics.

---

## System Architecture

The platform is decoupled into three distinct layers: a lightning-fast SSR storefront, a secure internal React dashboard, and a heavy-duty Node.js processing backend powered by PostgreSQL.

\`\`\`text
  ┌──────────────────────┐        ┌──────────────────────┐
  │  Next.js Storefront  │        │   Admin Dashboard    │
  │    (React Query)     │        │  (React + Zustand)   │
  └──────────┬───────────┘        └──────────┬───────────┘
             │                               │
             └───────────────┬───────────────┘
                             │ REST
                             ▼
┌─────────────────────────────────────────────────────────────┐
│                    DUFFY'S CORE BACKEND                     │
│                     (Node.js / Express)                     │
│                                                             │
│  ┌────────────────┐  ┌────────────────┐  ┌───────────────┐  │
│  │ Inventory Sync │  │  Order Engine  │  │ Admin Metrics │  │
│  └───────┬────────┘  └───────┬────────┘  └───────┬───────┘  │
│          │                   │                   │          │
└──────────┼───────────────────┼───────────────────┼──────────┘
           │                   │                   │
           ▼                   ▼                   ▼
    ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
    │  PostgreSQL │     │  Stripe API │     │   Resend    │
    │  (Prisma)   │     │ (Payments)  │     │  (Emails)   │
    └─────────────┘     └─────────────┘     └─────────────┘
\`\`\`

### 1. Storefront (Next.js + Turbopack)
Utilizes Next.js App Router with Server-Side Rendering (SSR) to deliver instant page loads. React Query caches product data on the client-side to ensure seamless, jitter-free navigation between categories.

### 2. Internal Admin Dashboard (React + Vite)
A highly-responsive internal logistics dashboard built with **React**, **Zustand** for state management, and **Shadcn UI**. Staff use this interface to track active orders, manage inventory, and generate dynamic PDF invoices on-the-fly using \`jspdf\`.

### 3. E-Commerce Engine (Node.js & PostgreSQL)
A custom-built Express server that orchestrates complex checkout flows, calculates international shipping rates, and interfaces directly with a strictly typed **Prisma ORM** layer connected to a highly available **PostgreSQL** database.

---

## Core Operational Features

### Fuzzy Search & Indexing
Integrated \`fuse.js\` for highly tolerant, typo-resistant fuzzy searching across thousands of furniture SKUs, returning sub-millisecond results on the storefront.

### Secure Order Lifecycle
Combines \`bcryptjs\` and JWT for staff authentication while leveraging Stripe's secure APIs for zero-trust customer checkouts.
`;
