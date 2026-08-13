// PM2 process manager config
// Run: pm2 start ecosystem.config.cjs

module.exports = {
  apps: [
    {
      name: 'managemax',
      script: './dist/server.cjs',
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: '512M',
      env_production: {
        NODE_ENV: 'production',
        PORT: 3000,
      },
    },
  ],
};
