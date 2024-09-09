import { Avatar, Box, Grid, Typography } from "@mui/material";
import { styled } from "@mui/material/styles";

export const FormWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  margin: "7% 2rem",
  [theme.breakpoints.up("md")]: {
    margin: "7% 2rem",
  },
  [theme.breakpoints.up("xl")]: {
    margin: "25% 10rem",
  },
}));

export const RememberWrapper = styled(Box)(() => ({
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
}));

export const LinkWrapper = styled(Box)(({ theme }) => ({
  display: "flex",
  justifyContent: "flex-end",
}));

export const FormRightImage = styled(Grid)(({ theme, bgimg }) => ({
  backgroundImage: `url(${bgimg})`,
  backgroundRepeat: "no-repeat",
  backgroundColor:
    theme.palette.mode === "light"
      ? theme.palette.grey[50]
      : theme.palette.grey[900],
  // backgroundSize: "cover",
  backgroundPosition: "center",
}));

export const MainLogo = styled(Avatar)(({ theme, bgimg }) => ({
  margin: "5px",
  height: "30%",
  width: "30%",
  borderRadius:"0"
}));
