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
import Contact from '../pages/Contact/Contact'
import About from '../pages/About/About'
import Settings from '../pages/Settings/Settings'
import Statistics from '../pages/Statistics/Statistics'
import Recipes from '../pages/Recipes/Recipes'
import Shopping from '../pages/Shopping/Shopping'
import Expiring from '../pages/expiring/Expiring'
import Expired from '../pages/Expired/Expired'
import Pricing from '../pages/Pricing/Pricing'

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
        path: 'contact',
        Component: Contact,
      },
      {
        path: 'about',
        Component: About,
      },
      {
        path: 'pricing',
        Component: Pricing,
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
        path: '/expiring',
        Component: Expiring,
        loader: () => fetch(`http://localhost:3000/foods/soon-expiring`),
      },
      {
        path: '/expired',
        Component: Expired,
        loader: () => fetch(`http://localhost:3000/foods/expired-foods`),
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
        path: '/stats',
        element: (
          <PrivateRoutes>
            <Statistics />
          </PrivateRoutes>
        ),
      },
      {
        path: '/recipes',
        element: (
          <PrivateRoutes>
            <Recipes />
          </PrivateRoutes>
        ),
      },
      {
        path: '/shopping',
        element: (
          <PrivateRoutes>
            <Shopping />
          </PrivateRoutes>
        ),
      },
      {
        path: '/settings',
        element: (
          <PrivateRoutes>
            <Settings />
          </PrivateRoutes>
        ),
      },
      {
        path: '/foods',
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
