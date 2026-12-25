import type { HomeRepository, HomeSummary } from '@/domain/home/home';

import type { ApiClient, Schemas } from '../api/client';
import { toBudget } from '../wallet/http-wallet-repository';

/** `budget.week` dinormalkan lewat `toBudget` yang sama dengan Dompet (K103). */
export const toHome = (dto: Schemas['HomeSummary']): HomeSummary => ({
  ...dto,
  budget: dto.budget ? toBudget(dto.budget) : null,
});

export class HttpHomeRepository implements HomeRepository {
  constructor(private readonly api: ApiClient) {}

  async getToday(): Promise<HomeSummary> {
    return toHome(await this.api.request<Schemas['HomeSummary']>('GET', '/v1/home/today'));
  }
}
