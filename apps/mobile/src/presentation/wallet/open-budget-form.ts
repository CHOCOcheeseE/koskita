import { router } from 'expo-router';

import { budgetFormRoute } from './budget-save';

/** Buka D3 untuk bulan yang tampil di layar asal (K90). Satu-satunya tempat membuka `/anggaran`. */
export function openBudgetForm(month: string) {
  router.push(budgetFormRoute(month));
}
