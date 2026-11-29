import 'dotenv/config';
import { app } from './app.js';

const port = Number(process.env.PORT) || 3000;

// M2 will load the four stacks from SQLite here, before listening.
app.listen(port, () => {
  console.log(`CBIS API on http://localhost:${port}`);
});
