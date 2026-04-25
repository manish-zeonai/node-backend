const express = require('express');
const client = require('prom-client');
const apiRoutes = require('./routes');

const app = express();

client.collectDefaultMetrics({ register: client.register });

app.use(express.json());

app.get('/', (req, res) => {
  res.send('testing !!!');
});

app.get('/task', (req, res) => {
  res.json({ task: 'This is your task data' });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', client.register.contentType);
  const metrics = await client.register.metrics();
  res.send(metrics);
});

app.use('/api', apiRoutes);

module.exports = app;
