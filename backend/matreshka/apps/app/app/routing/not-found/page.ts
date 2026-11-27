import { ColorRole } from '@matreshka/client-bff-protocol/enums/color-role';
import { TextAlign } from '@matreshka/client-bff-protocol/enums/text-align';
import {
  Page,
  SafeAreaSide,
  StackMainAxisAlign,
  column,
  text,
} from '@matreshka/bff/components';
import StatusCode from '@matreshka/bff/core/types/status-code';
import {
  bgPrimaryColorToken,
  textPrimaryColorToken,
  textSecondaryColorToken,
} from '../../../../../packages/theme/colors';
import { appFonts } from '../../../../../packages/theme/fonts';

export class NotFoundPage extends Page {
  protected title(): string {
    return 'Not found';
  }

  statusCode(): StatusCode {
    return StatusCode.NOT_FOUND;
  }

  colors() {
    return {
      [ColorRole.Background]: bgPrimaryColorToken,
      [ColorRole.Text]: textPrimaryColorToken,
    };
  }

  protected content() {
    return [
      column(
        {
          flexItem: { grow: 1 },
          padding: 24,
          gap: 12,
          safeArea: [
            SafeAreaSide.Top,
            SafeAreaSide.Bottom,
            SafeAreaSide.Start,
            SafeAreaSide.End,
          ],
          align: {
            main: StackMainAxisAlign.Center,
          },
          colors: {
            [ColorRole.Background]: bgPrimaryColorToken,
            [ColorRole.Text]: textPrimaryColorToken,
          },
        },
        [
          text(
            {
              font: appFonts.stacks.list.title2Bold,
              textAlign: TextAlign.Center,
            },
            'Page not found',
          ),
          text(
            {
              font: appFonts.stacks.list.captionRegular,
              textAlign: TextAlign.Center,
              colors: {
                [ColorRole.Text]: textSecondaryColorToken,
              },
            },
            'Проверьте адрес или вернитесь на главную',
          ),
        ],
      ),
    ];
  }
}
