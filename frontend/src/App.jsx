import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import MainLayout from './pages/main/MainLayout';
import Main from './pages/main/Main';
import ProductDetailPage from './pages/Category/ProductDetailPage';
import CategoryPage from './pages/Category/CategoryPage.jsx';

import AdminLayout from './pages/admin/adminLayout.jsx';
import AdminMainPage from './pages/admin/pages/AdminMainPage';
import AdminUserPage from './pages/admin/pages/AdminUserPage';
import AdminProjectPage from './pages/admin/pages/AdminProjectPage';
import AdminPaymentPage from './pages/admin/pages/AdminPaymentPage';
import AdminQnaPage from './pages/admin/pages/AdminQnaPage';

// 🔽 로그인/회원가입 페이지 추가
import SignUpPage from './pages/auth/SignUpPage.jsx';
import SignInPage from './pages/auth/SignInPage.jsx';
// 장바구니 페이지
import Cart from './pages/cart/Cart.jsx'; 
const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        path: '/',
        element: <Main />,
      },
      {
        path: 'product/:id', // 상품 상세페이지 라우트 추가
        element: <ProductDetailPage />,
      },
      {
        path: 'category',
        element: <CategoryPage />,
      }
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
  // 🔽 로그인/회원가입 라우팅 추가
  {
    path: '/signup',
    element: <SignUpPage />,
  },
  {
    path: '/signin',
    element: <SignInPage />,
  },
  // 장바구니 라우팅 추가
  {
    path: '/cart',
    element: <Cart />,
  }
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
