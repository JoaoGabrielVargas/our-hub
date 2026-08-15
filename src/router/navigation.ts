import type { LucideIcon } from "lucide-react";
import {
  Clapperboard,
  Gamepad2,
  LayoutDashboard,
  ShoppingCart,
  Wallet,
  BriefcaseBusiness
} from "lucide-react";
import { ROUTES } from "@/router/routes";
import type { RoutePath } from "@/router/routes";

export type NavigationItem = {
  label: string;
  path: RoutePath;
  icon: LucideIcon;
};

export const navigationItems: NavigationItem[] = [
  {
    label: "Dashboard",
    path: ROUTES.dashboard,
    icon: LayoutDashboard,
  },
  {
    label: "Financeiro",
    path: ROUTES.finance,
    icon: Wallet,
  },
  {
    label: "Compras",
    path: ROUTES.shopping,
    icon: ShoppingCart,
  },
  {
    label: "Filmes",
    path: ROUTES.movies,
    icon: Clapperboard,
  },
  {
    label: "Jogos",
    path: ROUTES.games,
    icon: Gamepad2,
  },
    {
    label: "Trabalhos",
    path: ROUTES.jobs,
    icon: BriefcaseBusiness,
  },
];