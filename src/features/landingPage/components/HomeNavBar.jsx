import React, { useEffect, useRef, useState } from "react";
import Box from "@mui/material/Box";
import Avatar from "@mui/material/Avatar";
import Tooltip from "@mui/material/Tooltip";
import { useDispatch, useSelector } from "react-redux";
import { HeadWrapper, NavBar } from "../../header/styles";
import LanguageConverter from "../../header/components/LanguageConverter";
import { orgLogo } from "../../../constants/icons";
import MenuIcon from "@mui/icons-material/Menu";
import {
  AppBar,
  Button,
  Container,
  IconButton,
  Menu,
  MenuItem,
  Toolbar,
  Typography,
} from "@material-ui/core";
import { Link, useNavigate } from "react-router-dom";

const pages = [
  {
    id: 0,
    to: "#",
    name: "Home",
  },
  {
    id: 1,
    to: "#",
    name: "Telehealth",
  },
  {
    id: 2,
    to: "#",
    name: "Features",
  },
  {
    id: 3,
    to: "#",
    name: "Pricing",
  },
  {
    id: 4,
    to: "#",
    name: "Contact us",
  },
];

const MobileTabs = () => {
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseNavMenu = () => {
    setAnchorElNav(null);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
      <IconButton
        size="large"
        aria-label="account of current user"
        aria-controls="menu-appbar"
        aria-haspopup="true"
        onClick={handleOpenNavMenu}
        color="inherit"
      >
        <MenuIcon
          sx={{
            color: (t) => t.palette.primary.main,
          }}
        />
      </IconButton>
      <Menu
        id="menu-appbar"
        anchorEl={anchorElNav}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
        keepMounted
        transformOrigin={{
          vertical: "top",
          horizontal: "left",
        }}
        open={Boolean(anchorElNav)}
        onClose={handleCloseNavMenu}
        sx={{
          display: { xs: "block", md: "none" },
        }}
      >
        {pages.map((page) => (
          <MenuItem key={page?.id} onClick={handleCloseNavMenu}>
            <Typography textAlign="center">{page?.name}</Typography>
          </MenuItem>
        ))}
      </Menu>
    </Box>
  );
};

const HomeNavBar = () => {
  const navigate = useNavigate();
  const [anchorElNav, setAnchorElNav] = React.useState(null);
  const [anchorElUser, setAnchorElUser] = React.useState(null);
  const [active, setActive] = useState(0);

  const handleOpenNavMenu = (event) => {
    setAnchorElNav(event.currentTarget);
  };
  const handleOpenUserMenu = (event) => {
    setAnchorElUser(event.currentTarget);
  };

  const handleCloseUserMenu = () => {
    setAnchorElUser(null);
  };

  return (
    <>
      <AppBar
        position="fixed"
        sx={{
          backgroundColor: (t) => t.palette.common.white,
          boxShadow: `none`,
          borderBottom: "1px solid #f8f7f7",
          // boxShadow: `rgb(53, 204, 189 / 50%) 0px 0px 1.5rem -0.5rem`,
        }}
      >
        <Container maxWidth="xl">
          <Toolbar disableGutters>
            <img
              src={orgLogo}
              style={{
                display: { xs: "none", md: "flex" },
                marginRight: "1rem",
                width: "10%",
                height: "23px",
              }}
            />
            <MobileTabs />

            <Box
              sx={{
                flexGrow: 1,
                display: { xs: "none", md: "flex" },
                justifyContent: "flex-end",
                alignItems: "center",
              }}
            >
              {pages.map((page) => (
                <Link
                  to="#"
                  key={page}
                  onClick={() => setActive(page?.id)}
                  style={{
                    paddingTop: "20px",
                    paddingBottom: "20px",
                    borderBottom:
                      page?.id === active ? "3px solid #0FA899" : "",
                    margin: "0 30px",
                    color: "#0FA899",
                    // color: page?.id === active ? "#0FA899" : "#000",
                  }}
                >
                  {page?.name}
                </Link>
              ))}
              <Button
                variant="contained"
                sx={{
                  width: "10%",
                  textTransform: "capitalize",
                  fontSize: "1rem",
                  marginRight: "2px",
                }}
                onClick={() => navigate("auth/sign-in")}
              >
                Log in
              </Button>
              <LanguageConverter />
            </Box>
          </Toolbar>
        </Container>
      </AppBar>
      {/* <HeadWrapper position="sticky">
        <NavBar>
          <img
            src={orgLogo}
            style={{
              display: { xs: "none", md: "flex" },
              marginRight: "1rem",
              width: "5rem",
              height: "16px",
            }}
          />

          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}></Box>

          <Box sx={{ flexGrow: 1, display: { xs: "none", md: "flex" } }}></Box>

          <Box sx={{ flexGrow: 0 }}>
            <LanguageConverter />
          </Box>

          <Box sx={{ flexGrow: 0 }}>
            <Tooltip title="Open settings">
              <IconButton onClick={handleOpenUserMenu} sx={{ p: 0 }}>
                <Avatar />
              </IconButton>
            </Tooltip>
          </Box>
        </NavBar>
      </HeadWrapper> */}
    </>
  );
};

export default HomeNavBar;
