import type { Matreshka } from '@matreshka/bff/core';
import { NotFoundPage } from '../apps/app/app/routing/not-found/page';
import { applicationIds } from './application-page';

export function registerFallbackRoute(matreshka: Matreshka): void {
  matreshka.router.addPage('**', async (client) => {
    const applicationId = client.applicationId$.getValue();

    if (applicationId && applicationIds().includes(applicationId)) {
      return new NotFoundPage();
    }

    return undefined;
  });
}
