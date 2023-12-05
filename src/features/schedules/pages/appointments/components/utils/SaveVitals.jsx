import { TableCell, TableRow, TextField } from "@mui/material";
import { Box } from "@mui/system";
import { t } from "i18next";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import MuiSubmitBtn from "../../../../../../components/form/MuiSubmitBtn";
import MuiTextField from "../../../../../../components/form/MuiTextField";
import MuiTable from "../../../../../../components/ui/MuiTable";
import { handleVitals } from "../../config/AppointmentSlice";

const SaveVitals = () => {
  const dispatch = useDispatch();
  const { vitalList, vitalDateList } = useSelector(
    (state) => state?.AppointmentSlice
  );

  const handleSave = () => {
    dispatch(
      handleVitals({
        check: "save",
      })
    );
  };

  return (
    <>
      <MuiTable headlist={vitalDateList}>
        {vitalList?.map((item, index) => (
          <TableRow key={index}>
            <TableCell
              sx={{
                minWidth: "9rem",
              }}
            >
              {item?.label}
            </TableCell>
            <TableCell
              sx={{
                minWidth: "9rem",
              }}
            >
              <TextField
                size="small"
                value={item?.inputValue}
                onChange={(e) =>
                  dispatch(
                    handleVitals({
                      check: "input",
                      value: e.target.value,
                      index,
                    })
                  )
                }
                label=""
                sx={{
                  width: "6rem",
                  "& .MuiOutlinedInput-root": {
                    height: "30px !important",
                  },
                }}
              />
            </TableCell>
            {item?.vitalsArr?.map((vital) => (
              <TableCell
                sx={{
                  minWidth: "9rem",
                }}
              >
                {vital}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </MuiTable>
      <Box
        sx={{
          marginTop: "1rem",
          width: "100%",
          textAlign: "right",
        }}
      >
        <MuiSubmitBtn type="button" text="Save" onClick={() => handleSave()} />
      </Box>
    </>
  );
};

export default SaveVitals;
