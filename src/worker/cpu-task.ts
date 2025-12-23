import { parentPort, workerData } from 'worker_threads';
import * as fs from 'fs/promises';
import { Worker } from 'worker_threads';
import * as path from 'path';

// Simulate CPU-heavy task: Aggregate data from fakeData.json
async function cpuHeavyTask(data: { userId: number; type: string }) {
  const rawData = await fs.readFile(
    path.resolve(__dirname, '../../src/data/fakeData.json'),
    'utf-8',
  );
  const jsonData = JSON.parse(rawData);
  console.log(jsonData.length);

  // Heavy computation: Filter, aggregate (e.g., sum sales for user)
  let total = 0;
  for (let i = 0; i < jsonData.length; i++) {
    if (jsonData[i].id === data.userId) {
      total += jsonData[i].sale;
      // Simulate more intensity: Nested loops or math
      for (let j = 0; j < 10000; j++) {
        Math.sqrt(j * i); // Fake CPU burn
      }
    }
  }
  return {
    userId: data.userId,
    type: data.type,
    totalSales: total,
    items: jsonData.length,
  };
}

(async () => {
  const result = await cpuHeavyTask(workerData);
  parentPort?.postMessage(result);
})();

export function runCpuTask(data: {
  userId: number;
  type: string;
}): Promise<any> {
  return new Promise((resolve, reject) => {
    const worker = new Worker(__filename, { workerData: data });
    worker.on('message', resolve);
    worker.on('error', reject);
    worker.on('exit', (code) => {
      if (code !== 0)
        reject(new Error(`Worker stopped with exit code ${code}`));
    });
  });
}
