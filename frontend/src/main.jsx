import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import HomePage from './pages/HomePage.jsx';
import SignUpPage from './pages/SignUpPage.jsx';
import './index.css'
import App from './App.jsx'
import SiginPage from './pages/SiginPage.jsx';

const router = createBrowserRouter([
    {
      path: "/",
      element: <HomePage/>
    },
    {
      path:"/signin",
      element: <SiginPage/>
    },
    {
      path:"/dashboard",
      element: <SiginPage/>
    },
    {
      path:"/signup",
      element: <SignUpPage/>
    },
  ])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router}>
  </RouterProvider>
)
