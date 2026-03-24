import { RouterProvider, createRouter } from "@tanstack/react-router";

import { routeTree } from "@/app/routeTree.gen";

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const RouteProvider = () => {
  return <RouterProvider router={router} />;
};

export default RouteProvider;
