import type { Client } from '@matreshka/bff/core';
import type { Pageable } from '@matreshka/bff/core/types/pageable';

function parseApplicationIds(
  value: string | undefined,
  fallback: readonly string[],
): readonly string[] {
  const raw = value?.trim();

  if (!raw) {
    return fallback;
  }

  const ids = raw
    .split(',')
    .map((id) => id.trim())
    .filter(Boolean);

  return ids.length > 0 ? ids : fallback;
}

export function applicationIds(): readonly string[] {
  return parseApplicationIds(process.env.APPLICATION_IDS, ['localhost:4200']);
}

export type PageHandler = (
  client: Client,
  params: Record<string, string>,
) => Promise<Pageable | undefined>;

export function pageForApplicationIds(
  allowedApplicationIds: () => readonly string[],
  factory: () => Pageable | Promise<Pageable>,
): PageHandler {
  return async (client) => {
    const applicationId = client.applicationId$.getValue();
    if (!applicationId || !allowedApplicationIds().includes(applicationId)) {
      return undefined;
    }
    return factory();
  };
}
