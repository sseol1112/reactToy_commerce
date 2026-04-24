import { createBrowserRouter } from 'react-router-dom';
import Layout from '../shared/layout/Layout';
import PLP from '../pages/ProductListPage';
import About from '../brand/BrandAboutPage';



function HomePage() {
  return <h1>홈</h1>;
}

function ProductListPage() {
  return (
    <>
      <h1>상품 목록</h1>
      <PLP/>
    </>
  );
}

function ProductDetailPage() {
  return <h1>상품 상세</h1>;
}

function BrandAboutPage() {
  return (
    <>      
      <About/>
    </>
  )
}

function CheckoutPage() {
  return <h1>주문하기</h1>;
}

function NotFoundPage() {
  return <h1>404 - 페이지를 찾을 수 없습니다.</h1>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFoundPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'products', element: <ProductListPage /> },
      { path: 'products/:productId', element: <ProductDetailPage /> },
      { path: 'brand', element: <BrandAboutPage /> },
      { path: 'checkout', element: <CheckoutPage /> },
      { path: '*', element: <NotFoundPage /> }
    ]
  }
]);
