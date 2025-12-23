import { Injectable } from '@nestjs/common';
import { CreateReportDto } from './dto/create-report.dto';
import { InjectQueue } from '@nestjs/bullmq';
import { Queue } from 'bullmq';

@Injectable()
export class ReportService {
  constructor(@InjectQueue('report-queue') private reportQueue: Queue) {}

  async addReportJob(createReportDto: CreateReportDto) {
    return await this.reportQueue.add('generate-report', createReportDto, {
      attempts: 3,
      backoff: {
        type: 'exponential',
        delay: 1000,
      },
    });
  }
}
