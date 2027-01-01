import { createBrowserRouter, RouterProvider } from 'react-router'
import { routes } from './router'

const router = createBrowserRouter(routes)

const App = () => <RouterProvider router={router} />

export default App
