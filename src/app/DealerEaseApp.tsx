import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ConfigProvider } from 'antd';
import { RootLayout } from '@/layouts/RootLayout';
import { DealerEaseRoutes } from '@/routes';
import { themeAntd } from '@/theme/antd-theme';
import { ThemeProvider } from '@/components/theme-provider';

export const DealerEaseApp = () => {
  return (
    <ConfigProvider theme={themeAntd}>
      <ThemeProvider defaultTheme='dark' storageKey='vite-ui-theme'>
        <RootLayout children={<DealerEaseRoutes />} />
      </ThemeProvider>
      <ReactQueryDevtools initialIsOpen={false} />
    </ConfigProvider>
  );
};

export default DealerEaseApp;
