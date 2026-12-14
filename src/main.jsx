import {StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Movies from './Movies.jsx'
import Movie from './pages/Movie.jsx'
import ErrorPage from './ErrorPage.jsx'
import Layout from './Layout.jsx'
import Home from './Home.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'

const router = createBrowserRouter([ { 
    path: "/",
    element: <Layout />,
    children:[
      {    index: true,
    element: <Home />},
    {path: "/movies",
    element: <Movies />},
    {path: "/movies/:id",
    element: <Movie />},
    {path: "*",
    element: <ErrorPage />}]
}])
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router ={router} />
  </StrictMode>,
)
