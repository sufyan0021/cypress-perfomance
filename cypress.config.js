const fs = require('fs');
const path = require('path');
const { defineConfig } = require('cypress');

const outDir = path.join(__dirname, 'cypress', 'results');
const metricsFile = path.join(outDir, 'run-metrics.jsonl');

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on) {
      fs.mkdirSync(outDir, { recursive: true });

      on('task', {
        log(message) {
          console.log(message);
          return null;
        },
      });

      on('after:spec', (spec, results) => {
        const entry = {
          type: 'spec',
          timestamp: new Date().toISOString(),
          spec: spec.relative,
          durationMs: results.stats?.duration ?? 0,
          tests: results.stats?.tests ?? 0,
          failures: results.stats?.failures ?? 0,
          commit: process.env.GITHUB_SHA || 'local',
          branch: process.env.GITHUB_REF_NAME || 'local',
        };
        fs.appendFileSync(metricsFile, JSON.stringify(entry) + '\n');
      });

      on('after:run', (results) => {
        const summary = {
          type: 'run',
          timestamp: new Date().toISOString(),
          totalDurationMs: results.totalDuration ?? 0,
          browserName: results.browserName,
          browserVersion: results.browserVersion,
          commit: process.env.GITHUB_SHA || 'local',
          branch: process.env.GITHUB_REF_NAME || 'local',
        };
        fs.appendFileSync(metricsFile, JSON.stringify(summary) + '\n');
      });
    },
  },
});