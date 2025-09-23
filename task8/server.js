import express from "express";
import { isCompatible, runCompatibleCheck } from "./versionCheck.js";
import version from "./version.json" with { type: "json" };

const app = express();
const port = 3000;

try {
  runCompatibleCheck();
} catch (error) {
  console.log(`please check the error ${error}`);
}

app.get("/", (req, res) => {
  res.send("Api is running");
});
app.get("/health", (req, res) => {
  const versionInformation = version;
  res.json({
    status: "ok",
    version: version.appVersion,
    dbSchema: version.dbSchemaVersion,
  });
});

app.listen(port, () => {
  console.log(`server is running on port ${port}`);
});
