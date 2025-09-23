import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

// Setup __dirname for ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load version.json
const versionPath = path.join(__dirname, "version.json");
const version = JSON.parse(fs.readFileSync(versionPath, "utf-8"));

// Function to compare major versions
export function isCompatible(current, target) {
  const [cMaj] = current.split(".");
  const [tMaj] = target.split(".");
  return cMaj === tMaj;
}

// Run full compatibility check
export function runCompatibleCheck() {
  console.log("Checking version compatibility...");

  const EXPECTED = {
    appVersion: "2.3.0",
    dbSchemaVersion: 5,
  };

  const currentVersion = version.appVersion;

  if (!isCompatible(currentVersion, EXPECTED.appVersion)) {
    throw new Error(
      `Incompatible upgrade: ${currentVersion} → ${EXPECTED.appVersion}`
    );
  }

  if (version.dbSchemaVersion !== EXPECTED.dbSchemaVersion) {
    throw new Error(
      `Database schema mismatch: found ${version.dbSchemaVersion}, expected ${EXPECTED.dbSchemaVersion}`
    );
  }

  console.log("Compatibility checks passed.");
}
