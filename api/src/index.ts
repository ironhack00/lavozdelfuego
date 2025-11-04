import { createApp } from './app';

const PORT = process.env.PORT ? Number(process.env.PORT) : 4000;

const app = createApp();

app.listen(PORT, () => {
  // Server startup log (English for maintainers)
  console.log(`API server listening on http://localhost:${PORT}`);
});
