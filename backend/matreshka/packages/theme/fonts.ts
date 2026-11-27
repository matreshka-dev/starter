import type { AppFontsConfig } from '@matreshka/client-bff-protocol/types/fonts';

export const appFonts = {
  faces: {
    interRegular: {
      family: 'Inter',
      asset: {
        kind: 'stylesheet',
        url: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;700&display=swap',
      },
    },
    interMedium: {
      family: 'Inter',
      asset: {
        kind: 'stylesheet',
        url: 'https://fonts.googleapis.com/css2?family=Inter:wght@500&display=swap',
      },
    },
    interBold: {
      family: 'Inter',
      asset: {
        kind: 'stylesheet',
        url: 'https://fonts.googleapis.com/css2?family=Inter:wght@700&display=swap',
      },
    },
  },
  stacks: {
    list: {
      bodyRegular: {
        entries: ['interRegular'],
        fontWeight: 400,
        fontSize: 16,
        lineHeight: 24,
      },
      bodyMedium: {
        entries: ['interMedium'],
        fontWeight: 500,
        fontSize: 16,
        lineHeight: 24,
      },
      titleBold: {
        entries: ['interBold'],
        fontWeight: 700,
        fontSize: 22,
        lineHeight: 32,
      },
    },
    default: 'bodyRegular',
  },
} as const satisfies AppFontsConfig;
