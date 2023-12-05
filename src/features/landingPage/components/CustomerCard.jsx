import { Avatar, Divider, Typography } from "@material-ui/core";
import { Box } from "@material-ui/system";
import React from "react";
import Slider from "react-slick";
import RatingStar from "./RatingStar";

const CustomerCard = () => {
  var settings = {
    // dots: true,
    infinite: false,
    speed: 300,
    slidesToShow: 7,
    slidesToScroll: 1,
    center: true,
    responsive: [
      {
        breakpoint: 1500,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 1,
          infinite: true,
          //   dots: true,
        },
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
        },
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
      // You can unslick at a given breakpoint now by adding:
      // settings: "unslick"
      // instead of a settings object
    ],
  };
  return (
    <>
      <Box
        sx={{
          width: "90%",
          margin: "auto",
        }}
      >
        <Slider {...settings}>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9]?.map((item) => (
            <Box
              sx={{
                backgroundColor: "#fff",
                padding: "23px",
                borderRadius: "5px",
                boxShadow: "0 2px 4px rgb(0 0 0 / 6%)",
                width: "300px !important",
                margin: "0 1rem",
              }}
            >
              <Avatar
                sx={{
                  marginBottom: "1rem",
                }}
              />

              <Typography
                sx={{
                  fontSize: "14px",
                  marginBottom: "1rem",
                }}
              >
                When you pay for SimplePractice, you're hiring security
                professionals to make sure that your information is stored very
                securely with all the things it's supposed to have to be
                HIPAA-compliant.
              </Typography>
              <Divider />
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "1rem",
                }}
              >
                <Box>
                  <Typography>Bagicha S.</Typography>
                  <Typography>PittsBurgh, PA</Typography>
                </Box>
                <RatingStar />
              </Box>
            </Box>
          ))}
        </Slider>
      </Box>
    </>
  );
};

export default CustomerCard;
