import React from "react";
import { TableCell, TableRow, TextField } from "@mui/material";
import { t } from "i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import DeleteIcon from "@mui/icons-material/Delete";
import MuiIcon from "../../../../../../components/ui/MuiIcon";
import MuiTable from "../../../../../../components/ui/MuiTable";
// import MuiPagination from "../../../../../../components/form/MuiPagination";
import NoData from "../../../../../../components/ui/NoData";
import { HandleInsuranceActiveServicesList } from "../../config/InsuranceSlice";

const PolicyClassesTable = ({ type }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { insuranceActiveServicesList } = useSelector(
    (state) => state.InsuranceSlice
  );
  //   console.log(insuranceActiveServicesList);

  return (
    <div>
      {insuranceActiveServicesList?.length !== 0 ? (
        <>
          <MuiTable headlist={serviceTitles}>
            {insuranceActiveServicesList?.map((item, index) => (
              <TableRow key={item?.id}>
                <TableCell></TableCell>
                <TableCell align="center">
                  <MuiIcon statusImage={<DeleteIcon />} />
                </TableCell>
              </TableRow>
            ))}
          </MuiTable>
          {/* <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
            label={t("services_per_page")}
            count={insuranceActiveServicesList?.length}
          /> */}
        </>
      ) : (
        <NoData value={t("classes")} />
      )}
    </div>
  );
};

export default PolicyClassesTable;

const serviceTitles = ["class", "action"];
