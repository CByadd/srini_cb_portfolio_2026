export const adscapeMarkdown = `
# Adscape Digital Signage CMS

[Visit Adscape.co.in](https://adscape.co.in/)

> **An Enterprise-Grade Signage Network** engineered to orchestrate hundreds of remote displays. Consists of a multi-platform React dashboard built natively for Android, Windows, and Linux, alongside a high-throughput Node.js backend.

---

## System Architecture

The ecosystem relies on three distinct layers ensuring maximum uptime, remote observability, and seamless campaign delivery to edge nodes.

\`\`\`text
                      ┌──────────────────────┐
                      │ Adscape Admin (Web)  │
                      │ & Native Client Apps │
                      └──────────┬───────────┘
                                 │ HTTP REST / WSS
                                 ▼
┌─────────────────────────────────────────────────────────────┐
│                      BILLBOARD HUB BACKEND                  │
│                      (Node.js / Express)                    │
│                                                             │
│  ┌────────────────┐  ┌────────────────┐  ┌───────────────┐  │
│  │ Campaign Logic │  │ Hardware Tele. │  │ Payment (RZP) │  │
│  └───────┬────────┘  └───────┬────────┘  └───────┬───────┘  │
│          │                   │                   │          │
└──────────┼───────────────────┼───────────────────┼──────────┘
           │                   │                   │
           ▼                   ▼                   ▼
    ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
    │ PostgreSQL  │     │ Remote RPi  │     │ Firebase    │
    │  (Prisma)   │     │ & Android   │     │  Auth / DB  │
    └─────────────┘     └─────────────┘     └─────────────┘
\`\`\`

### 1. The Adscape CMS (Web & Native)
A powerful multi-platform dashboard compiled natively for **Android, Windows, and Linux**. Advertisers use it to upload creatives (images/videos), schedule campaigns with strict time slots, and monitor play-logs. Integrated with Razorpay for automated billing based on screen time.

### 2. Node.js Telemetry Server
The core engine acting as the middleman between the web UI and the physical screens. It executes a complex approval automation flow for campaigns and processes high-frequency WebSocket heartbeats from displays (tracking temperature, network status, and current playback).

### 3. Edge Devices (Raspberry Pi OS & Android Player App)
The network leverages both a stripped-down, hardened Linux image tailored for digital signage, and a dedicated native Android Player App. They silently poll the backend for asset updates, pre-cache media, and gracefully handle offline playback.

---

## Deployment Lifecycle

Campaigns follow a rigorous approval and synchronization flow:

1. **Upload & Approval**: Advertisers submit assets. The system transcodes videos to optimal formats and awaits SuperAdmin approval.
2. **Edge Synchronization**: Once approved, all assigned nodes (Raspberry Pi and Android) are notified via WebSockets to silently pre-cache the new assets in the background.
3. **Seamless Transition**: At the exact scheduled minute, the edge nodes hot-swap the playlists with zero black-screen downtime.
4. **Proof of Play**: Nodes stream cryptographic play-logs back to the server, ensuring advertisers are only billed for successful rendering.

---

## Core Operational Features

### Hardware Telemetry
The backend tracks the thermal state, CPU load, and storage capacity of every node in the field. Admins can remotely trigger reboots or cache-clears if a node becomes unstable.

### Granular Scheduling
A conflict-resolution algorithm prevents double-booking of ad slots, automatically recalculating available inventory based on complex recurring schedules.
`;
