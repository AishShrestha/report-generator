module.exports = {
  apps: [
    {
      name: 'report-worker',
      script: './dist/src/worker/report.worker.js', 
      instances: 2,
      exec_mode: 'fork',
    },
  ],
};