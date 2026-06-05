import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import Main from "./pages/main/Main.tsx";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Movie from "./pages/movie/Movie.tsx";
import List from "./pages/list/List.tsx";
import Chart from "./pages/chart/Chart.tsx";
import { Provider } from "react-redux";
import store from "./store.tsx";
import Testing from "./pages/testing/Testing.tsx";

const router = createBrowserRouter([
  {
    path: "",
    element: <Main />,
  },
  {
    path: "/list",
    element: <List />,
  },
  {
    path: "/movie/:id",
    element: <Movie />,
  },
  {
    path: "chart",
    element: <Chart />,
  },
  {
    path: "test",
    element: <Testing />,
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
