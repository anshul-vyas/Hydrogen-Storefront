// api/index.js
export const config = {runtime: 'edge'};

// Import the Hydrogen worker bundle produced by `npm run build`
import worker from '../dist/worker/index.js';

export default async (request) => {
  // Hydrogen's worker export has a .fetch(Request) method that returns a Response
  return worker.fetch(request);
};
