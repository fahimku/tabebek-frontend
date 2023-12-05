import React from "react";
import { TableCell, TableRow } from "@mui/material";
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
import { TableTextField } from "../../../../../Inventory/styles";

const InsuranceServiceActiveTable = ({ type }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { insuranceActiveServicesList } = useSelector(
    (state) => state.InsuranceSlice
  );
  //   console.log(insuranceActiveServicesList);

  return (
    <>
      {insuranceActiveServicesList?.length !== 0 ? (
        <>
          <MuiTable headlist={serviceTitles}>
            {insuranceActiveServicesList?.map((item, index) => (
              <TableRow key={item?.id}>
                <TableCell>{item?.service_code}</TableCell>
                <TableCell>
                  <TableTextField
                    value={item?.other_code}
                    size="small"
                    onChange={(e) => {
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: "other_code",
                          newValue: e.target.value,
                          index,
                        })
                      );
                    }}
                  />
                </TableCell>
                <TableCell>{item?.service_description_english}</TableCell>
                <TableCell>{item?.service_type}</TableCell>
                <TableCell>{item?.classification}</TableCell>
                <TableCell>
                  <TableTextField
                    size="small"
                    value={item?.price}
                    onChange={(e) => {
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: "price",
                          newValue: e.target.value,
                          index,
                        })
                      );
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: "discount_amount",
                          newValue: (item?.discount / 100) * e.target.value,
                          index,
                        })
                      );
                    }}
                  />
                </TableCell>
                <TableCell>
                  <TableTextField
                    size="small"
                    value={item?.discount_amount}
                    onChange={(e) => {
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: "discount_amount",
                          newValue: e.target.value,
                          index,
                        })
                      );
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: "discount",
                          newValue: (e.target.value / item?.price) * 100,
                          index,
                        })
                      );
                    }}
                  />
                </TableCell>
                <TableCell>
                  <TableTextField
                    size="small"
                    value={item?.discount}
                    onChange={(e) => {
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: "discount",
                          newValue: e.target.value,
                          index,
                        })
                      );
                      dispatch(
                        HandleInsuranceActiveServicesList({
                          check: "discount_amount",
                          newValue: (e.target.value / 100) * item?.price,
                          index,
                        })
                      );
                    }}
                  />
                </TableCell>
                <TableCell
                  sx={{
                    color: (t) =>
                      item?.approval
                        ? t.palette.success.light
                        : t.palette.error.main,
                    fontWeight: "bold",
                  }}
                >
                  {item?.approval ? "Yes" : "No"}
                </TableCell>
                <TableCell align="center">
                  <MuiIcon
                    statusImage={
                      <DeleteIcon
                        onClick={() => {
                          dispatch(
                            HandleInsuranceActiveServicesList({
                              check: "delete",
                              actionId: item?.id,
                            })
                          );
                        }}
                      />
                    }
                  />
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
        <NoData value={t("active_insurance_services")} />
      )}
    </>
  );
};

export default InsuranceServiceActiveTable;

const serviceTitles = [
  "code",
  "other_code",
  "description",
  "type",
  "classification",
  "price",
  "discount_amount",
  "discoun%",
  "approval",
  "action",
];
