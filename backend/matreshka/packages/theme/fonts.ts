import type { AppFontsConfig } from '@matreshka/client-bff-protocol/types/fonts';

/**
 * Фирменные шрифты Matreshka (брендбук):
 * - Montserrat — заголовки и небольшие блоки
 * - Inter — большие блоки текста
 * Минимальный кегль на странице — 16px.
 */
export const appFonts = {
  faces: {
    montserratRegular: {
      family: 'Montserrat',
      asset: {
        kind: 'stylesheet',
        url: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@400&display=swap',
      },
    },
    montserratMedium: {
      family: 'Montserrat',
      asset: {
        kind: 'stylesheet',
        url: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@500&display=swap',
      },
    },
    montserratSemiBold: {
      family: 'Montserrat',
      asset: {
        kind: 'stylesheet',
        url: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@600&display=swap',
      },
    },
    montserratBold: {
      family: 'Montserrat',
      asset: {
        kind: 'stylesheet',
        url: 'https://fonts.googleapis.com/css2?family=Montserrat:wght@700&display=swap',
      },
    },
    interRegular: {
      family: 'Inter',
      asset: {
        kind: 'stylesheet',
        url: 'https://fonts.googleapis.com/css2?family=Inter:wght@400&display=swap',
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
      title1Bold: {
        entries: ['montserratBold'],
        fontWeight: 700,
        fontSize: 36,
        lineHeight: 44,
      },
      title2Bold: {
        entries: ['montserratBold'],
        fontWeight: 700,
        fontSize: 28,
        lineHeight: 36,
      },
      title3SemiBold: {
        entries: ['montserratSemiBold'],
        fontWeight: 600,
        fontSize: 22,
        lineHeight: 30,
      },
      headlineMedium: {
        entries: ['montserratMedium'],
        fontWeight: 500,
        fontSize: 18,
        lineHeight: 26,
      },
      buttonMedium: {
        entries: ['montserratMedium'],
        fontWeight: 500,
        fontSize: 16,
        lineHeight: 24,
      },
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
      captionRegular: {
        entries: ['interRegular'],
        fontWeight: 400,
        fontSize: 16,
        lineHeight: 24,
      },
      captionMedium: {
        entries: ['interMedium'],
        fontWeight: 500,
        fontSize: 16,
        lineHeight: 24,
      },
    },
    default: 'bodyRegular',
  },
} as const satisfies AppFontsConfig;
