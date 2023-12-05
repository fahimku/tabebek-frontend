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
import { handlePastSurgicalHistory } from "../../config/ClinicalSlice";
import { toast } from "react-toastify";

const PastSurgicalHistory = () => {
  const dispatch = useDispatch();
  const { past_surgical_history } = useSelector((state) => state.ClinicalSlice);
  const [value, setValue] = useState("");

  const handleAdd = () => {
    const index = past_surgical_history?.findIndex(
      (item) => value === item?.title
    );
    if (value !== "") {
      if (index === -1) {
        dispatch(handlePastSurgicalHistory({ type: "add", title: value }));
        setValue("");
      } else {
        toast.warn("already added");
      }
    } else {
      toast.warn("should not be empty");
    }
  };
  const handleRemove = (deleteItem) => {
    dispatch(handlePastSurgicalHistory({ type: "remove", title: deleteItem }));
  };

  return (
    <PatientHistoryBox>
      <Box className="head">{t("Past Surgical History")}</Box>
      <Box className="body">
        <MuiTextField
          name="search"
          label={t("search")}
          inputValue={value}
          changehandler={(newValue) => setValue(newValue)}
        >
          <IconButton aria-label="icon" onClick={() => handleAdd()} edge="end">
            <AddIcon />
          </IconButton>
        </MuiTextField>
        <Box className="ListWrapper">
          {past_surgical_history?.map((item) => (
            <Box className="addNew">
              <Typography>{item?.title}</Typography>
              <Wrapper>
                {/* <RemoveRedEyeIcon className="addIcons" /> */}
                <DeleteIcon
                  className="addIcons"
                  onClick={() => handleRemove(item?.title)}
                />
              </Wrapper>
            </Box>
          ))}
        </Box>
      </Box>
    </PatientHistoryBox>
  );
};

export default PastSurgicalHistory;
