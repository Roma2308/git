import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import { myRouter } from './router.jsx'
import {RouterProvider} from "react-router-dom"
createRoot(document.getElementById('root')).render(
  <RouterProvider router={myRouter}>
    <App />
  </RouterProvider>,
)
