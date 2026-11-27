import type { ClientSettings } from '@matreshka/bff/core/types/client-settings';
import { ColorRole } from '@matreshka/client-bff-protocol/enums/color-role';
import {
  bgPrimaryColorToken,
  colorTokenRegistry,
  textPrimaryColorToken,
} from '../../../../packages/theme/colors';
import { appFonts as fonts } from '../../../../packages/theme/fonts';

function frontendPublicUrl(): string {
  return (process.env.FRONTEND_PUBLIC_URL ?? 'http://localhost:4200').replace(
    /\/$/,
    '',
  );
}

export const appClientSettings = {
  appName: 'Matreshka Starter',
  appShortName: 'Matreshka',
  faviconUrl: {
    png: `${frontendPublicUrl()}/brand/matreshka-icon.svg`,
    svg: `${frontendPublicUrl()}/brand/matreshka-icon.svg`,
  },
  pwaIconUrl: {
    png: `${frontendPublicUrl()}/brand/matreshka-icon.svg`,
    svg: `${frontendPublicUrl()}/brand/matreshka-icon.svg`,
  },
  fonts,
  colors: {
    registry: colorTokenRegistry,
    default: {
      [ColorRole.Background]: bgPrimaryColorToken,
      [ColorRole.Text]: textPrimaryColorToken,
    },
  },
} satisfies ClientSettings;
