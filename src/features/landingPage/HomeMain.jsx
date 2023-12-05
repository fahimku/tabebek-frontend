import { Box } from "@material-ui/system";
import React from "react";
import Footer from "./components/Footer";
import HomeNavBar from "./components/HomeNavBar";
import HomePage from "./pages/HomePage";

const HomeMain = () => {
  return (
    <>
      <HomeNavBar />
      <Box
        sx={{
          marginTop: "4.2rem",
        }}
      >
        <HomePage />
      </Box>
      <Footer />
    </>
  );
};

export default HomeMain;
