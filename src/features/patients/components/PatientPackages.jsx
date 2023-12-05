import { Box, TableCell, TableRow } from "@mui/material";
import { t } from "i18next";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import MuiPagination from "../../../components/form/MuiPagination";
import MuiTable from "../../../components/ui/MuiTable";
import NoData from "../../../components/ui/NoData";
import { getToday } from "../../../constants/helper";
import { PatientPackagesApi } from "../config/PatientApi";
// import UcafModal from "../utils/UcafModal";

const PatientPackages = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { control, watch } = useForm({
    defaultValues: {
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { patientPackagesList } = useSelector((state) => state.PatientSlice);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  const body = {
    patient_id: id,
    start_point: page1,
    limit: rowsPerPage1,
    start_date: "",
    end_date: "",
    search: "",
    package_type: "",
  };

  useEffect(() => {
    dispatch(PatientPackagesApi(body));
  }, [page1, rowsPerPage1]);

  const handleFilter = () => {
    // const body = {
    //   patient_id: id,
    //   start_date:
    //     getDateFormate(watch("start_date")) || getDateFormate(getToday()),
    //   end_date: getDateFormate(watch("end_date")) || getDateFormate(getToday()),
    // };
    // dispatch(PatientFinantialInfo(body));
  };

  return (
    <>
      <Box mt={3}>
        {patientPackagesList?.total_rows !== 0 ? (
          <>
            <MuiTable headlist={Titles}>
              {patientPackagesList?.data?.map((item, index) => (
                <TableRow key={item?.id}>
                  <TableCell>{item?.purchased_date}</TableCell>
                  <TableCell>{item?.invoice_number}</TableCell>
                  <TableCell>{item?.service_code}</TableCell>
                  <TableCell>{item?.quantity}</TableCell>
                  <TableCell>{item?.consumed_qty}</TableCell>
                  <TableCell>{item?.next_appointment_date}</TableCell>
                  <TableCell>{item?.last_appointment_date}</TableCell>
                  <TableCell></TableCell>
                </TableRow>
              ))}
            </MuiTable>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t("packages per page")}
              count={patientPackagesList?.total_rows}
            />
          </>
        ) : (
          <NoData value={t("packages")} />
        )}
      </Box>
    </>
  );
};

export default PatientPackages;

const Titles = [
  "date",
  "invoice no.",
  "service/package",
  "qty",
  "consumed qty",
  "next appt. date",
  "last appt. date",
  "action",
];
