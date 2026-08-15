export const ROUTES = {
  dashboard: "/",
  finance: "/finance",
  shopping: "/shopping",
  movies: "/movies",
  games: "/games",
  jobs: "/jobs",
};

export type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];
