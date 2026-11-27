import { ColorRole } from '@matreshka/client-bff-protocol/enums/color-role';
import { TextAlign } from '@matreshka/client-bff-protocol/enums/text-align';
import {
  Page,
  RatioMode,
  SafeAreaSide,
  StackCrossAxisAlign,
  StackMainAxisAlign,
  button,
  column,
  icon,
  image,
  row,
  text,
} from '@matreshka/bff/components';
import {
  bgBrandGradientColorToken,
  bgPrimaryColorToken,
  linkColorToken,
  textOnAccentColorToken,
  textPrimaryColorToken,
} from '../../../../../../../packages/theme/colors';
import { appFonts } from '../../../../../../../packages/theme/fonts';
import {
  chatIconSvg,
  githubIconSvg,
  globeIconSvg,
  npmIconSvg,
  telegramIconSvg,
} from '../../../../../../../packages/theme/icons/social';

const DOCS_URL = 'https://github.com/matreshka-dev/matreshka/tree/main/docs';

/** Максимальный размер логотипа на десктопе (логические px). */
const LOGO_SIZE = 96;
const SOCIAL_ICON_SIZE = 24;

const socialLinks = [
  { href: 'https://matreshka.dev/', svg: globeIconSvg },
  { href: 'https://github.com/matreshka-dev/matreshka', svg: githubIconSvg },
  { href: 'https://www.npmjs.com/org/matreshka', svg: npmIconSvg },
  { href: 'https://t.me/matreshkadev', svg: telegramIconSvg },
  { href: 'https://t.me/DmitriyTretyakov', svg: chatIconSvg },
] as const;

function socialIconButton(href: string, svg: string) {
  return button(
    {
      link: { value: href },
      padding: 10,
      radius: 100,
      colors: {
        [ColorRole.Icon]: linkColorToken,
        [ColorRole.Text]: linkColorToken,
      },
    },
    [icon({ size: SOCIAL_ICON_SIZE }, svg)],
  );
}

function frontendPublicUrl(): string {
  return (process.env.FRONTEND_PUBLIC_URL ?? 'http://localhost:4200').replace(
    /\/$/,
    '',
  );
}

function matreshkaIconUrl(): string {
  return `${frontendPublicUrl()}/brand/matreshka-icon.svg`;
}

export class HomePage extends Page {
  protected title(): string {
    return 'Привет, matreshka!';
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
          padding: { horizontal: 24, vertical: 32 },
          gap: 32,
          safeArea: [
            SafeAreaSide.Top,
            SafeAreaSide.Bottom,
            SafeAreaSide.Start,
            SafeAreaSide.End,
          ],
          align: {
            main: StackMainAxisAlign.Center,
            cross: StackCrossAxisAlign.SpaceBetween,
          },
          colors: {
            [ColorRole.Background]: bgPrimaryColorToken,
            [ColorRole.Text]: textPrimaryColorToken,
          },
        },
        [
          column(
            {
              flexItem: { grow: 1 },
              gap: 28,
              align: {
                main: StackMainAxisAlign.Center,
                cross: StackCrossAxisAlign.Center,
              },
            },
            [
              column(
                {
                  flexItem: {
                    basis: LOGO_SIZE,
                    grow: 0,
                    shrink: 0,
                  },
                  align: {
                    main: StackMainAxisAlign.Center,
                    cross: StackCrossAxisAlign.Center,
                  },
                },
                [
                  image(
                    {
                      flexItem: {
                        basis: LOGO_SIZE,
                        grow: 0,
                        shrink: 0,
                      },
                      ratio: { value: 79 / 82, mode: RatioMode.Fit },
                    },
                    matreshkaIconUrl(),
                  ),
                ],
              ),
              text(
                {
                  font: appFonts.stacks.list.title1Bold,
                  textAlign: TextAlign.Center,
                  colors: {
                    [ColorRole.Text]: textPrimaryColorToken,
                  },
                },
                'Привет, matreshka!',
              ),
              button(
                {
                  link: { value: DOCS_URL },
                  padding: { horizontal: 28, vertical: 16 },
                  radius: 14,
                  gap: 8,
                  font: appFonts.stacks.list.buttonMedium,
                  colors: {
                    [ColorRole.Background]: bgBrandGradientColorToken,
                    [ColorRole.Text]: textOnAccentColorToken,
                  },
                },
                [text('Открыть документацию')],
              ),
            ],
          ),
          row(
            {
              gap: 8,
              align: {
                main: StackMainAxisAlign.Center,
                cross: StackCrossAxisAlign.Center,
              },
              colors: {
                [ColorRole.Icon]: linkColorToken,
              },
            },
            socialLinks.map(({ href, svg }) => socialIconButton(href, svg)),
          ),
        ],
      ),
    ];
  }
}
