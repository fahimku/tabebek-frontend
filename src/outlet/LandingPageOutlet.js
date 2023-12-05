import React from "react";
import { Outlet } from "react-router-dom";

const LandingPageOutlet = () => {
  return (
    <main>
      <Outlet />
    </main>
  );
};

export default LandingPageOutlet;
