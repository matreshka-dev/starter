import type { ColorToken } from '@matreshka/client-bff-protocol/types/color-token';

export const bgPrimaryColorToken: ColorToken = {
  light: {
    default: '#FFFFFF',
  },
  dark: {
    default: '#121212',
  },
};

export const textPrimaryColorToken: ColorToken = {
  light: {
    default: '#111111',
  },
  dark: {
    default: '#F4F5F6',
  },
};

export const colorTokenRegistry: ColorToken[] = [
  bgPrimaryColorToken,
  textPrimaryColorToken,
];
