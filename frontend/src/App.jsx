import { createBrowserRouter, RouterProvider } from 'react-router-dom';

// 메인 레이아웃 및 페이지
import MainLayout from './pages/main/MainLayout';
import Main from './pages/main/Main';
import ProductDetailPage from './pages/Category/ProductDetailPage';
import CategoryPage from './pages/Category/CategoryPage.jsx';

// 어드민 레이아웃 및 페이지
import AdminLayout from './pages/admin/adminLayout.jsx';
import AdminMainPage from './pages/admin/pages/AdminMainPage';
import AdminUserPage from './pages/admin/pages/AdminUserPage';
import AdminProjectPage from './pages/admin/pages/AdminProjectPage';
import AdminPaymentPage from './pages/admin/pages/AdminPaymentPage';
import AdminQnaPage from './pages/admin/pages/AdminQnaPage';

// 로그인/회원가입 페이지
import SignUpPage from './pages/auth/SignUpPage.jsx';
import SignInPage from './pages/auth/SignInPage.jsx';

// 장바구니 페이지
import Cart from './pages/cart/Cart.jsx';

// 마이페이지 컴포넌트
import MyPage from './pages/mypage/MyPage.jsx';

// 펀딩 컴포넌트
import FundingCreatePage from './pages/funding/FundingCreatePage.jsx'

const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      { path: '/', element: <Main /> },
      { path: 'product/:id', element: <ProductDetailPage /> },
      { path: 'category', element: <CategoryPage /> },
      { path: 'signup', element: <SignUpPage /> },       // 🟢 MainLayout 안으로 이동
      { path: 'signin', element: <SignInPage /> },       // 🟢 MainLayout 안으로 이동
      { path: 'cart', element: <Cart /> },               // 🟢 MainLayout 안으로 이동
      { path: 'mypage', element: <MyPage /> },           // 🟢 MainLayout 안으로 이동
      { path: 'funding', element: <FundingCreatePage /> }
    ],
  },
  {
    path: '/admin',
    element: <AdminLayout />,
    children: [
      { path: '', element: <AdminMainPage /> },
      { path: 'users', element: <AdminUserPage /> },
      { path: 'projects', element: <AdminProjectPage /> },
      { path: 'payments', element: <AdminPaymentPage /> },
      { path: 'qna', element: <AdminQnaPage /> },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;
