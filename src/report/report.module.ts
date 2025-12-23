import { Module } from '@nestjs/common';
import { ReportController } from './report.controller';
import { ReportService } from './report.service';
import { BullModule } from '@nestjs/bullmq';

@Module({
  imports: [
    BullModule.registerQueue({
      name: 'report-queue',
    }),
  ],
  controllers: [ReportController],
  providers: [ReportService],
})
export class ReportModule {}
