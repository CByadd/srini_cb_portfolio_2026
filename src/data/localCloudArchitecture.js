export const localCloudMarkdown = `
# Local Cloud Platform

> **A Self-Hosted Vercel Alternative** engineered for local workstations and VPS environments. Local Cloud automates repository management, dependency resolution, production builds, and process daemonization—allowing developers to run an entire application catalog under custom domains on a single localized server.

---

## System Architecture

The Local Cloud Platform operates on a decoupled, microservice-inspired architecture. It splits responsibilities between a lightweight native client and a robust headless Node.js daemon.

\`\`\`text
                      ┌──────────────────────┐
                      │    User Interface    │
                      │  (Tauri + React.js)  │
                      └──────────┬───────────┘
                                 │ WebSockets / HTTP REST
                                 ▼
┌─────────────────────────────────────────────────────────────┐
│                      LOCAL CLOUD ENGINE                     │
│                       (Node.js / Fastify)                   │
│                                                             │
│  ┌────────────────┐  ┌────────────────┐  ┌───────────────┐  │
│  │ Git Management │  │ Build Pipeline │  │ Telemetry WSS │  │
│  └───────┬────────┘  └───────┬────────┘  └───────┬───────┘  │
│          │                   │                   │          │
└──────────┼───────────────────┼───────────────────┼──────────┘
           │                   │                   │
           ▼                   ▼                   ▼
    ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
    │ Local Repos │     │ PM2 Cluster │     │ HTTP Proxy  │
    │ (Workspaces)│     │ (Daemons)   │     │ (Routing)   │
    └─────────────┘     └─────────────┘     └─────────────┘
\`\`\`

### 1. Desktop Client (Tauri + React)
Provides a native desktop interface to manage deployments, view live logs, and configure routing. Built with Rust (Tauri) to maintain a sub-20MB memory footprint, offering deep OS integration without the heavy overhead of Electron.

### 2. Local Engine (Node.js + Fastify)
The core daemon process handling the heavy lifting. It listens on a dedicated internal port, accepting deployment payloads, executing shell commands, and streaming stdout/stderr back to the client.

### 3. Routing Layer (http-proxy)
A dynamic reverse proxy that routes incoming traffic from custom local domains (e.g., \`*.local.dev\`) to the randomly assigned application ports. It eliminates \`EADDRINUSE\` conflicts and manual port tracking.

### 4. Process Manager (PM2 Integration)
Ensures zero-downtime reloads and persistent background daemonization. Applications remain alive and monitored even after the Tauri client UI is closed.

---

## Deployment Lifecycle (Sequence Flow)

The deployment pipeline is fully automated. When a user initiates a deployment, the engine executes a strict sequence of events:

\`\`\`text
User         Tauri Client        Local Engine         PM2 Daemon        Proxy Router
 │                │                   │                   │                  │
 │─(1) Deploy ───>│                   │                   │                  │
 │                │─(2) POST Payload >│                   │                  │
 │                │                   │─(3) Git Clone ───>│                  │
 │                │                   │─(4) npm install ─>│                  │
 │                │<──(5) WSS Logs ───│                   │                  │
 │                │                   │─(6) npm build ───>│                  │
 │                │                   │─(7) pm2 start ───>│                  │
 │                │                   │                   │─(8) Map Port ───>│
 │<─(9) Success ──│<──(10) Status ────│                   │                  │
\`\`\`

### Phase Breakdown:
1. **Initialization:** The user provides a Git repository URL (or local path) and environment variables via the UI.
2. **Clone & Install:** The Engine clones the repo into a managed workspace, parses \`package.json\`, and automatically detects the package manager (npm, yarn, pnpm) to install dependencies.
3. **Build Stage:** The engine runs the production build step (e.g., \`npm run build\`). Build logs are piped directly into a WebSocket channel, streaming to the UI in real-time.
4. **Daemonization:** Once the build is verified, PM2 spawns the application on a randomly assigned, available local port.
5. **Proxy Configuration:** The routing layer updates its in-memory registry, mapping the chosen custom domain to the new PM2 port.

> **End Result:** The developer can instantly visit \`http://my-app.local\` in their browser and see their production build running flawlessly.

---

## Core Operational Features

### Live Telemetry & Observability
Real-time multi-channel WebSocket streaming is implemented for system telemetry. The engine broadcasts CPU usage, memory consumption, build outputs, and PM2 process controls at 60Hz intervals, ensuring the client UI reflects the exact state of the daemon.

### Dynamic Port Allocation
The platform utilizes a port-hunting algorithm that binds to the first available TCP port in the ephemeral range. This completely eliminates manual port management and port collision errors.

### Wildcard Subdomain Routing
By modifying the local \`hosts\` file or using a local DNS resolver (like \`dnsmasq\`), the integrated reverse proxy intercepts all \`*.local\` traffic, parses the \`Host\` header, and proxies the request to the corresponding PM2 daemon port seamlessly.

### Uncompromising Resource Efficiency
By offloading the UI to a Tauri webview and keeping the daemon as a headless Node.js process, the entire platform consumes a fraction of the RAM required by traditional containerized solutions (like Docker), making it perfect for resource-constrained laptops.
`;
