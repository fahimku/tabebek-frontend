import { Box, IconButton, Typography } from "@mui/material";
import { t } from "i18next";
import React, { useState } from "react";
import MuiTextField from "../../../../components/form/MuiTextField";
import { Wrapper } from "../../../../services/shared/sharedStyle";
import { PatientHistoryBox } from "../../styles";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import { useDispatch, useSelector } from "react-redux";
import { handleHpiRemarks } from "../../config/ClinicalSlice";
import { toast } from "react-toastify";

const HpiRemarks = () => {
  const dispatch = useDispatch();
  const { hpi_remarks } = useSelector((state) => state.ClinicalSlice);
  const [value, setValue] = useState("");

  const handleAdd = () => {
    dispatch(handleHpiRemarks({ type: "add", title: value }));
    setValue("");
  };
  const handleRemove = () => {
    dispatch(handleHpiRemarks({ type: "remove" }));
  };

  return (
    <PatientHistoryBox>
      <Box className="head">{t("HPI Notes")}</Box>
      <Box className="body">
        <MuiTextField
          name="search"
          label={t("add note")}
          rows="3"
          multiline={true}
          inputValue={value}
          changehandler={(newValue) => setValue(newValue)}
        >
          <IconButton aria-label="icon" onClick={() => handleAdd()} edge="end">
            <AddIcon />
          </IconButton>
        </MuiTextField>
        <Box className="ListWrapper">
          {hpi_remarks?.title && (
            <Box className="addNew">
              <Typography>{hpi_remarks?.title}</Typography>
              <Wrapper>
                {/* <RemoveRedEyeIcon className="addIcons" /> */}
                <DeleteIcon
                  className="addIcons"
                  onClick={() => handleRemove()}
                />
              </Wrapper>
            </Box>
          )}
        </Box>
      </Box>
    </PatientHistoryBox>
  );
};

export default HpiRemarks;
