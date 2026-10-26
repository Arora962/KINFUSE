// ─── BASE_URL ──────────────────────────────────────────────────────────
// Android emulator → 10.0.2.2 (maps to host machine's localhost)
// iOS simulator   → localhost
// Real device     → your machine's LAN IP or EC2 public IP
// EC2 production  → http://<your-ec2-public-ip>:5000
const BASE_URL = 'http://13.203.205.175:5000';

export const ENDPOINTS = {
  events: `${BASE_URL}/api/events`,
  simulate: `${BASE_URL}/api/simulate`,
  health: `${BASE_URL}/api/health`,
};

export default BASE_URL;
