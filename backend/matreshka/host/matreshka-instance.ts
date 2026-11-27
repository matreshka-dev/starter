import { bootServerComponents } from '@matreshka/bff/components';
import { bootCore, Matreshka } from '@matreshka/bff/core';
import { registerAppRoutes } from '../apps/app/app/routes/app-routes';
import { registerFallbackRoute } from './fallback-route';

export const matreshkaInstance = new Matreshka();

registerAppRoutes(matreshkaInstance);
registerFallbackRoute(matreshkaInstance);
bootCore(matreshkaInstance);
bootServerComponents(matreshkaInstance);
