import React from "react";
import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from "react-router-dom";
import FixedButtons from "./FixedButtons";

const MainLayout = () => (
  <>
    <section className="relative overflow-hidden">
      <Header />
      <Outlet />
      <FixedButtons />
      <Footer />
    </section>
  </>
);

export default MainLayout;