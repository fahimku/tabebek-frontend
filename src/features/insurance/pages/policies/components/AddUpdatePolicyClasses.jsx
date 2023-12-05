import React, { useEffect, useState } from "react";
import {
  Box,
  Grid,
  TableCell,
  TableRow,
  ToggleButton,
  Typography,
} from "@mui/material";
import { t } from "i18next";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import MuiSubmitBtn from "../../../../../components/form/MuiSubmitBtn";
import MuiTextField from "../../../../../components/form/MuiTextField";
import {
  HeadTitle,
  TitleWrapper,
} from "../../../../../services/shared/sharedStyle";
import MuiAutoComplete from "../../../../../components/form/MuiAutoComplete";

import MuiToggle from "../../../../../components/ui/MuiToggle";
import {
  AddPolicyClass,
  DeletePolicyClass,
  GetInsuranceClasses,
  GetPolicyclasses,
  UpdatePolicyClass,
  ViewPolicyClass,
} from "../config/PolicyApi";
import PolicyServices from "./PolicyServices";
import PolicyPackages from "./PolicyPackages";
import MuiPagination from "../../../../../components/form/MuiPagination";
import MuiTable from "../../../../../components/ui/MuiTable";
import NoData from "../../../../../components/ui/NoData";
import MuiIcon from "../../../../../components/ui/MuiIcon";
import DeleteIcon from "@mui/icons-material/Delete";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import MuiModal from "../../../../../components/ui/MuiModal";
import { toast } from "react-toastify";
import {
  HandlePolicyPaclages,
  HandlePolicyServices,
} from "../config/PolicySlice";

