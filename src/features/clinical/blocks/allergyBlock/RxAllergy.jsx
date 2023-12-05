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
import { handleRxAllergies } from "../../config/ClinicalSlice";
import { toast } from "react-toastify";

const RxAllergy = () => {
  const dispatch = useDispatch();
  const { rx_allergy } = useSelector((state) => state.ClinicalSlice);
  const [value, setValue] = useState("");

  const handleAdd = () => {
    const index = rx_allergy?.findIndex((item) => value === item?.title);
    console.log(index)
    if (index === -1) {
      dispatch(handleRxAllergies({ type: "add", title: value }));
      setValue("");
    } else {
      toast.warn("already added");
    }
  };
  const handleRemove = (deleteItem) => {
    dispatch(handleRxAllergies({ type: "remove", title: deleteItem }));
  };

  return (
    <PatientHistoryBox>
      <Box className="head">{t("RX Allergies")}</Box>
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
          {rx_allergy?.map((item) => (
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

export default RxAllergy;
