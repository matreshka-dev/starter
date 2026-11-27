import type { ClientSettings } from '@matreshka/bff/core/types/client-settings';
import { appClientSettings } from '../apps/app/app/config/client-settings';

/** Настройки BFF handshake по `applicationId` из client handshake. */
export function resolveClientSettings(_applicationId: string): ClientSettings {
  return appClientSettings;
}
