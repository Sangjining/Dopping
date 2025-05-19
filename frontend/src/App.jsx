import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from './pages/main/MainLayout';
import Main from './pages/main/Main';

import AdminLayout from './pages/admin/adminLayout.jsx';
import AdminMainPage from './pages/admin/pages/AdminMainPage';
import AdminUserPage from './pages/admin/pages/AdminUserPage';
import AdminProjectPage from './pages/admin/pages/AdminProjectPage';
import AdminPaymentPage from './pages/admin/pages/AdminPaymentPage';
import AdminQnaPage from './pages/admin/pages/AdminQnaPage';

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <Main />,
      },
    ],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      {
        path: '',
        element: <AdminMainPage />,
      },
      {
        path: 'users',
        element: <AdminUserPage />,
      },
      {
        path: 'projects',
        element: <AdminProjectPage />,
      },
      {
        path: 'payments',
        element: <AdminPaymentPage />,
      },
      {
        path: 'qna',
        element: <AdminQnaPage />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
