import { Injectable } from '@nestjs/common';
import { PrismaService } from './db/db.service';

export interface RegionSummary {
  region: string;
  total_subscribers: number;
}

export interface ReportData {
  rows: RegionSummary[];
  uzbekistan_total: number;
}

@Injectable()
export class AppService {
  constructor(private prisma: PrismaService) {}

  async getBudgetByRegion(): Promise<ReportData> {
    const rows = await this.prisma.$queryRaw<RegionSummary[]>`
      SELECT
        UPPER(region) AS region,
        SUM(subscribers) AS total_subscribers
      FROM users_budget
      GROUP BY UPPER(region)
      ORDER BY UPPER(region) ASC
    `;

    const totalResult = await this.prisma.$queryRaw<
      { uzbekistan_total: number }[]
    >`
      SELECT SUM(subscribers) AS uzbekistan_total
      FROM users_budget
    `;

    return {
      rows,
      uzbekistan_total: totalResult[0]?.uzbekistan_total ?? 0,
    };
  }
}
