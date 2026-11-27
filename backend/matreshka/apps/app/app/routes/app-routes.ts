import type { Matreshka } from '@matreshka/bff/core';
import {
  applicationIds,
  pageForApplicationIds,
} from '../../../../host/application-page';
import { HomePage } from '../../features/home/entries/pages/home/page';

export function registerAppRoutes(matreshka: Matreshka): void {
  matreshka.router.addPage(
    '/',
    pageForApplicationIds(applicationIds, () => new HomePage()),
  );
}
