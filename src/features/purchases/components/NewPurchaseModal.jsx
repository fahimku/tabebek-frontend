import { Grid, TableCell, TableRow } from "@mui/material";
import { t } from "i18next";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import MuiCheckBox from "../../../components/form/MuiCheckBox";
import MuiDialog from "../../../components/form/MuiDialog";
import MuiSubmitBtn from "../../../components/form/MuiSubmitBtn";
import MuiTextField from "../../../components/form/MuiTextField";
import MuiTable from "../../../components/ui/MuiTable";
import NoData from "../../../components/ui/NoData";
import { GetPendingApr, PendingAprStatus } from "../config/ApprovalApi";
import { handlePendingApprovals } from "../config/ApprovalSlice";

let today = new Date().toLocaleDateString();

const NewPurchaseModal = ({ open, close }) => {
  const dispatch = useDispatch();
  const { singlePendingApr } = useSelector((state) => state.ApprovalSlice);
  const {
    appointment_date,
    doctor_name,
    insurance_company,
    patient_name,
    serviceList,
  } = singlePendingApr;

  const handleSubmitPending = () => {
    var arr = [];
    serviceList?.map((item) => {
      if (item?.checkbox_status) {
        arr.push(item);
      }
    });

    dispatch(
      PendingAprStatus({
        serviceList: arr,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            GetPendingApr({
              start_point: 0,
              limit: 10,
              start_date: today,
              end_date: today,
              search: "",
            })
          );
          close();
        }
      });
  };

  return (
    <MuiDialog open={open} close={close} title={t("services")} size="md">
      <Grid container spacing={1} marginTop>
        <Grid item xs={12} md={3}>
          <MuiTextField
            disabled={true}
            label={t("patient name")}
            inputValue={patient_name}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            disabled={true}
            label={t("company/Policy no.")}
            inputValue={insurance_company}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            disabled={true}
            label={t("invoice date")}
            inputValue={appointment_date}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            disabled={true}
            label={t("doctor")}
            inputValue={doctor_name}
          />
        </Grid>
        <Grid item xs={12}>
          {singlePendingApr?.serviceList?.length !== 0 ? (
            <>
              <MuiTable headlist={titles}>
                {serviceList?.map((item, index) => {
                  return (
                    <TableRow key={item?.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell align="center">
                        <MuiCheckBox
                          value={item?.checkbox_status}
                          changehandler={(newValue) => {
                            dispatch(
                              handlePendingApprovals({
                                selectedIndex: index,
                                value: newValue,
                              })
                            );
                          }}
                        />
                      </TableCell>
                      <TableCell>{item?.service_code}</TableCell>
                      <TableCell>{item?.service_description_english}</TableCell>
                      <TableCell>{item?.quantity}</TableCell>
                      <TableCell>{item?.unit_price}</TableCell>
                      <TableCell>{item?.gross_amount}</TableCell>
                      <TableCell>{item?.discount_amount}</TableCell>
                      <TableCell>{item?.vat_amount}</TableCell>
                      <TableCell>{item?.net_amount}</TableCell>
                    </TableRow>
                  );
                })}
              </MuiTable>
            </>
          ) : (
            <NoData value={t("services")} />
          )}
        </Grid>
        <Grid item xs={12} align="right">
          <MuiSubmitBtn
            type="button"
            text="save"
            onClick={() => handleSubmitPending()}
          />
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default NewPurchaseModal;
const titles = [
  "no",
  "Action",
  "Code",
  "description",
  "qty",
  "unit price",
  "gross",
  "disc. amt.",
  "vat amount",
  "net amount",
];
