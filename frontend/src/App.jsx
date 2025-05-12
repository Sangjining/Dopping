import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import MainLayout from './pages/main/MainLayout'
import Main from './pages/main/Main'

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
])

function App() {
  return <RouterProvider router={router} />
}

export default App
