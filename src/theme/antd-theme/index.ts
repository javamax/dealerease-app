import type { ConfigProviderProps } from 'antd';

type ThemeConfig = ConfigProviderProps['theme'];

export const themeAntd: ThemeConfig = {
  token: {
    fontFamily: 'Open Sans, sans-serif',
  },
};
