const path = require("path");
const dotenv = require("dotenv");

dotenv.config({ path: path.join(__dirname, "../backend/.env") });
dotenv.config({ path: path.join(__dirname, "../.env.local"), override: true });

async function main() {
  const base = process.env.API_BASE || "http://localhost:3000";
  const email = `neon-test-${Date.now()}@example.com`;
  const password = "testpass123";

  const registerResponse = await fetch(`${base}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const registerData = await registerResponse.json();
  if (!registerResponse.ok) {
    throw new Error(`register failed: ${registerData.error || registerResponse.status}`);
  }
  console.log("REGISTER_OK", registerData.user.email);

  const loginResponse = await fetch(`${base}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  });
  const loginData = await loginResponse.json();
  if (!loginResponse.ok) {
    throw new Error(`login failed: ${loginData.error || loginResponse.status}`);
  }
  console.log("LOGIN_OK", Boolean(loginData.token));

  const meResponse = await fetch(`${base}/api/auth/me`, {
    headers: { Authorization: `Bearer ${loginData.token}` },
  });
  const meData = await meResponse.json();
  if (!meResponse.ok) {
    throw new Error(`me failed: ${meData.error || meResponse.status}`);
  }
  console.log("ME_OK", meData.user.email);
}

main().catch((error) => {
  console.error("FAIL", error.message);
  process.exit(1);
});
