import { createBrowserRouter } from "react-router";
import { RootLayout } from "./layouts/RootLayout";
import { Home } from "./pages/Home";
import { Story } from "./pages/Story";
import { Resources } from "./pages/Resources";
import { Campaign } from "./pages/Campaign";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: "story", Component: Story },
      { path: "resources", Component: Resources },
      { path: "campaign", Component: Campaign },
      { path: "about", Component: About },
      { path: "*", Component: NotFound },
    ],
  },
]);