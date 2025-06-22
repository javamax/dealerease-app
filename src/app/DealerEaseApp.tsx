import { ConfigProvider } from 'antd';
import { themeAntd } from '@/theme/antd-theme';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { RootLayout } from '@/layouts/RootLayout';
import { DealerEaseRoutes } from '@/routes';

export const DealerEaseApp = () => {
  return (
    <ConfigProvider theme={themeAntd}>
      <RootLayout children={<DealerEaseRoutes />} />
      <ReactQueryDevtools initialIsOpen={false} />
    </ConfigProvider>
  );
};

export default DealerEaseApp;
