import type { ClientSettings } from '@matreshka/bff/core/types/client-settings';
import { ColorRole } from '@matreshka/client-bff-protocol/enums/color-role';
import {
  bgPrimaryColorToken,
  colorTokenRegistry,
  textPrimaryColorToken,
} from '../../../../packages/theme/colors';
import { appFonts as fonts } from '../../../../packages/theme/fonts';

export const appClientSettings = {
  appName: 'Matreshka Starter',
  fonts,
  colors: {
    registry: colorTokenRegistry,
    default: {
      [ColorRole.Background]: bgPrimaryColorToken,
      [ColorRole.Text]: textPrimaryColorToken,
    },
  },
} satisfies ClientSettings;
