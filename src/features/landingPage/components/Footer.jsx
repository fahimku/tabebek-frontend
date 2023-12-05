import { Container, Grid, Typography } from "@material-ui/core";
import React from "react";
import { logoname } from "../../../constants/images";
import TwitterIcon from "@mui/icons-material/Twitter";
import FacebookIcon from "@mui/icons-material/Facebook";
import InstagramIcon from "@mui/icons-material/Instagram";
import LinkedInIcon from "@mui/icons-material/LinkedIn";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { Box } from "@material-ui/system";
import { Link } from "react-router-dom";

const Footer = () => {
  const arr1 = [
    "Features",
    "Pricing",
    "Security",
    "Connected Apps",
    "Tabebek reviews",
    "Tabebek Stories",
    "Refer a friend",
    "Comparisons",
    "Charity",
    "Jobs",
    "Our Story",
  ];
  const arr2 = [
    "Blog",
    "Educational events",
    "System status",
    "Developer API",
    "Brand assets",
    "Policies",
    "Guest blogging",
    "Tools",
  ];

  const arr3 = ["Community forum", "Help centre", "info@cliniko.com", "FAQ"];
  return (
    <>
      <Container
        maxWidth={false}
        sx={{
          paddingTop: "7rem",
          paddingBottom: "10rem",
          backgroundColor: "#B4EAE5",
        }}
      >
        <Grid
          container
          maxWidth="xl"
          spacing={1}
          sx={{
            margin: "auto",
          }}
        >
          <Grid item xs={12} md={6}>
            <img
              src={logoname}
              alt="health"
              style={{
                width: "100%",
                maxWidth: "80px",
                height: "auto",
                marginBottom: "1rem",
              }}
            />
            <Typography
              sx={{
                fontSize: "18px",
                marginBottom: "1rem",
                width: "70%",
              }}
            >
              Tabebek is a leading practice management system for clinics and
              allied health practitioners.
            </Typography>
            <Box
              sx={{
                display: "flex",
                justifyContent: "space-between",
                alignitems: "center",
                width: "30%",
                margin: "10px 0",
              }}
            >
              <TwitterIcon />
              <FacebookIcon />
              <InstagramIcon />
              <LinkedInIcon />
              <YouTubeIcon />
            </Box>
          </Grid>
          <Grid item xs={12} md={2}>
            <Typography
              sx={{
                fontSize: "25px",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              Tabebek
            </Typography>
            {arr1?.map((item, index) => (
              <Link to="#" key={index}>
                <Typography
                  sx={{
                    fontSize: "16px",
                    marginBottom: "5px",
                    cursor: "pointer",
                    textDecoration: "none",
                    color: (t) => t.palette.common.black,
                    ":hover": {
                      color: (t) => t.palette.primary.main,
                      textDecoration: "underline",
                    },
                  }}
                >
                  {item}
                </Typography>
              </Link>
            ))}
          </Grid>
          <Grid item xs={12} md={2}>
            <Typography
              sx={{
                fontSize: "25px",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              Resources
            </Typography>
            {arr2?.map((item, index) => (
              <Link to="#" key={index}>
                <Typography
                  sx={{
                    fontSize: "16px",
                    marginBottom: "5px",
                    cursor: "pointer",
                    textDecoration: "none",
                    color: (t) => t.palette.common.black,
                    ":hover": {
                      color: (t) => t.palette.primary.main,
                      textDecoration: "underline",
                    },
                  }}
                >
                  {item}
                </Typography>
              </Link>
            ))}
          </Grid>
          <Grid item xs={12} md={2}>
            <Typography
              sx={{
                fontSize: "25px",
                fontWeight: "bold",
                marginBottom: "10px",
              }}
            >
              Support
            </Typography>
            {arr3?.map((item, index) => (
              <Link to="#" key={index}>
                <Typography
                  sx={{
                    fontSize: "16px",
                    marginBottom: "5px",
                    cursor: "pointer",
                    textDecoration: "none",
                    color: (t) => t.palette.common.black,
                    ":hover": {
                      color: (t) => t.palette.primary.main,
                      textDecoration: "underline",
                    },
                  }}
                >
                  {item}
                </Typography>
              </Link>
            ))}
          </Grid>
        </Grid>
      </Container>
    </>
  );
};

export default Footer;
