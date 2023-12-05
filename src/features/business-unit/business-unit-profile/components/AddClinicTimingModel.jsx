import * as React from "react";
import Box from "@mui/material/Box";
import Modal from "@mui/material/Modal";
import { Grid } from "@mui/material";
import { Button, TextField, Typography } from "@mui/material";
import {
  customInput,
  gridStyle,
  modalMain,
  title,
} from "../../../comapny-profile/profile.style";

const AddClinicTimingModel = ({ open, close }) => {

  return (
    <>
      <Modal
        open={open}
        onClose={close}
        aria-labelledby="modal-modal-title"
        aria-describedby="modal-modal-description"
      >
        <Box sx={modalMain}>
          <Grid
            container
            spacing={5}
            sx={{
              marginBottom: "3rem",
            }}
          >
            <Grid item xs={12}>
              <Typography variant="h5" sx={title}>
                Add Clinic Timing
              </Typography>
            </Grid>
            <Grid item xs={12} md={6} >
              <TextField
                fullWidth
                type="date"
                focused
                sx={customInput}
                label="Registration Number"
                variant="outlined"
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6} >
              <TextField
                fullWidth
                type="date"
                focused
                sx={customInput}
                label="Registration Number"
                variant="outlined"
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6} >
              <TextField
                fullWidth
                type="date"
                focused
                sx={customInput}
                label="Registration Number"
                variant="outlined"
                size="small"
              />
            </Grid>
            <Grid item xs={12} md={6} >
              <TextField
                fullWidth
                type="date"
                focused
                sx={customInput}
                label="Registration Number"
                variant="outlined"
                size="small"
              />
            </Grid>
          </Grid>
          <Grid
            item
            xs={12}
            sx={{
              margin: { xs: "15px 0", xxl: "20px 0", xxxl: "30px 0" },
              textAlign: "right",
            }}
          >
            <Button
              variant="contained"
              sx={{
                fontSize: "12px",
                height: "40px",
                marginRight: { xs: "0", md: "1rem" },
                width: { xs: "100%", md: "7rem" },
                backgroundColor: "#FF706F",
              }}
            >
              Cancel
            </Button>
            <Button
              variant="contained"
              sx={{
                fontSize: "12px",
                marginBottom: { xs: "1rem", md: "0" },
                height: "40px",
                width: { xs: "100%", md: "8rem" },
              }}
            >
              Add
            </Button>
          </Grid>
        </Box>
      </Modal>
    </>
  );
};

export default AddClinicTimingModel;
