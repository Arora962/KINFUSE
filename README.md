<p align="center">
  <img src="src/assets/kinfuse-logo.png" alt="KINFUSE logo" width="180" />
</p>

<h1 align="center">KINFUSE</h1>
<p align="center"><strong>Intelligent Edge Safety</strong></p>
<p align="center">Detect · Corroborate · Protect</p>

<p align="center">
  <img alt="React Native 0.86" src="https://img.shields.io/badge/React%20Native-0.86.0-087EA4?logo=react&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript&logoColor=white" />
  <img alt="Node.js 22.11+" src="https://img.shields.io/badge/Node.js-22.11%2B-339933?logo=nodedotjs&logoColor=white" />
  <img alt="Express" src="https://img.shields.io/badge/Express-4.x-404040?logo=express" />
  <img alt="Amazon DynamoDB" src="https://img.shields.io/badge/Amazon-DynamoDB-4053D6?logo=amazondynamodb&logoColor=white" />
  <img alt="Mobile demo" src="https://img.shields.io/badge/Mobile-Demo%20Mode-D95717" />
  <img alt="MIT license" src="https://img.shields.io/badge/License-MIT-12834E" />
</p>

KINFUSE is an edge safety research project that brings together physical sensing, hazard-associated motion event detection, local response and event recording. Its intended application is low-speed, unoccupied logistics carts operating in shared pedestrian environments, such as warehouses, factory aisles, hospital service corridors and campus logistics routes.

This repository contains the **React Native mobile demonstration application and an independent Node.js/Express event service backed by Amazon DynamoDB**. It presents a companion interface for reviewing near-miss events, exploring their locations and severity, and demonstrating the event monitoring workflow without requiring physical hardware.

> **Current status:** The mobile application (v0.0.1) runs in demonstration mode. It uses sample events and simulated readings, rather than live telemetry. The hardware prototype is a separate research implementation; its embedded source and firmware are not included in this repository snapshot. This project is not a certified safety controller or a production collision-avoidance system.

## Table of contents

