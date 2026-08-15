import { createBrowserRouter } from "react-router-dom";

import { AppLayout } from "@/layouts/AppLayout";

import { DashboardPage } from "@/modules/dashboard/pages/DashboardPage";
import { FinancePage } from "@/modules/finance/pages/FinancePage";
import { ShoppingPage } from "@/modules/shopping/pages/ShoppingPage";
import { MoviesPage } from "@/modules/movies/pages/MoviesPage";
import { GamesPage } from "@/modules/games/pages/GamesPage";
import { JobsPage } from "@/modules/jobs/pages/JobsPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      {
        index: true,
        Component: DashboardPage,
      },
      {
        path: "finance",
        Component: FinancePage,
      },
      {
        path: "shopping",
        Component: ShoppingPage,
      },
      {
        path: "movies",
        Component: MoviesPage,
      },
      {
        path: "games",
        Component: GamesPage,
      },
      {
        path: "jobs",
        Component: JobsPage,
      },
    ],
  },
]);