import { ColorRole } from '@matreshka/client-bff-protocol/enums/color-role';
import { Page, column, text } from '@matreshka/bff/components';
import StatusCode from '@matreshka/bff/core/types/status-code';
import {
  bgPrimaryColorToken,
  textPrimaryColorToken,
} from '../../../../../packages/theme/colors';

export class NotFoundPage extends Page {
  protected title(): string {
    return 'Not found';
  }

  statusCode(): StatusCode {
    return StatusCode.NOT_FOUND;
  }

  protected content() {
    return [
      column(
        {
          padding: 24,
          gap: 12,
          colors: {
            [ColorRole.Background]: bgPrimaryColorToken,
            [ColorRole.Text]: textPrimaryColorToken,
          },
        },
        [text('Page not found')],
      ),
    ];
  }
}
