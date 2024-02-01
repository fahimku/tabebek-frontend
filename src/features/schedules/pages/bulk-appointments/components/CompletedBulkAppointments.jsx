import { Box, Grid, TableCell, TableRow } from "@mui/material";
import { t } from "i18next";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import MuiTextField from "../../../../../components/form/MuiTextField";
import MuiTable from "../../../../../components/ui/MuiTable";
import NoData from "../../../../../components/ui/NoData";
import MuiIcon from "../../../../../components/ui/MuiIcon";
import MuiSubmitBtn from "../../../../../components/form/MuiSubmitBtn";
import MuiDatePicker from "../../../../../components/form/MuiDatePicker";
import MuiPagination from "../../../../../components/form/MuiPagination";
import AddUpdateBulkAppointmentModal from "./AddUpdateBulkAppointmentModal";
import RemoveRedEyeIcon from "@mui/icons-material/RemoveRedEye";
import {
  BulkSlotTime,
  CreateBulkAppointment,
  GetBulkAppoinment,
  GetBulkBusinessUnit,
  GetBulkSpecialitySubSp,
  ViewBulkAppointment,
} from "../config/BulkAppointmentApi";
import ViewBulkCompletedModal from "./ViewBulkCompletedModal";
import { getDateFormate, getToday } from "../../../../../constants/helper";

// NOT IS USE

const CompletedBulkAppointments = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, watch } = useForm({
    defaultValues: {
      start_point: 0,
      limit: 10,
      search: "",
      approval_number: "",
      status: "Completed",
      start_date: getToday(),
      end_date: getToday(),
      invoice_number: "",
    },
  });
  const { bulkAppoinmentList } = useSelector(
    (state) => state.BulkAppointmentSlice
  );
  const { userData } = useSelector((state) => state.AuthSlice);
  // console.log(bulkAppoinmentList)

  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  useEffect(() => {
    const body = {
      start_point: page1,
      limit: rowsPerPage1,
      search: "",
      approval_number: "",
      status: "Completed",
      start_date:
        getDateFormate(watch("start_date")) || getDateFormate(getToday()),
      end_date: getDateFormate(watch("end_date")) || getDateFormate(getToday()),
      invoice_number: "",
    };
    dispatch(GetBulkAppoinment(body));
  }, [page1, rowsPerPage1]);

  const handleFilter = (data) => {
    setPage1(0);
    setRowsPerPage1(10);
    data.start_point = page1;
    data.limit = rowsPerPage1;
    data.start_date = getDateFormate(watch("start_date"));
    data.end_date = getDateFormate(watch("end_date"));
    data.status = "Completed";
    dispatch(GetBulkAppoinment(data));
  };

  const handlePendingApt = (id) => {
    dispatch(CreateBulkAppointment(id)).then(() => {
      dispatch(GetBulkBusinessUnit(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buData = data[0]?.id;
          dispatch(GetBulkSpecialitySubSp(data[0]?.id))
            .unwrap()
            .then(({ data: { data } }) => {
              dispatch(
                BulkSlotTime({
                  business_unit_id: buData,
                  date: getDateFormate(getToday()),
                  staff_id: data[0]?.sub_specialities[0]?.doctorInfo[0],
                  duration: 30,
                })
              );
            });
        });
      setShow(true);
    });
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        marginTop={0}
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleFilter(data))}
      >
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="search"
            label={t("search by name/MRN")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="invoice_number"
            label={t("invoice no")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="approval_number"
            label={t("approval no")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiDatePicker
            name="start_date"
            label={t("start_date")}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiDatePicker
            name="end_date"
            label={t("End Date")}
            inputFormat="dd-MM-yyyy"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiSubmitBtn text={t("filter")} />
        </Grid>
      </Grid>
      <Box mt={3}>
        {bulkAppoinmentList.total_rows !== 0 ? (
          <>
            <MuiTable headlist={tableHead}>
              {bulkAppoinmentList?.data?.map((item) => (
                <TableRow key={item?.id}>
                  <TableCell>{item?.invoice_number}</TableCell>
                  <TableCell>{item?.approval_number}</TableCell>
                  <TableCell>{item?.bulk_date}</TableCell>
                  <TableCell>{item?.name}</TableCell>
                  <TableCell>{item?.patient_mrn}</TableCell>
                  <TableCell>{item?.service_code}</TableCell>
                  <TableCell>{item?.service_description_english}</TableCell>
                  <TableCell>{item?.no_of_session}</TableCell>
                  <TableCell>{item?.quantity}</TableCell>
                  <TableCell align="center">
                    <MuiIcon
                      statusImage={
                        <RemoveRedEyeIcon
                          onClick={() => {
                            dispatch(ViewBulkAppointment(item?.id)).then(() => {
                              setShow1(true);
                            });
                          }}
                        />
                      }
                    />
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t("appointments per page")}
              count={bulkAppoinmentList.total_rows}
            />
          </>
        ) : (
          <NoData value={t("appointments")} />
        )}
      </Box>
      <AddUpdateBulkAppointmentModal open={show} close={() => setShow(false)} />
      <ViewBulkCompletedModal open={show1} close={() => setShow1(false)} />
    </>
  );
};

export default CompletedBulkAppointments;

const tableHead = [
  "invoice no",
  "approval no",
  "date",
  "patient name",
  "patient mrn",
  "code",
  "description",
  "No. Of Sessions",
  "qty",
  "action",
];
