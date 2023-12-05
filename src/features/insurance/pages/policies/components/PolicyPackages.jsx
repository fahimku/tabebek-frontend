import React, { useState } from "react";
import { Grid, TableCell, TableRow } from "@mui/material";
import { t } from "i18next";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import MuiSubmitBtn from "../../../../../components/form/MuiSubmitBtn";
import MuiTextField from "../../../../../components/form/MuiTextField";
import NoData from "../../../../../components/ui/NoData";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  HeadTitle,
  TitleWrapper,
} from "../../../../../services/shared/sharedStyle";
import MuiTable from "../../../../../components/ui/MuiTable";
import { HandlePolicyPaclages } from "../config/PolicySlice";
import MuiIcon from "../../../../../components/ui/MuiIcon";
import PolicyPackagesModal from "./utils/PolicyPackagesModal";
import { PolicyAllPackages } from "../config/PolicyApi";

const PolicyPackages = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { selectedPolicyPackagesList, singlePolicy } = useSelector(
    (state) => state.PolicySlice
  );

  const [open, setOpen] = useState(false);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  const body = {
    id: id || singlePolicy?.id,
    obj: {
      classification_id: {},
      sub_classification_id: {},
      search: "",
      start_point: page1,
      limit: rowsPerPage1,
      service_type_id: {},
    },
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t("")}</HeadTitle>
        <MuiSubmitBtn
          text={t("select_package")}
          onClick={() => {
            if (id || singlePolicy?.id) {
              dispatch(PolicyAllPackages(body));
            }
            setOpen(true);
          }}
        />
        <PolicyPackagesModal
          title="select_packages"
          open={open}
          close={() => setOpen(false)}
        />
      </TitleWrapper>
      <Grid
        container
        spacing={2}
        marginTop
        marginBottom
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => console.log(data))}
      >
        <Grid item xs={6} md={4}>
          <MuiTextField
            name="search"
            label={t("search")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={4}>
          <MuiTextField
            name="search"
            label={t("corporate_type")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={2}>
          <MuiSubmitBtn text={t("filter")} />
        </Grid>
      </Grid>
      {selectedPolicyPackagesList?.length !== 0 ? (
        <>
          <MuiTable headlist={Titles}>
            {selectedPolicyPackagesList?.map((item, index) => (
              <TableRow key={item?.id}>
                <TableCell>{item?.service_code}</TableCell>
                <TableCell>{item?.other_code}</TableCell>
                <TableCell>{item?.service_description_english}</TableCell>
                <TableCell>{item?.service_type}</TableCell>
                <TableCell>{item?.classification}</TableCell>
                <TableCell>{item?.net_amount}</TableCell>
                <TableCell>{item?.discount_amount}</TableCell>
                <TableCell>{item?.discount}</TableCell>
                <TableCell>{item?.approval}</TableCell>
                <TableCell align="center">
                  <MuiIcon
                    statusImage={
                      <DeleteIcon
                        onClick={() => {
                          dispatch(
                            HandlePolicyPaclages({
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
              count={selectedPolicyPackagesList?.length}
            /> */}
        </>
      ) : (
        <NoData value={t("active_insurance_services")} />
      )}
    </>
  );
};

export default PolicyPackages;
const Titles = [
  "service_code",
  "other_code",
  "service_description",
  "service_type",
  "classification",
  "price",
  "discount_amount",
  "discoun%",
  "approval",
  "action",
];
