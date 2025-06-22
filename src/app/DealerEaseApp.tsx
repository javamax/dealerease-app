import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { ConfigProvider } from 'antd';
import { RootLayout } from '@/layouts/RootLayout';
import { DealerEaseRoutes } from '@/routes';
import { themeAntd } from '@/theme/antd-theme';

export const DealerEaseApp = () => {
  return (
    <ConfigProvider theme={themeAntd}>
      <RootLayout children={<DealerEaseRoutes />} />
      <ReactQueryDevtools initialIsOpen={false} />
    </ConfigProvider>
  );
};

export default DealerEaseApp;
