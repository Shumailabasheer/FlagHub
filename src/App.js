import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import AppNavbar from './components/Navbar';
import HomePage from './pages/HomePage';
import CountryDetailPage from './pages/CountryDetailPage';
import NotFoundPage from './pages/NotFoundPage';

const router = createBrowserRouter([
  {
    element: (
      <>
        <AppNavbar />
        <Outlet />
      </>
    ),
    children: [
      { path: '/', element: <HomePage /> },
      { path: '/country/:name', element: <CountryDetailPage /> },
      { path: '*', element: <NotFoundPage /> }
    ]
  }
]);

export default function App() {
  return <RouterProvider router={router} />;
}
