import { Navigate, type RouteObject } from 'react-router'
import { MainLayout } from '../layouts/MainLayout'
import { SavingGoalPage } from '../pages/saving-goal'
import { paths } from './paths'

export const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    children: [
      { path: paths.savingGoal, element: <SavingGoalPage /> },
      // Unknown URLs go back to the saving goal screen.
      { path: '*', element: <Navigate to={paths.savingGoal} replace /> },
    ],
  },
]
