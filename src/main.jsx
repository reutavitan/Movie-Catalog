import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import Movies from './pages/Movies.jsx';
import Movie from './pages/Movie.jsx';
import ErrorPage from './pages/ErrorPage.jsx';
import Layout from './pages/Layout.jsx';
import Home from './pages/Home.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { createBrowserRouter, RouterProvider } from 'react-router';
import Login from './pages/Login.jsx';
import ProtectedRoute from './routes/ProtectedRoute.jsx';
import PublicOnlyRoute from './routes/PublicOnlyRoute.jsx';
const queryClient = new QueryClient();
const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <Home />
      },
      {
        element: <PublicOnlyRoute />,
        children: [
          {
            path: 'login',
            element: <Login />
          }
        ]
      },
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: 'movies',
            element: <Movies />
          },
          {
            path: 'movies/:id',
            element: <Movie />
          }
        ]
      },
      {
        path: '*',
        element: <ErrorPage />
      }
    ]
  }
]);

createRoot(document.getElementById('root')).render(
 <StrictMode>
  <AuthProvider>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  </AuthProvider>
</StrictMode>
);
