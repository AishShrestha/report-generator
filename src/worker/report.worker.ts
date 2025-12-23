import { Worker } from 'bullmq';
import { runCpuTask } from './cpu-task';
import { generateFile } from 'src/utils/generate-file';

const worker = new Worker(
  'report-queue',
  async (job) => {
    console.log(`Processing job ${job.id} for user ${job.data.userId}`);
    // Delegate CPU-heavy work to thread
    const processedData = await runCpuTask(job.data);
    console.log('processedData:', processedData);
    // Generate report file (non-blocking)
    const filePath = await generateFile(
      processedData,
      job.data.type,
      job.data.userId,
    );

    console.log(`Report generated at ${filePath}`);
    return { filePath }; // Mark job complete
  },
  {
    connection: { host: 'localhost', port: 6379 },
  },
);

worker.on('completed', (job) => console.log(`Job ${job.id} completed`));
worker.on('failed', (job, err) => {
  const jobId = job?.id ?? 'unknown';
  console.error(`Job ${jobId} failed: ${err.message}`);
});
