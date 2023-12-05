import React, { useState } from "react";
import {
  Avatar,
  Box,
  Divider,
  Grid,
  ToggleButton,
  Typography,
} from "@material-ui/core";
import { t } from "i18next";
import MuiDialog from "../../../../components/form/MuiDialog";
import MuiToggle from "../../../../components/ui/MuiToggle";
import { AptCard, MedicalApprovalwrapper } from "../../styles";
import { Link } from "react-router-dom";

const Medications = () => {
  var arr = [];
  const [show, setShow] = useState("active");
  return (
    <>
      <AptCard>
        <Box className="titleWrapper">
          <Typography className="title">{t("Medications")}</Typography>
          <Box>
            <MuiToggle>
              <ToggleButton value="active" onClick={() => setShow("active")}>
                {t("Current")}
              </ToggleButton>
              <ToggleButton value="history" onClick={() => setShow("history")}>
                {t("History")}
              </ToggleButton>
            </MuiToggle>
          </Box>
        </Box>
        {show === "active" && (
          <Box className="ourterWrapper" sx={{ height: "15rem" }}>
            <Box className="listWrapper">
              {arr?.map((item) => (
                <Box className="aptCard">
                  <Box className="textWrapper">
                    <Typography className="text1">20 Oct' 20022</Typography>
                    <Typography className="text2">6:30 PM</Typography>
                  </Box>
                  <Divider orientation="vertical" />
                  <Box textAlign="center">
                    <Typography className="text2">Paediateric</Typography>
                    <Typography className="text1">JOHNSON.DAVE</Typography>
                  </Box>
                  <Divider orientation="vertical" />
                  <Box textAlign="center">
                    <Typography className="text2">Patient</Typography>
                    <Typography className="text1">JOHN WICK</Typography>
                  </Box>
                  <Divider orientation="vertical" />
                  <Box textAlign="center">
                    <Typography className="text2">Location</Typography>
                    <Typography className="text1">Saudia arabia</Typography>
                  </Box>
                  <Divider orientation="vertical" />
                  <Link to="#" className="see_more">
                    See more
                  </Link>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </AptCard>
      {show === "invoice" && <></>}
    </>
  );
};

export default Medications;
