export const well2dayMarkdown = `
# Well2Day Player OS

> **A Privileged Android Application** built for unattended health kiosks. Deeply integrated at the OS level to provide silent updates, hardware peripheral control, and advanced BMI detection.

---

## System Architecture

Well2Day operates on specialized Android hardware. Because the app requires root-level permissions, it is deployed as a System Privileged App, bypassing standard Android security restrictions for complete hardware control.

\`\`\`text
                      ┌──────────────────────┐
                      │  Well2Day Web Admin  │
                      │    (React + Vite)    │
                      └──────────┬───────────┘
                                 │ REST / Socket.io
                                 ▼
┌─────────────────────────────────────────────────────────────┐
│                        WELL2DAY CLOUD                       │
│                      (Node.js / Express)                    │
│                                                             │
│  ┌────────────────┐  ┌────────────────┐  ┌───────────────┐  │
│  │ OTA OTA Update │  │ Kiosk Telemetry│  │ Analytics DB  │  │
│  └───────┬────────┘  └───────┬────────┘  └───────┬───────┘  │
│          │                   │                   │          │
└──────────┼───────────────────┼───────────────────┼──────────┘
           │                   │                   │
           ▼                   ▼                   ▼
    ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
    │ Kiosk Nodes │     │ PostgreSQL  │     │ USB Sensors │
    │ (Android OS)│     │  (Prisma)   │     │ (BMI Scale) │
    └─────────────┘     └─────────────┘     └─────────────┘
\`\`\`

### 1. Root-Level Android Player
Installed via \`deploy_privapp.ps1\` script to inject the APK directly into \`/system/priv-app/\` along with its custom XML permission whitelist. This grants the app the ability to silently reboot the device, install updates without user prompts, and lock the system into kiosk mode.

### 2. BMI Detection Engine
Interfaces directly with custom hardware via serial/USB protocols. The app parses raw byte streams from external scales and height sensors, calculating BMI instantly and visualizing the data via Chart.js on the kiosk screen.

### 3. Centralized Management Server
A Node.js backend powered by Prisma. It maintains persistent WebSocket connections with thousands of kiosks, monitoring their online status, app version, and sensor health in real-time.

---

## Deployment Lifecycle

The Over-The-Air (OTA) update pipeline is completely autonomous:

1. **Release**: Engineers push a new APK to the cloud server via the Admin Dashboard.
2. **Silent Download**: Kiosks receive a WebSocket trigger and download the APK to a secure temp directory in the background.
3. **Privileged Install**: Leveraging \`INSTALL_PACKAGES\` system permission, the app installs its own update silently.
4. **Auto-Restart**: The kiosk automatically reboots and launches the new version without any human intervention.

---

## Core Operational Features

### Advanced Hardware Interfacing
Direct integration with custom peripheral hardware via Android's USB Host API, allowing precise calibration and data reading from medical-grade sensors.

### Unbreakable Kiosk Mode
Overrides hardware buttons (Home, Back, Recent Apps) and suppresses system dialogs/notifications, ensuring users cannot exit the Well2Day flow.
`;
