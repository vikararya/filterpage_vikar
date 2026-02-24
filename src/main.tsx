import React from "react";
import ReactDOM from "react-dom/client";
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import FilterPage, { loader } from "./FilterPage.tsx";
import "./index.css";

const router = createBrowserRouter([
  {
    path: "/",
    element: <FilterPage />,
    loader, // <-- Data Mode aktif di sini
  },
]);

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);