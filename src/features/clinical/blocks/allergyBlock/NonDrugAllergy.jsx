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
import { handleNonDrugAllergies } from "../../config/ClinicalSlice";
import { toast } from "react-toastify";

const NonDrugAllergy = () => {
  const dispatch = useDispatch();
  const { non_drug_allergy } = useSelector((state) => state.ClinicalSlice);
  const [value, setValue] = useState("");

  const handleAdd = () => {
    const index = non_drug_allergy?.findIndex((item) => value === item?.title);
    console.log(index);
    if (index === -1) {
      dispatch(handleNonDrugAllergies({ type: "add", title: value }));
      setValue("");
    } else {
      toast.warn("already added");
    }
  };
  const handleRemove = (deleteItem) => {
    dispatch(handleNonDrugAllergies({ type: "remove", title: deleteItem }));
  };

  return (
    <PatientHistoryBox>
      <Box className="head">{t("Non Drug Allergy")}</Box>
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
          {non_drug_allergy?.map((item) => (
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

export default NonDrugAllergy;
