import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/api/query-client';
import '@ant-design/v5-patch-for-react-19';
import '@/assets/styles/App.css';
import DealerEaseApp from './DealerEaseApp';

export const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <DealerEaseApp />
    </QueryClientProvider>
  );
};

export default App;