- [Project overview](#project-overview)
- [Features](#features)
- [System architecture](#system-architecture)
- [Hardware prototype](#hardware-prototype)
- [Mobile application](#mobile-application)
- [Technology stack](#technology-stack)
- [Repository structure](#repository-structure)
- [Getting started](#getting-started)
- [Backend setup](#backend-setup)
- [API reference](#api-reference)
- [Event data model](#event-data-model)
- [Connecting the mobile application](#connecting-the-mobile-application)
- [Testing and validation](#testing-and-validation)
- [Troubleshooting](#troubleshooting)
- [Security and privacy](#security-and-privacy)
- [Limitations and roadmap](#limitations-and-roadmap)
- [Contributing](#contributing)
- [License](#license)

## Project overview

A sudden motion disturbance is not necessarily a hazardous event. Uneven floors, vibration, routine stops and changes in payload can affect inertial measurements, while a nearby object does not necessarily indicate a motion-related incident. KINFUSE explores the use of complementary sensor information and edge processing to distinguish hazard-associated disturbances and retain relevant event evidence.

The project has three complementary parts:

| Component | Purpose | Status |
| --- | --- | --- |
| Edge safety prototype | Physical sensing, local event evaluation, actuator response and persistent logging | Laboratory prototype, documented separately |
| Event service | HTTP event ingestion, retrieval and synthetic event creation | Source included in `backend/` |
| Mobile companion | Event visualization, analytics, maps and demonstration controls | Source included; local demo mode |

The edge device is responsible for physical sensing and local response. The mobile companion is intended for observation and review, not for issuing safety-critical motor commands. Remote connectivity is not intended to authorize local protective action.

### Intended applications

- Material transport carts in warehouses and distribution facilities.
- Factory and industrial logistics routes.
- Hospital service corridors and internal transport systems.
- Campus logistics and research mobile-robot platforms.
- Controlled laboratory demonstrations of embedded sensing and event monitoring.

## Features

### Available in the mobile application

- Branded KINFUSE splash screen with animated loading progress.
- Five-tab interface: Home, Map, Events, Insights and Device.
- Dashboard with sample event totals, average severity, named hotspots and a demonstration safety score.
- Simulated speed, obstacle distance and jerk readings refreshed every 1.5 seconds while the dashboard is mounted.
- In-app synthetic event generation without a server or connected device.
- Severity-based event filtering, newest-first sorting and event detail views.
- Interactive geographic markers and severity overlays using Leaflet and OpenStreetMap.
- Severity distribution, object-class counts and hotspot summaries.
- Sample device status, sensor indicators and interactive preference controls.
- System-aware light and dark themes with shared colors, icons and severity indicators.
- Android and iOS project configurations.

### Available in the backend

- Express-based JSON REST API.
- DynamoDB-backed event storage.
- Event ingestion from an external producer.
- Newest-first event retrieval.
- Synthetic event creation for API demonstrations.
- Environment-based AWS and server configuration.

### Research prototype capabilities

The separate laboratory prototype combines inertial, proximity and camera sensing, with optional GNSS metadata, local actuator outputs and SQLite event storage. The hardware work investigates event detection and response at the edge, including continued availability of locally committed records when remote communication fails.

## System architecture

The following diagram distinguishes the current repository from the separate hardware prototype. Dashed arrows represent an intended or separately configured integration, not an active connection in the current mobile build.

```mermaid
flowchart TD
    subgraph EDGE[Separate laboratory edge prototype]
        S[Physical sensors] --> E[Edge processing]
        E --> A[Local actuator outputs]
        E --> L[(SQLite local event records)]
    end
    subgraph API[Backend included in this repository]
        B[Node.js and Express REST API] <--> D[(Amazon DynamoDB)]
        Q[Synthetic event endpoint] --> B
    end
    subgraph MOBILE[Current React Native demo]
        M[Bundled sample events] --> H[Shared in-memory event state]
        G[Local event generator] --> H
        H --> UI[Dashboard / Map / Events / Insights]
        DEV[Sample device settings] --> U[Device screen]
    end
    L -. Optional HTTP forwarding .-> B
    B -. Future mobile integration .-> H
```

The mobile demo works independently of the backend. The backend can also be tested independently with HTTP clients or a separately configured event producer. The map requires internet access for its external scripts and map tiles.

## Hardware prototype

The laboratory system uses the following components. This table describes the research hardware, not dependencies that must be installed to run the mobile application.

| Component | Role |
| --- | --- |
| Raspberry Pi 5 | Edge computation and event processing |
| MPU6050 IMU | Chassis motion and acceleration sensing |
| HC-SR04 ultrasonic sensor | Front obstacle ranging |
| CSI camera | Visual input for object recognition |
| NEO-6M-type GNSS receiver | Optional location and speed metadata |
| ESP8266 / NodeMCU | Companion controller for alerting and GNSS relay |
| Buzzer | Audible local alert |
| MAX7219 LED matrix | Heartbeat / operating indication |
| L298N motor driver and DC motors | Laboratory motor response |
| SQLite | Non-volatile local event storage |

The research software uses Python, OpenCV, Picamera2 and a pre-trained MobileNet-SSD model. Embedded source, detailed electrical connections, model assets and deployment instructions are maintained separately and are not supplied by the mobile/backend repository. Do not attempt to operate a physical cart using this mobile demo.

## Mobile application

| Screen | Functionality |
| --- | --- |
| Splash | KINFUSE branding and animated transition to the application |
| Home / Dashboard | Demo safety score, simulated readings, event statistics, recent alerts and event simulation |
| Map | Located events displayed as colored markers and circular overlays, with popups and automatic map bounds |
| Events | Filterable event history, severity badges and pull-to-refresh animation |
| Event Detail | Object class, severity, distance, jerk, speed, timestamp, coordinates and event ID |
| Insights | Sample weekly chart, event-derived severity distribution, class counts and top named hotspots |
| Device | Sample device identity, battery and sensor values, sensitivity selector and preference toggles |

### Demo behavior

The app starts with 12 bundled sample events. Selecting the simulation control adds a newly generated event to the shared in-memory state, updating the dashboard, event list, map (when coordinates are available) and relevant insights. Events generated locally use IDs beginning with `sim-`.

The dashboard safety score is a UI demonstration heuristic, not a measured probability of safety or a validated risk metric. The weekly chart is a fixed sample dataset; the other insight charts are computed from the current event list. Device controls are local UI state only, and the reconnect action displays a demo notice. The event list's pull-to-refresh does not fetch remote data. Simulated events are not persisted across application restarts.

### Severity display

| Severity | Label | Display group |
| --- | --- | --- |
| 1 | Minor | Low / green |
| 2 | Low | Low / green |
| 3 | Moderate | Medium / amber |
| 4 | High | High / red |
| 5 | Critical | High / red |

The UI treats values of 2 or below as low severity and values of 4 or above as high severity. The research event model may use a score of 0, but the current named severity labels and insight chart cover levels 1–5.

### Maps and location

The map uses Leaflet 1.9.4 in a React Native WebView, with OpenStreetMap tiles. Sample locations are centered around Bengaluru, India. Events without a location remain visible in the event list but are excluded from the map. Markers and circles are illustrative event overlays, not an assessment of the actual safety of the surrounding area.

Although `react-native-maps` is listed as a dependency, the current `MapScreen.tsx` uses Leaflet rather than the native Google Maps component.

### Screenshots

<!-- Optional: add approved application screenshots to docs/screenshots/ and uncomment the block below. No screenshots from confidential invention documentation are included here.
<p align="center">
  <img src="docs/screenshots/home.png" alt="Home dashboard" width="220" />
  <img src="docs/screenshots/map.png" alt="Hazard map" width="220" />
  <img src="docs/screenshots/events.png" alt="Event history" width="220" />
</p>
<p align="center">
  <img src="docs/screenshots/splash.png" alt="Splash screen" width="220" />
  <img src="docs/screenshots/insights.png" alt="Insights" width="220" />
  <img src="docs/screenshots/device.png" alt="Device screen" width="220" />
</p>
-->

## Technology stack

| Layer | Technologies |
| --- | --- |
| Mobile framework | React Native 0.86.0, React 19.2.3 |
| Language | TypeScript (^5.8.3), JavaScript |
| Native runtime | Hermes, React Native New Architecture |
| UI | React Native components, Safe Area Context, React Native SVG |
| Mapping | React Native WebView, Leaflet 1.9.4, OpenStreetMap |
| Backend | Node.js, Express (^4.18.2), CORS, dotenv, UUID |
| Remote database | Amazon DynamoDB, AWS SDK for JavaScript v3 |
| Development and testing | Metro, ESLint, Jest, React Test Renderer |
| Separate edge prototype | Raspberry Pi, Python, OpenCV, Picamera2, MobileNet-SSD, SQLite, ESP8266 |

## Repository structure

```text
KINFUSE/
├── android/                    # Android native project and launcher resources
├── ios/                        # iOS native project, icons and CocoaPods configuration
├── backend/
│   ├── .env.example            # Environment template (listed in repository tree)
│   ├── package.json            # Backend dependencies and start script
│   └── server.js               # REST API and DynamoDB access
├── src/
│   ├── assets/
│   │   └── kinfuse-logo.png
│   ├── components/
│   │   ├── EventCard.tsx
│   │   ├── Icon.tsx
│   │   ├── SeverityBadge.tsx
│   │   ├── SimulateButton.tsx
│   │   ├── StatCard.tsx
│   │   └── TabBar.tsx
│   ├── config/
│   │   └── api.ts              # API URL and endpoint definitions
│   ├── data/
│   │   └── mockData.ts         # Sample data and local event generator
│   ├── screens/
│   │   ├── DashboardScreen.tsx
│   │   ├── DeviceScreen.tsx
│   │   ├── EventDetailModal.tsx
│   │   ├── EventsScreen.tsx
│   │   ├── HomeScreen.tsx      # Navigation and shared event state
│   │   ├── InsightsScreen.tsx
│   │   ├── MapScreen.tsx
│   │   └── SplashScreen.tsx
│   ├── types/
│   │   └── index.ts            # Event and location interfaces
│   └── theme.ts                # Light/dark palettes and formatting helpers
├── __tests__/
│   └── App.test.tsx             # Basic app rendering test
├── App.tsx                     # Root application component
├── app.json                    # Native registration and display name
├── index.js                    # React Native entry point
├── package.json                # Mobile dependencies and npm scripts
├── Gemfile                     # Ruby / CocoaPods tooling
├── LICENSE
└── README.md
```

**Naming note:** KINFUSE is the user-facing product name. The existing native registration name, iOS target, Android application ID (`com.roadsense`), backend package and default database name retain their legacy `RoadSense` identifiers. This is intentional for compatibility with the current source. Do not rename these independently without updating native registration and build configuration together.

## Getting started

### 1. Prerequisites

- Git and Node.js **22.11.0 or newer**, as specified in `package.json`.
- npm, included with Node.js.
- For Android: Android Studio, a compatible JDK (JDK 17 is a common React Native development choice), Android SDK and an emulator or physical Android device.
- For iOS: macOS, Xcode, Ruby, Bundler and CocoaPods.
- Internet access for initial dependency installation and map rendering.

The Android configuration specifies minimum SDK 24, compile/target SDK 36, Build Tools 36.0.0 and NDK 27.1.12297006. The included iOS project specifies deployment target 15.1; the resolved React Native and CocoaPods dependencies may impose additional requirements. See the [React Native environment setup guide](https://reactnative.dev/docs/set-up-your-environment) for native tooling installation.

No AWS account, Raspberry Pi, hardware connection or API configuration is required to run the current mobile demo.

### 2. Clone the repository and install dependencies

```bash
git clone https://github.com/Arora962/KINFUSE.git
cd KINFUSE
npm install
```

### 3. Run the Android application

Start an emulator in Android Studio, or connect a physical Android device with USB debugging enabled. Check the connection:

```bash
adb devices
```

Start Metro from the repository root:

```bash
npm start
```

In another terminal, from the same root directory:

```bash
npm run android
```

### 4. Run the iOS application (macOS)

Install the Ruby and CocoaPods dependencies:

```bash
bundle install
cd ios
bundle exec pod install
cd ..
```

Start Metro with `npm start`, then in a separate terminal run:

```bash
npm run ios
```

Alternatively, open `ios/RoadSense.xcworkspace` in Xcode and select the `RoadSense` scheme and a simulator. Physical-device builds require suitable signing and provisioning.

### 5. Try the demo

1. Open KINFUSE and proceed through the animated splash screen.
2. Review the sample safety score and simulated sensor readings on Home.
3. Use the event simulation control to generate a sample near-miss record.
4. Open Events to filter by severity and inspect individual event details.
5. Open Map and select an event marker (internet required).
6. Review Insights and explore the sample controls on Device.

## Backend setup

The backend is optional for the mobile demo. These steps configure it as an independent event service.

### 1. Install backend dependencies

From the repository root:

```bash
cd backend
npm install
```

### 2. Configure AWS and DynamoDB

Use an AWS account or development environment with access to a DynamoDB table. Configure credentials through an AWS CLI profile, an IAM role or another appropriate AWS SDK credential provider. Grant only the permissions needed by the service (`dynamodb:Query` and `dynamodb:PutItem` for the selected table).

The source defaults to the following DynamoDB schema:

| Setting | Value |
| --- | --- |
| AWS region | `ap-south-1` |
| Table name | `roadsense-events` |
| Partition key | `pk` (String), with event records using `EVENT` |
| Sort key | `timestamp` (Number, Unix epoch seconds) |
| Event identifier | `eventId` (String attribute, not the sort key) |

For a new test table, the following example matches the service's newest-first query. The AWS CLI must already be installed and configured; AWS resources may incur charges.

```bash
aws dynamodb create-table \
  --table-name roadsense-events \
  --attribute-definitions AttributeName=pk,AttributeType=S AttributeName=timestamp,AttributeType=N \
  --key-schema AttributeName=pk,KeyType=HASH AttributeName=timestamp,KeyType=RANGE \
  --billing-mode PAY_PER_REQUEST \
  --region ap-south-1

aws dynamodb wait table-exists \
  --table-name roadsense-events \
  --region ap-south-1
```

The sort-key schema above is inferred from the service's write and query behavior; infrastructure provisioning is not included. With this schema, two writes in the same second share a primary key and may overwrite one another. Use a test table and allow different timestamps for independent test records. A composite or otherwise unique sortable key is recommended for a future production schema.

### 3. Create environment configuration

Create `backend/.env` with the following settings, adjusting them to your AWS environment:

```dotenv
PORT=5000
AWS_REGION=ap-south-1
DYNAMODB_TABLE=roadsense-events
```

| Variable | Default | Purpose |
| --- | --- | --- |
| `PORT` | `5000` | HTTP server port |
| `AWS_REGION` | `ap-south-1` | DynamoDB region |
| `DYNAMODB_TABLE` | `roadsense-events` | DynamoDB table name |
| `AWS_ACCESS_KEY_ID` | AWS SDK credential chain | Optional explicit credential; avoid storing long-lived keys |
| `AWS_SECRET_ACCESS_KEY` | AWS SDK credential chain | Optional explicit credential; set together with access key ID if used |

The backend uses the default AWS SDK credential provider chain when the explicit key pair is not supplied. Prefer an IAM role or an AWS profile and avoid committing credentials. Add `.env` and `backend/.env` to `.gitignore` before creating any credential-bearing files.

### 4. Start the service

From `backend/`:

```bash
npm start
```

The service listens on `0.0.0.0` at port `5000` by default. For local development use `http://localhost:5000`. The startup message may still contain the legacy RoadSense name.

Check that the API can retrieve records:

```bash
curl http://localhost:5000/api/events
```

A successful response is a JSON array (empty if no events exist). A server process can start even if its DynamoDB credentials or table configuration are incorrect; the request above checks actual database access.

## API reference

Base URL for local development: `http://localhost:5000`

| Method | Endpoint | Purpose | Success |
| --- | --- | --- | --- |
| `GET` | `/api/events` | Retrieve events in descending sort-key order | `200 OK` |
| `POST` | `/api/events` | Ingest and store an event | `201 Created` |
| `POST` | `/api/simulate` | Create and store a randomly generated demonstration event | `201 Created` |

All routes return JSON on successful execution. The current service returns `500` with an error object if a DynamoDB operation fails. There is no implemented `/api/health` route, although a health URL is declared in the mobile configuration.

### GET `/api/events`

```bash
curl http://localhost:5000/api/events
```

Example response:

```json
[
  {
    "eventId": "ac8e84cb-92c5-4b10-a174-00406bb43c25",
    "timestamp": 1784633400,
    "severity": 3,
    "object_class": "pedestrian",
    "distance_cm": 27.8,
    "jerk": 15.2,
    "location": {
      "lat": 12.9352,
      "lon": 77.6245,
      "speed_kmph": 19.7
    }
  }
]
```

The service queries records with `pk = EVENT` and returns the items in reverse sort-key order. It currently returns a single DynamoDB query page; pagination is not implemented.

### POST `/api/events`

```bash
curl -X POST http://localhost:5000/api/events \
  -H 'Content-Type: application/json' \
  -d '{
    "severity": 3,
    "object_class": "pedestrian",
    "distance_cm": 27.8,
    "jerk": 15.2,
    "location": null
  }'
```

The server supplies a UUID and current Unix timestamp when not provided. Incoming timestamps are rounded down to whole seconds. The stored item is returned on success, excluding the internal partition key `pk`.

Clients should provide valid numeric severity, distance and jerk values and a valid location object or `null`. The API currently trusts caller-provided values rather than enforcing a full validation schema.

### POST `/api/simulate`

```bash
curl -X POST http://localhost:5000/api/simulate
```

The backend generates a random severity from 1–5, an object class, distance, jerk and an optional location around Bengaluru, then stores the result. This endpoint does not run sensor fusion or communicate with physical hardware. Its payload currently has the same shape as ingested events and uses an ordinary UUID, without a dedicated synthetic-event field. Use a separate development table to avoid mixing generated and genuine event records.

The mobile app's simulation control is a different, entirely local implementation and does not invoke this endpoint in the current build.

## Event data model

The mobile event interface is defined in [`src/types/index.ts`](src/types/index.ts). The legacy TypeScript name is `RoadSenseEvent`.

| Field | Type | Description |
| --- | --- | --- |
| `eventId` | string | Unique event identifier generated by the producer or service |
| `timestamp` | number | Unix epoch time in seconds |
| `severity` | number | Event severity; the demo generates levels 1–5 |
| `object_class` | string | Object category associated with the event |
| `distance_cm` | number | Measured or simulated distance in centimeters |
| `jerk` | number | Acceleration-magnitude jerk in m/s³ (or a sample value in demo mode) |
| `location` | object or null | Optional GNSS-related information |
| `location.lat` | number | Latitude in decimal degrees |
| `location.lon` | number | Longitude in decimal degrees |
| `location.speed_kmph` | number | Speed in kilometers per hour |
| `place` | optional string | Readable place name for mobile demonstration data; not returned by the current API |

The demo recognizes `pedestrian`, `two-wheeler`, `vehicle` and `none`; `none` is displayed as Unidentified. The research system may additionally use `unknown`. When no valid location is available, represent it as `null` rather than inventing coordinates.

## Connecting the mobile application

API endpoint definitions exist in [`src/config/api.ts`](src/config/api.ts). The file currently contains a fixed server URL. Replace it with an environment-appropriate address for any future API-connected build:

| Environment | Example base URL |
| --- | --- |
| Android emulator | `http://10.0.2.2:5000` |
| iOS simulator | `http://localhost:5000` |
| Physical device on the same network | `http://<development-machine-LAN-IP>:5000` |
| Deployed service | `https://<your-api-domain>` |

Changing the base URL alone **does not activate the live backend**. `HomeScreen.tsx` initializes state using `MOCK_EVENTS` and uses the local generator in `mockData.ts`. It has no event fetching or polling logic.

An API-connected implementation would need to fetch `/api/events`, handle loading/error/empty states, implement real refresh and optional polling, validate event data, and keep synthetic events separate. Live device status requires additional telemetry endpoints or a dedicated connection. The app also needs to tolerate nullable or missing numerical data before consuming arbitrary hardware records; several current UI components call `.toFixed()` directly on numeric fields.

Use HTTPS for deployed environments and restrict any temporary cleartext HTTP allowances to development builds. Do not place cloud credentials in mobile code.

## Testing and validation

### Mobile development checks

From the repository root:

```bash
npm run lint
npm test
npx tsc --noEmit
```

The repository includes a basic Jest rendering test in `__tests__/App.test.tsx`. The TypeScript command is an additional suggested check, not a package script. These checks are not evidence of end-to-end hardware operation.

### Manual verification checklist

- [ ] The splash screen transitions to Home.
- [ ] All five tabs can be opened.
- [ ] The event simulation control increases the event count.
- [ ] New events appear in the appropriate severity filter and event details.
- [ ] The Map shows located events when internet access is available.
- [ ] The event list retains records without a GPS fix.
- [ ] Relevant insights update when a sample event is added.
- [ ] Light and dark system appearance render correctly.
- [ ] Device controls remain clearly identified as demonstration controls.
- [ ] The independently configured backend returns an array on `GET /api/events`.
- [ ] Test event ingestion and backend simulation return `201` and are retrievable.

### Hardware research validation

The integrated fixed-gate hardware prototype was operated with live sensor inputs in a controlled laboratory setting. The project test record documents six end-to-end sensor-generated events, with severities ranging from 1/5 to 5/5. This is separate from the mobile and backend synthetic event generators.

The hardware work is reported at **Technology Readiness Level 4 (laboratory validation)** in the project documentation. These observations establish laboratory integration, not field performance, measured detection accuracy, guaranteed collision prevention or production safety certification. Comparative performance testing and further cart-specific safeguards remain part of the research roadmap.

## Troubleshooting

| Issue | Suggested action |
| --- | --- |
| Metro cannot start or resolve modules | Run `npm install` in the root, then try `npm start -- --reset-cache`. |
| Android device not detected | Check `adb devices`, USB debugging and the emulator/device connection. |
| Android Gradle build fails | Verify SDK/NDK/JDK setup against the native build files; use `cd android && ./gradlew clean` on macOS/Linux or `gradlew.bat clean` on Windows. |
| iOS build fails or Pods are missing | Run `bundle install` at the root and `bundle exec pod install` in `ios/`; open the workspace, not only the Xcode project. |
| Map is blank | Check internet connectivity and access to the Leaflet CDN and OpenStreetMap tile servers. |
| Device screen says demo mode | This is expected; the current mobile source does not connect to physical hardware. |
| Events disappear after restart | Local simulated events are held in memory only. |
| Backend reports AWS credential errors | Verify the credential provider, IAM permissions and AWS region. |
| DynamoDB table not found | Ensure `DYNAMODB_TABLE` and `AWS_REGION` match the created table. |
| API works but the mobile event list is unchanged | The current app uses bundled data, not API calls. Integration is required. |
| `/api/health` returns 404 | No health handler exists in the supplied backend; use `GET /api/events` to test database access. |

## Security and privacy

The included backend is a development service and should not be exposed to the public internet without additional protection. It currently uses unrestricted CORS, does not authenticate clients, does not fully validate incoming event data, and returns internal error details. For deployment, add authentication and authorization, request validation, rate limiting, HTTPS, restricted CORS, safe error handling and appropriate monitoring.

- Keep AWS credentials and local environment files outside version control; prefer short-lived credentials and least-privilege IAM roles.
- Replace development-only server addresses and review native cleartext network settings.
- Use independently configured and appropriately restricted map API keys if enabling a native maps provider.
- Use separate datasets for demonstration and genuine device events. Location, speed and event timestamps may reveal sensitive operational information.
- The current Leaflet map loads external resources; review third-party service usage and attribution requirements before production deployment.
- Configure appropriate event retention, access controls and data handling policies before storing genuine location records.
- Replace the Android debug signing configuration with appropriate release signing before distribution.

## Limitations and roadmap

The following items are not represented as completed features of the current repository:

- Live mobile event retrieval, real device telemetry, persistent mobile caching and device connectivity.
- Explicit synthetic-event provenance, robust event validation, paginated queries and collision-resistant event keys in the backend.
- Reliable authenticated event synchronization, retry handling and duplicate prevention.
- Extended adaptive detection, predictive urgency estimation and independently supervised protective movement for low-speed carts, subject to further implementation and validation.
- Comparative detection and false-activation testing, response latency measurement and validation in representative operating environments.
- Production release configuration, observability, privacy controls and deployment hardening.

The project should be evaluated in controlled conditions. Do not rely on the demo or laboratory hardware as the sole means of protecting pedestrians, controlling machinery or preventing collisions.

## Contributing

For software improvements, work in a separate branch, keep changes focused and document any changes to behavior or configuration. Run the available lint, type-check and test commands, and verify relevant screens on the target platform before submitting a change.

Please do not include credentials, private device data, unapproved research documentation or proprietary materials in contributions. Changes affecting physical actuation or safety decisions require separate hardware validation and review.

## License

The existing repository includes the [MIT License](LICENSE) for its distributed software, with copyright © 2026 Kriti Arora. Third-party dependencies and mapping resources are subject to their respective licenses and terms.

The repository license notice does not establish the legal status or scope of any separately documented invention or undistributed hardware design. Refer to the appropriate project and institutional authorization before distributing additional research materials.

---

<p align="center"><strong>KINFUSE — Intelligent Edge Safety</strong><br />Detect · Corroborate · Protect</p>
