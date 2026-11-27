import type { ColorToken } from '@matreshka/client-bff-protocol/types/color-token';

/** Всегда тёмная тема (как dark в брендбуке). */
export const bgPrimaryColorToken: ColorToken = {
  default: '#151515',
};

export const bgSecondaryColorToken: ColorToken = {
  default: '#1F1F1F',
};

export const textPrimaryColorToken: ColorToken = {
  default: '#ECEEF4',
};

export const textSecondaryColorToken: ColorToken = {
  default: '#9A9CA6',
};

/** Контрастный текст на градиенте / ярком акценте. */
export const textOnAccentColorToken: ColorToken = {
  default: '#FFFFFF',
};

export const accentPinkColorToken: ColorToken = {
  default: '#F56B8E',
  hover: '#F88BA5',
  focus: '#F88BA5',
  active: '#E24F75',
};

export const accentOrangeColorToken: ColorToken = {
  default: '#F5B76B',
  hover: '#F7C68A',
  focus: '#F7C68A',
  active: '#E5A355',
};

export const accentMintColorToken: ColorToken = {
  default: '#2CE891',
  hover: '#4AEDA5',
  focus: '#4AEDA5',
  active: '#1DD07C',
};

export const accentCyanColorToken: ColorToken = {
  default: '#2CE2E2',
  hover: '#4AEAEA',
  focus: '#4AEAEA',
  active: '#1DC8C8',
};

/**
 * Вертикальный двухцветный градиент кнопки (как правая половина логотипа /
 * брендбук Gradients): #F5B96A → #F56A8E.
 */
export const bgBrandGradientColorToken: ColorToken = {
  default: 'linear-gradient(180deg, #F5B96A 0%, #F56A8E 100%)',
  hover: 'linear-gradient(180deg, #F7C68A 0%, #F88BA5 100%)',
  focus: 'linear-gradient(180deg, #F7C68A 0%, #F88BA5 100%)',
  active: 'linear-gradient(180deg, #E5A355 0%, #E24F75 100%)',
};

export const linkColorToken: ColorToken = {
  default: '#2CE2E2',
  hover: '#4AEAEA',
  focus: '#4AEAEA',
  active: '#1DC8C8',
};

export const colorTokenRegistry: ColorToken[] = [
  bgPrimaryColorToken,
  bgSecondaryColorToken,
  bgBrandGradientColorToken,
  textPrimaryColorToken,
  textSecondaryColorToken,
  textOnAccentColorToken,
  accentPinkColorToken,
  accentOrangeColorToken,
  accentMintColorToken,
  accentCyanColorToken,
  linkColorToken,
];
