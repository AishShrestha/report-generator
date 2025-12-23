import * as fs from 'fs/promises';
import * as path from 'path';
import { createObjectCsvWriter } from 'csv-writer';

export async function generateFile(
  data: any,
  type: string,
  userId: number,
): Promise<string> {
  const filePath = path.join(
    __dirname,
    '../../../reports',
    `report-${type}-${userId}-${Date.now()}.csv`,
  );

  // Ensure the directory exists
  await fs.mkdir(path.dirname(filePath), { recursive: true });

  const csvWriter = createObjectCsvWriter({
    path: filePath,
    header: Object.keys(data).map((key) => ({ id: key, title: key })),
  });

  await csvWriter.writeRecords([data]); // Write single row for simplicity
  return filePath;
}