const AddUpdatePolicyClasses = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      code: "",
      policy_holder_name: "",
      policy_number: "",
      start_date: "",
      expiry_date: "",
      certificate_number: "",
      free_folowup_days: "",
      free_folowup_days_dental: "",
      contact_persion: "",
      credit_limit: "",
      address: "",
      insurance_company_id: "",
      coinsurance_by_id: "",
      deductible_by_id: "",
    },
  });
  const {
    creditorCompaniesList,
    singlePolicy,
    insuranceClassesList,
    selectedPolicyServicesList,
    selectedPolicyPackagesList,
    policyClassList,
  } = useSelector((state) => state.PolicySlice);
  // console.log(insuranceClassesList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [check, setCheck] = useState(0);
  const [actionId, setActionId] = useState("");
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    policy_id: id || singlePolicy?.id,
  };
  // console.log(singlePolicy);

  useEffect(() => {
    dispatch(GetPolicyclasses(body));
  }, [page1, rowsPerPage1]);

  useEffect(() => {
    dispatch(HandlePolicyServices({ check: "empty" }));
    dispatch(HandlePolicyPaclages({ check: "empty" }));
    if (id || singlePolicy?.id) {
      dispatch(GetInsuranceClasses(id || singlePolicy?.id));
    }
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeletePolicyClass(actionId)).then(() => {
        dispatch(GetPolicyclasses(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleEditClass = (selectedClass) => {
    dispatch(ViewPolicyClass(selectedClass))
      .unwrap()
      .then(({ data: { data } }) => {
        // console.log(data);
        setValue("class_id", data?.class_id);
        setValue("approval_limit", data?.approval_limit);
        setValue("coinsurance_patient_share", data?.coinsurance_patient_share);
        setValue(
          "pharmacy_coinsurance_maximum",
          data?.pharmacy_coinsurance_maximum
        );
        setValue("coinsurance_maximum", data?.coinsurance_maximum);
        setValue("pharmacy_approval_limit", data?.pharmacy_approval_limit);
        setValue("pharmacy_co_insurance", data?.pharmacy_coinsurance);
        setValue("coinsurance_by_id", data?.coinsurance_by_id);
        setValue("deductible_by_id", data?.deductible_by_id);
      });
  };

  const handleAddUpdatePolicyClass = (data) => {
    let arr1 = [];
    let arr2 = [];
    selectedPolicyServicesList.map((item) => {
      arr1.push(item?.id);
    });
    selectedPolicyPackagesList.map((item) => {
      arr2.push(item?.id);
    });
    const body = {
      id: actionId,
      classObj: {
        policy_id: id || singlePolicy?.id,
        approval_limit: data?.approval_limit,
        coinsurance_patient_share: data?.coinsurance_patient_share,
        coinsurance_maximum: data?.coinsurance_maximum,
        pharmacy_approval_limit: data?.pharmacy_approval_limit,
        pharmacy_coinsurance: data?.pharmacy_co_insurance,
        pharmacy_coinsurance_maximum: data?.pharmacy_coinsurance_maximum,
        class_id: data?.class_id,
        coinsurance_by_id: data?.coinsurance_by_id,
        services: arr1,
        packages: arr2,
      },
    };
    // console.log(body)
    if (actionId) {
      dispatch(UpdatePolicyClass(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            handleReset();
          }
        });
    } else {
      dispatch(AddPolicyClass(body.classObj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            handleReset();
          }
        });
    }
  };

  const handleReset = () => {
    dispatch(HandlePolicyServices({ check: "empty" }));
    dispatch(HandlePolicyPaclages({ check: "empty" }));
    setActionId("");
    reset();
    const body1 = {
      start_point: page1,
      limit: rowsPerPage1,
      policy_id: id || singlePolicy?.id,
    };
    dispatch(GetPolicyclasses(body1));
  };

  return (
    <>
      <Box
        component="form"
        noValidate
        onSubmit={handleSubmit(handleAddUpdatePolicyClass)}
        onReset={() => handleReset()}
      >
        <Grid container spacing={2} marginTop>
          <Grid item xs={12} md={8}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TitleWrapper>
                  <HeadTitle>{t("benefits_of_classes")}</HeadTitle>
                </TitleWrapper>
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="class_id"
                  label={t("class")}
                  disableClearable={true}
                  isRequired={true}
                  list={insuranceClassesList}
                  getOptionLabel={(option) => option.class || ""}
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              {/* <Grid item xs={12} md={3}>
                <MuiTextField
                  name="policy_code"
                  label={t("policy_code")}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid> */}
              <Grid item xs={12} md={3}>
                <MuiTextField
                  name="approval_limit"
                  label={t("approval_limit")}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  name="coinsurance_patient_share"
                  label={t("co_insurance_patient_share(%)")}
                  isRequired={true}
                  type="number"
                  changehandler={(newValue) => {
                    if (newValue >= 0 && newValue <= 100) {
                      setValue("coinsurance_patient_share", newValue);
                    } else {
                      setValue("");
                      toast.warn("please add upto 100");
                    }
                  }}
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  isRequired={true}
                  name="coinsurance_maximum"
                  label={t("co_insurance_max")}
                  type="number"
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  name="pharmacy_approval_limit"
                  label={t("pharmacy_approval_limit")}
                  type="number"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  name="pharmacy_co_insurance"
                  label={t("pharmacy_co_insurance(%)")}
                  isRequired={false}
                  type="number"
                  changehandler={(newValue) => {
                    if (newValue >= 0 && newValue <= 100) {
                      setValue("pharmacy_co_insurance", newValue);
                    } else {
                      setValue("pharmacy_co_insurance", "");
                      toast.warn("please add upto 100");
                    }
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiTextField
                  name="pharmacy_coinsurance_maximum"
                  label={t("pharmacy_co_insurance_max")}
                  type="number"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <MuiAutoComplete
                  name="coinsurance_by_id"
                  label={t("co_insurance_by")}
                  disableClearable={true}
                  list={creditorCompaniesList}
                  getOptionLabel={(option) => option.name || ""}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} md={4}>
            {policyClassList?.total_rows !== 0 ? (
              <>
                <MuiTable headlist={tableHeadList}>
                  {policyClassList?.data?.map((item) => (
                    <TableRow key={item?.id}>
                      <TableCell>{item?.class}</TableCell>
                      <TableCell align="center">
                        <MuiIcon
                          statusImage={
                            <BorderColorIcon
                              onClick={() => {
                                setActionId(item?.id);
                                handleEditClass(item?.id);
                              }}
                            />
                          }
                        />
                        <MuiIcon
                          statusImage={
                            <DeleteIcon
                              onClick={() => {
                                setActionId(item?.id);
                                setOpenDelete(true);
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
                  label={t("classes per page")}
                  count={policyClassList?.total_rows}
                />
              </>
            ) : (
              <NoData value={t("classes")} />
            )}
          </Grid>
        </Grid>
        <Box marginY={3}>
          <MuiToggle>
            <ToggleButton value="active" onClick={() => setCheck(0)}>
              {t("services")}
              <sub>{`(${selectedPolicyServicesList?.length})`}</sub>
            </ToggleButton>
            <ToggleButton value="packages" onClick={() => setCheck(1)}>
              {t("packages")}
              <sub>{`(0)`}</sub>
            </ToggleButton>
            <ToggleButton value="medicines" onClick={() => setCheck(2)}>
              {t("medicines")}
              <sub>{`(0)`}</sub>
            </ToggleButton>
          </MuiToggle>
          {check === 0 ? <PolicyServices /> : null}
          {check === 1 ? <PolicyPackages /> : null}
          {check === 2 ? <>medicine</> : null}
        </Box>
        <Box textAlign="right">
          <MuiSubmitBtn text={actionId ? t("update_class") : t("add_class")} />
          <MuiSubmitBtn type="reset" text={t("reset")} bgColor="#FF706F" />
        </Box>
      </Box>
      <MuiModal
        size="xs"
        open={openDelete}
        close={() => setOpenDelete(false)}
        isdelete={setIsConfirm}
      >
        <Typography align="center">{t("delete_confirmation_msg")}</Typography>
      </MuiModal>
    </>
  );
};

export default AddUpdatePolicyClasses;

const tableHeadList = ["class", "action"];
