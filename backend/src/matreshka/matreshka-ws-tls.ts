import { Logger } from '@nestjs/common';
import { existsSync, readFileSync } from 'node:fs';
import type { SecureContextOptions } from 'node:tls';

const logger = new Logger('MatreshkaWsTls');

let tlsEnabled: boolean | undefined;
let tlsOptions: SecureContextOptions | null | undefined;

function readOptionalFile(path: string | undefined): Buffer | undefined {
  if (!path) {
    return undefined;
  }

  if (!existsSync(path)) {
    return undefined;
  }

  return readFileSync(path);
}

export function resolveMatreshkaWsTlsOptions(): SecureContextOptions | null {
  if (tlsOptions !== undefined) {
    return tlsOptions;
  }

  const certPath = process.env.MATRESHKA_WS_SSL_CERT?.trim();
  const keyPath = process.env.MATRESHKA_WS_SSL_KEY?.trim();
  const caPath = process.env.MATRESHKA_WS_SSL_CA?.trim();

  if (!certPath && !keyPath && !caPath) {
    tlsOptions = null;
    tlsEnabled = false;
    return null;
  }

  if (!certPath || !keyPath) {
    logger.warn(
      'MATRESHKA_WS_SSL_CERT and MATRESHKA_WS_SSL_KEY must both be set for WSS; falling back to WS',
    );
    tlsOptions = null;
    tlsEnabled = false;
    return null;
  }

  if (!existsSync(certPath) || !existsSync(keyPath)) {
    logger.warn(
      `TLS certificate files not found (cert: ${certPath}, key: ${keyPath}); falling back to WS`,
    );
    tlsOptions = null;
    tlsEnabled = false;
    return null;
  }

  const options: SecureContextOptions = {
    cert: readFileSync(certPath),
    key: readFileSync(keyPath),
  };

  const ca = readOptionalFile(caPath);
  if (caPath && !ca) {
    logger.warn(`TLS CA file not found (${caPath}); continuing without CA`);
  } else if (ca) {
    options.ca = ca;
  }

  tlsOptions = options;
  tlsEnabled = true;
  return options;
}

export function isMatreshkaWsTlsEnabled(): boolean {
  if (tlsEnabled !== undefined) {
    return tlsEnabled;
  }

  resolveMatreshkaWsTlsOptions();
  return tlsEnabled ?? false;
}
