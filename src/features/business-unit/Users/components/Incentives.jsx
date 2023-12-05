import React, { useState, useEffect } from "react";
import {
  Button,
  TextField,
  Typography,
  Checkbox,
  FormControlLabel,
  FormGroup,
  Grid,
  Box,
  Autocomplete,
} from "@mui/material";
import {
  customInput,
  gridStyle,
  subTitle,
  title,
  titleValue,
  titleWrapper,
} from "../../../comapny-profile/profile.style";
import FlipCameraAndroidIcon from "@mui/icons-material/FlipCameraAndroid";

const currencyList = [
  {
    value: "",
    age: "",
  },
];

const Incentives = () => {
  return (
    <>
      <Grid
        container
        spacing={5}
        sx={{
          marginBottom: "3rem",
        }}
      >
        <Grid item xs={12}>
          <Box sx={titleWrapper}>
            <Typography variant="h5" sx={title}>
              Incentives
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12} md={6} >
          <Autocomplete
            focused
            name="currency"
            size="small"
            sx={customInput}
            options={currencyList}
            getOptionLabel={(option) => option.age || ""}
            // defaultValue={(id && singleBusinessUnitData?.currency) || ""}
            // onChange={(e, value) => {
            //   setOrgProfileObj({
            //     ...orgProfileObj,
            //     currency: value,
            //   });
            // }}
            renderInput={(params) => (
              <TextField
                {...params}
                focused
                sx={customInput}
                label="Currency"
                inputProps={{
                  ...params.inputProps,
                  autoComplete: "new-password",
                }}
              />
            )}
          />
        </Grid>
        <Grid item xs={12}>
          <Typography variant="h5" sx={titleValue}>
            1. Session Plan
          </Typography>
        </Grid>
        <Grid item xs={12} md={4} >
          <TextField
            fullWidth
            focused
            sx={customInput}
            label="CCHI Number"
            variant="outlined"
            size="small"
            name="cchi_number"
            // defaultValue={(id && singleBusinessUnitData?.cchi_number) || ""}
            // value={orgProfileObj.cchi_number}
            // onChange={handleChange}
          />
        </Grid>
        <Grid item xs={12} md={4} >
          <TextField
            fullWidth
            focused
            sx={customInput}
            label="CCHI Number"
            variant="outlined"
            size="small"
            name="cchi_number"
            // defaultValue={(id && singleBusinessUnitData?.cchi_number) || ""}
            // value={orgProfileObj.cchi_number}
            // onChange={handleChange}
          />
        </Grid>
        <Grid item xs={12} md={4} >
          <TextField
            fullWidth
            focused
            sx={customInput}
            label="CCHI Number"
            variant="outlined"
            size="small"
            name="cchi_number"
            // defaultValue={(id && singleBusinessUnitData?.cchi_number) || ""}
            // value={orgProfileObj.cchi_number}
            // onChange={handleChange}
          />
        </Grid>
        <Grid item xs={12} md={4} >
          <FormControlLabel
            sx={{
              width: "100%",
            }}
            control={
              <Checkbox
                name="dispaly_in_online_booking"
                // checked={generalSettings.dispaly_in_online_booking || ""}
                // onChange={handleChecked}
              />
            }
            label="Dispaly this Business in online Booking"
          />
        </Grid>
        <Grid item xs={12} md={4} >
          <TextField
            fullWidth
            focused
            sx={customInput}
            label="CCHI Number"
            variant="outlined"
            size="small"
            name="cchi_number"
            // defaultValue={(id && singleBusinessUnitData?.cchi_number) || ""}
            // value={orgProfileObj.cchi_number}
            // onChange={handleChange}
          />
        </Grid>
        <Grid item xs={12} md={4} >
          <Button
            variant="contained"
            sx={{
              fontSize: "12px",
              marginBottom: { xs: "1rem", md: "0" },
              height: "40px",
              width: { xs: "100%", md: "10rem" },
            }}
            //   onClick={handleGeneralSettings}
          >
            SAVE
          </Button>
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
            marginRight: { xs: "0", md: "1rem" },
            marginBottom: { xs: "1rem", md: "0" },
            height: "40px",
            width: { xs: "100%", md: "10rem" },
          }}
          //   onClick={handleGeneralSettings}
        >
          SAVE
        </Button>
        <Button
          variant="contained"
          sx={{
            fontSize: "12px",
            height: "40px",
            width: { xs: "100%", md: "7rem" },
            backgroundColor: "#FF706F",
          }}
          endIcon={<FlipCameraAndroidIcon />}
          //   onClick={handleReset}
        >
          Reset
        </Button>
      </Grid>
    </>
  );
};

export default Incentives;
