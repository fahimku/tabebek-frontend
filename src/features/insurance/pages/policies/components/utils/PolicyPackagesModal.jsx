import React, { useEffect, useState } from "react";
import MuiSideModal from "../../../../../../components/ui/MuiSideModal";
import AddBoxIcon from "@mui/icons-material/AddBox";
import { Grid, TableCell, TableRow } from "@mui/material";
import { t } from "i18next";
import MuiTextField from "../../../../../../components/form/MuiTextField";
import MuiAutoComplete from "../../../../../../components/form/MuiAutoComplete";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import {
  BUServiceClassification,
  BUServiceSubClassification,
  SharedServiceTable,
} from "../../../../../Inventory/pages/services/config/ServicesApi";
import MuiSubmitBtn from "../../../../../../components/form/MuiSubmitBtn";
import NoData from "../../../../../../components/ui/NoData";
import MuiPagination from "../../../../../../components/form/MuiPagination";
import MuiTable from "../../../../../../components/ui/MuiTable";
import { SvgIconStyle } from "../../../../../../services/shared/sharedStyle";
import { useParams } from "react-router-dom";
import { HandlePolicyPaclages } from "../../config/PolicySlice";

const PolicyPackagesModal = ({ type, title, open, close }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const {
    serviceClassificationList,
    serviceSubClassificationList,
    sharedServiceTableList,
  } = useSelector((state) => state.ServiceSlice);
  const { allPackagesList } = useSelector((state) => state.PolicySlice);
  // console.log(allPackagesList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  const handleFilter = (data) => {
    // const body = {
    //   classification_id: data?.classification_id,
    //   sub_classification_id: data?.sub_classification_id,
    //   search: data?.search,
    //   start_point: page1,
    //   limit: rowsPerPage1,
    //   group_id: "",
    // };
    // dispatch(SharedServiceTable(body));
  };

  return (
    <MuiSideModal title={title} open={open} close={close}>
      <Grid
        container
        spacing={2}
        marginTop
        component="form"
        noValidate
        onSubmit={handleSubmit(handleFilter)}
        //   onReset={() => handleReset()}
      >
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="search"
            label={t("search")}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="classification_id"
            label={t("classification")}
            control={control}
            list={serviceClassificationList}
            getOptionLabel={(option) => option.name || ""}
            changehandler={(data) => {
              setValue("sub_classification_id", {});
              dispatch(BUServiceSubClassification(data?.id));
            }}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="sub_classification_id"
            label={t("sub_classification")}
            control={control}
            list={serviceSubClassificationList}
            getOptionLabel={(option) => option.name || ""}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} align="right">
          <MuiSubmitBtn text={t("filters")} />
        </Grid>
        <Grid item xs={12}>
          {allPackagesList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={Titles}>
                {allPackagesList?.data?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.service_code}</TableCell>
                    <TableCell>{item?.service_description_english}</TableCell>
                    <TableCell>{item?.service_type}</TableCell>
                    <TableCell>{item?.price}</TableCell>
                    <TableCell align="center">
                      <AddBoxIcon
                        sx={SvgIconStyle}
                        onClick={() =>
                          dispatch(
                            HandlePolicyPaclages({
                              check: "add",
                              item,
                            })
                          )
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
                label={t("services_per_page")}
                count={allPackagesList?.total_rows}
              />
            </>
          ) : (
            <NoData value={t("services")} />
          )}
        </Grid>
      </Grid>
    </MuiSideModal>
  );
};

export default PolicyPackagesModal;

const Titles = [
  "service_code",
  "service_description",
  "service_type",
  "net_price",
  "action",
];
