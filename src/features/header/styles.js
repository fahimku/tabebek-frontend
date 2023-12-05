import {
  AppBar,
  Avatar,
  Badge,
  Box,
  Button,
  Menu,
  Toolbar,
} from "@mui/material";
import { styled } from "@mui/material/styles";

export const HeadWrapper = styled(AppBar)(({ theme }) => ({
  backgroundColor: theme.palette.common.white,
  marginBottom: "1rem",
  boxShadow: "0 0 3px #ebebeb",
  overflow: "scroll",
}));

export const NavBar = styled(Toolbar)(() => ({
  padding: "0",
  minHeight: "50px !important",
  "& .MuiAvatar-root": {
    width: "30px",
    height: "30px",
  },
  "& .MuiList-root-MuiMenu-list": {
    padding: "0",
  },
  "& .MuiTypography-root": {
    fontSize: "12px",
  },
}));

export const NavTabs = styled(Button)(({ theme, variant }) => ({
  height: "50px",
  color: variant === "outlined" ? theme.palette.gray.main : "",
  borderLeft: `1px solid ${theme.palette.common.white} !important`,
  borderRight: `1px solid ${theme.palette.common.white} !important`,
  borderRadius: "0",
  boxShadow: "none",
  border: "none",
  background: variant === "outlined" ? "" : theme.palette.primary.dark,
  "&:hover": {
    background: theme.palette.primary.dark,
    color: theme.palette.common.white,
    border: "none",
  },
}));

export const ProfileMenu = styled(Menu)(({ theme }) => ({
  "& .MuiMenu-list": {
    paddingTop: "0",
  },
  "& .MuiMenuItem-root": {
    paddingTop: ".8rem",
    paddingBottom: ".8rem",
    "& .MuiSvgIcon-root": {
      width: "1.2rem",
      height: "1.2rem",
      fill: theme.palette.btnColor.main,
    },
    "& .MuiTypography-root": {
      marginLeft: ".4rem",
      fontSize: "12px",
    },
  },
}));

export const ProfileHead = styled(Box)((theme) => ({
  position: "relative",
}));

export const ProfileBg = styled(Avatar)(({ theme }) => ({
  borderRadius: "0",
  width: "275px",
  height: "80px",
}));

export const EditIcon = styled(Box)(({ theme }) => ({
  width: "30px",
  height: "30px",
  cursor: "pointer",
  "& .MuiSvgIcon-root": {
    background: theme.palette.primary.dark,
    color: theme.palette.common.white,
    borderRadius: "50%",
    padding: "3px",
  },
}));

export const ProfileBadge = styled(Badge)(({ theme }) => ({
  position: "absolute",
  left: "0",
  right: "0",
  top: "50%",
  marginLeft: "auto",
  marginRight: "auto",
  borderRadius: "50%",
  width: "80px",
  height: "80px",
}));

export const ProfileImg = styled(Avatar)(({ theme }) => ({
  border: `2px solid ${theme.palette.common.white}`,
  width: "80px",
  height: "80px",
}));

export const ProfileBody = styled(Box)(({ theme }) => ({
  marginTop: "3rem",
  textAlign: "center",
}));
