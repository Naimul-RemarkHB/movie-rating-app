import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "../node_modules/bootstrap/dist/css/bootstrap.min.css";
import "../node_modules/font-awesome/css/font-awesome.min.css";

import { Toaster } from "react-hot-toast";
import ScrollToTop from "./components/ScrollToTop";
import { Home, MovieDetailPage, PageNotFound } from "./pages";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <BrowserRouter>
    <ScrollToTop>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<PageNotFound />} />
        <Route path="/detail/:id" element={<MovieDetailPage />} />
      </Routes>
    </ScrollToTop>
    <Toaster />
  </BrowserRouter>
);
