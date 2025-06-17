import { createBrowserRouter } from 'react-router'
import MainLayout from '../layoutes/MainLayout'
import Register from '../components/auth/Register'
import Login from '../components/auth/Login'
import Home from '../pages/home/Home'
import FoodDetails from '../pages/Food/FoodDetails'
import FridgePage from '../pages/fridge/FridgePage'
import AddFoodPage from '../pages/Food/AddFoodPage'
import MyItems from '../pages/my-items/MyItems'
import PrivateRoutes from './PrivateRoutes'
import AddNotes from '../pages/Food/AddNotes'
import MyNotes from '../pages/my-items/MyNotes'
import FoodNotesDisplay from '../pages/Food/FoodDetails'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: '/food/:id',
        element: (
          <PrivateRoutes>
            <FoodDetails />
          </PrivateRoutes>
        ),
        loader: ({ params }) =>
          fetch(`https://food-expiry.vercel.app/foods/${params.id}`),
      },
      {
        path: '/fridge',
        Component: FridgePage,
        loader: () => fetch(`https://food-expiry.vercel.app/foods`),
      },
      {
        path: '/add-food',
        element: (
          <PrivateRoutes>
            <AddFoodPage />
          </PrivateRoutes>
        ),
      },
      {
        path: '/my-items',
        element: (
          <PrivateRoutes>
            <MyItems />
          </PrivateRoutes>
        ),
      },
      {
        path: '/my-notes/:id',
        element: (
          <PrivateRoutes>
            <AddNotes />
          </PrivateRoutes>
        ),
      },
      {
        path: '/myNotes',
        element: (
          <PrivateRoutes>
            <MyNotes />
          </PrivateRoutes>
        ),
      },
      {
        path: '/my-notes/:foodId',
        element: (
          <PrivateRoutes>
            <FoodNotesDisplay />
          </PrivateRoutes>
        ),
      },
    ],
  },
  {
    path: 'register',
    Component: Register,
  },
  {
    path: 'login',
    Component: Login,
  },
])
