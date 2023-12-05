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
import { handleSpecialNurseNote } from "../../config/ClinicalSlice";
import { toast } from "react-toastify";

const NursingNotes = () => {
  const dispatch = useDispatch();
  const { special_nursing_notes } = useSelector((state) => state.ClinicalSlice);
  const [value, setValue] = useState("");

  const handleAdd = () => {
    dispatch(handleSpecialNurseNote({ type: "add", title: value }));
    setValue("");
  };
  const handleRemove = () => {
    dispatch(handleSpecialNurseNote({ type: "remove" }));
  };

  return (
    <PatientHistoryBox>
      <Box className="head">{t("Nursing Notes")}</Box>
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
          <Box className="addNew">
            <Typography>{special_nursing_notes?.title}</Typography>
            <Wrapper>
              {/* <RemoveRedEyeIcon className="addIcons" /> */}
              <DeleteIcon className="addIcons" onClick={() => handleRemove()} />
            </Wrapper>
          </Box>
        </Box>
      </Box>
    </PatientHistoryBox>
  );
};

export default NursingNotes;
