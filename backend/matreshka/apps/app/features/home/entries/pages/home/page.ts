import { ColorRole } from '@matreshka/client-bff-protocol/enums/color-role';
import { Page, column, text } from '@matreshka/bff/components';
import {
  bgPrimaryColorToken,
  textPrimaryColorToken,
} from '../../../../../../../packages/theme/colors';

export class HomePage extends Page {
  protected title(): string {
    return 'Hello';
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
        [text('Hello Matreshka')],
      ),
    ];
  }
}
