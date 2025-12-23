module.exports = {
  apps: [
    {
      name: 'api',
      script: './dist/main.js',  // After building: npm run build
      instances: 'max',  // Cluster mode: Use all CPU cores
      exec_mode: 'cluster',
      env: { NODE_ENV: 'production' },
    },
  ],
};