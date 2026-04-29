import { Controller, Get } from '@nestjs/common';
import { AppService, ReportData } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  
  @Get('api/report')
  async getBudgetByRegion(): Promise<ReportData> {
    return this.appService.getBudgetByRegion();
  }
}
