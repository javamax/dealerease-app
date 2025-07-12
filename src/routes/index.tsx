import { Route, Routes } from 'react-router-dom';
import { About, Contact, DealerAIChat, FAQ, Features, Home, NotFound, UserProfile, Videos } from '@/pages';

export type RoutesType = {
  path: string;
  element: React.JSX.Element;
  children?: RoutesType[];
};

export const DealerEaseRoutes = () => {
  const routes: RoutesType[] = [
    {
      path: '/',
      element: <Home />,
    },
    {
      path: '/features/:id',
      element: <Features />,
    },
    {
      path: '/about',
      element: <About />,
    },
    {
      path: '/contact',
      element: <Contact />,
    },
    {
      path: '/videos/:id',
      element: <Videos />,
    },
    {
      path: '/faq',
      element: <FAQ />,
    },
    {
      path: '/login',
      element: <div>Log in</div>,
    },
    {
      path: '/:user',
      element: <UserProfile />,
    },
    {
      path: '/:user/dealerai/chat',
      element: <DealerAIChat />,
    },
    {
      path: '*',
      element: <NotFound />,
    },
  ];

  return (
    <Routes>
      {routes.map((item: RoutesType) => (
        <Route key={item.path} path={item.path} element={item.element} />
      ))}
    </Routes>
  );
};
