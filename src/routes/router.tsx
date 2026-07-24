import { createBrowserRouter, Navigate } from 'react-router'
import { Signup } from '@/pages/Signup'
import { Login } from '@/pages/Login'
import { Hall } from '@/pages/Hall'
import { Profile } from '@/pages/Profile'
import { Banco } from '@/pages/Banco'
import { RequireAuth } from '@/routes/RequireAuth'

export const router = createBrowserRouter([
  { path: '/', element: <Navigate to="/cadastro" replace /> },
  { path: '/cadastro', element: <Signup /> },
  { path: '/login', element: <Login /> },
  {
    element: <RequireAuth />,
    children: [
      { path: '/hall', element: <Hall /> },
      { path: '/perfil', element: <Profile /> },
      { path: '/banco', element: <Banco /> },
    ],
  },
])
