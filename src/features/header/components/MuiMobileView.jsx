import React, { useState } from "react";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import MenuIcon from "@mui/icons-material/Menu";
import {
  Collapse,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
} from "@mui/material";
import { Link } from "react-router-dom";

const MuiMobileView = () => {
  const [open, setOpen] = useState(false);
  const [collapseState, setCollapseState] = useState(false);

  const toggleDrawer = (open) => (event) => {
    if (
      event.type === "keydown" &&
      (event.key === "Tab" || event.key === "Shift")
    ) {
      return;
    }
    setOpen(open);
  };

  return (
    <>
      <IconButton
        size="large"
        aria-label="account of current user"
        aria-controls="menu-appbar"
        aria-haspopup="true"
        onClick={() => setOpen(true)}
        // color="inherit"
      >
        <MenuIcon />
      </IconButton>

      <Drawer anchor="left" open={open} onClose={toggleDrawer(false)}>
        <Box
          sx={{
            width: 200,
          }}
          role="presentation"
        >
          <List>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText
                  primary="Settings"
                  onClick={() => setCollapseState(!collapseState)}
                />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <Collapse in={collapseState}>
                <List>
                  <ListItem disablePadding>
                    <ListItemButton
                      component={Link}
                      onClick={() => setOpen(false)}
                      to="profile-view"
                    >
                      <ListItemText primary="Organization" />
                    </ListItemButton>
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemButton
                      component={Link}
                      onClick={() => setOpen(false)}
                      to="business-unit"
                    >
                      <ListItemText primary="Business Unit" />
                    </ListItemButton>
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemButton
                      component={Link}
                      onClick={() => setOpen(false)}
                      to="users"
                    >
                      <ListItemText primary="Users" />
                    </ListItemButton>
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemButton
                      component={Link}
                      onClick={() => setOpen(false)}
                      to="add-tax"
                    >
                      <ListItemText primary="Taxes" />
                    </ListItemButton>
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemButton
                      component={Link}
                      onClick={() => setOpen(false)}
                      to="payment-terms"
                    >
                      <ListItemText primary="Payment Terms" />
                    </ListItemButton>
                  </ListItem>
                  <ListItem disablePadding>
                    <ListItemButton
                      component={Link}
                      to="reminder-profile"
                      onClick={() => setOpen(false)}
                    >
                      <ListItemText primary="Reminder Profile" />
                    </ListItemButton>
                  </ListItem>
                </List>
              </Collapse>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText primary="Clinical" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText primary="Patients" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText primary="Reports" />
              </ListItemButton>
            </ListItem>
            <ListItem disablePadding>
              <ListItemButton>
                <ListItemText primary="Billing" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>
    </>
  );
};

export default MuiMobileView;
