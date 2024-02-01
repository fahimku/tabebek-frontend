import React, { useEffect, useState } from "react";
import { Grid, TableCell, TableRow } from "@mui/material";
import { t } from "i18next";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import MuiAutoComplete from "../../../../../components/form/MuiAutoComplete";
import MuiSubmitBtn from "../../../../../components/form/MuiSubmitBtn";
import MuiTextField from "../../../../../components/form/MuiTextField";
import {
  HeadTitle,
  TitleWrapper,
} from "../../../../../services/shared/sharedStyle";
import {
  AddSharedPackages,
  SharedPackageTable,
  ViewSingleSharedPackage,
  UpdateSharedPackage,
} from "../config/PackagesApi";
import { useNavigate, useParams } from "react-router-dom";
import {
  handlePackageClone,
  handleSharedPackageStatus,
} from "../config/PackagesSlice";
import MuiPagination from "../../../../../components/form/MuiPagination";
import MuiTable from "../../../../../components/ui/MuiTable";
import NoData from "../../../../../components/ui/NoData";
import {
  GetSharedOtherBusinessUnit,
  SharedBUClassification,
  SharedBUSubClassification,
  BUServiceClassification,
  BUServiceSubClassification,
} from "../../services/config/ServicesApi";
import MuiCheckBox from "../../../../../components/form/MuiCheckBox";
import { toast } from "react-toastify";
import GoBack from "../../../../../components/ui/GoBack";

const AddUpdateSharedPackages = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const {
    serviceClassificationList,
    serviceSubClassificationList,
    sharedOtherBusinessUnitList,
    sharedClassficationList,
    sharedSubClassficationList,
  } = useSelector((state) => state.ServiceSlice);
  const { isPackageClone, sharedPackageTableList } = useSelector(
    (state) => state.PackagesSlice
  );
  // console.log(sharedPackageTableList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [allSelected, setAllSelected] = useState(false);

  const body = {
    classification_id: watch("classification_id"),
    sub_classification_id: watch("sub_classification_id"),
    search: watch("search"),
    start_point: page1,
    limit: rowsPerPage1,
    group_id: id || isPackageClone,
  };

  useEffect(() => {
    dispatch(GetSharedOtherBusinessUnit());
    dispatch(BUServiceClassification());
    dispatch(SharedPackageTable(body));
    if (id || isPackageClone) {
      dispatch(ViewSingleSharedPackage(id || isPackageClone))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue("shared_business_unit", data?.business_unit_id);
          setValue("shared_classification_id", data?.classification_id);
          setValue("shared_sub_classification_id", data?.sub_classification_id);
          setValue("group_name", data?.group_name);
        });
    }
  }, [page1, rowsPerPage1]);

  const handleSharedService = (data) => {
    let arr = [];
    sharedPackageTableList?.data?.map((item) => {
      if (item.status === true) {
        arr.push(item.id);
      }
    });
    const body = {
      id,
      data: {
        group_name: data?.group_name,
        business_unit_id: data?.shared_business_unit,
        classification_id: data?.shared_classification_id,
        sub_classification_id: data?.shared_sub_classification_id,
        package_id: arr,
      },
    };
    if (arr?.length !== 0) {
      if (id) {
        dispatch(UpdateSharedPackage(body));
        handleReset();
        navigate("/services/packages/shared-list");
      } else {
        dispatch(AddSharedPackages(body.data));
        handleReset();
        navigate("/services/packages/shared-list");
      }
    } else {
      toast.warning("please select atleast one package..!");
    }
  };

  const handleReset = () => {
    reset();
    dispatch(handlePackageClone(null));
    dispatch(handleSharedPackageStatus(null));
  };

  const sharedTitles = [
    <MuiCheckBox
      name={`selected_all`}
      value={allSelected}
      // changehandler={(newValue) => {
      //   setAllSelected(newValue);
      //   dispatch(
      //     handleSharedServiceStatus({
      //       value: newValue,
      //       check: "checkbox",
      //     })
      //   );
      // }}
    />,
    "package_code",
    "other_code",
    "package_description",
    "classification",
    "price",
  ];

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/services/packages/shared-list" />
          {id ? t("update_shared_package") : t("new_shared_package")}
        </HeadTitle>
      </TitleWrapper>
      <Grid
        container
        spacing={2}
        component="form"
        noValidate
        onSubmit={handleSubmit(() => dispatch(SharedPackageTable(body)))}
        onReset={() => handleReset()}
      >
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="search"
            label={t("search")}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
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
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="sub_classification_id"
            label={t("sub_classification")}
            control={control}
            list={serviceSubClassificationList}
            getOptionLabel={(option) => option.name || ""}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSubmitBtn text={t("filters")} />
        </Grid>
      </Grid>
      <Grid
        container
        spacing={2}
        marginTop
        component="form"
        noValidate
        onSubmit={handleSubmit(handleSharedService)}
        onReset={() => handleReset()}
      >
        <Grid item xs={12}>
          {sharedPackageTableList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={sharedTitles}>
                {sharedPackageTableList?.data?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>
                      <MuiCheckBox
                        value={item?.status}
                        changehandler={(newValue) => {
                          dispatch(
                            handleSharedPackageStatus({
                              value: newValue,
                              item,
                            })
                          );
                        }}
                      />
                    </TableCell>
                    <TableCell>{item?.package_code}</TableCell>
                    <TableCell>{item?.other_code}</TableCell>
                    <TableCell>{item?.package_description_english}</TableCell>
                    <TableCell>{item?.classification}</TableCell>
                    <TableCell>{item?.price}</TableCell>
                  </TableRow>
                ))}
              </MuiTable>
              <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
                label={t("packages_per_page")}
                count={sharedPackageTableList?.total_rows}
              />
            </>
          ) : (
            <NoData value={t("shared_packages")} />
          )}
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="group_name"
            label={t("package_group_name")}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="shared_business_unit"
            label={t("shared_with_branch")}
            control={control}
            list={sharedOtherBusinessUnitList}
            getOptionLabel={(option) => option.name || ""}
            changehandler={(data) => {
              setValue("classification_id", {});
              dispatch(SharedBUClassification(data?.id));
            }}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="shared_classification_id"
            label={t("classification")}
            control={control}
            list={sharedClassficationList}
            getOptionLabel={(option) => option.name || ""}
            changehandler={(data) => {
              setValue("sub_classification_id", {});
              dispatch(SharedBUSubClassification(data?.id));
            }}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="shared_sub_classification_id"
            label={t("sub_classification")}
            control={control}
            list={sharedSubClassficationList}
            getOptionLabel={(option) => option.name || ""}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn text={id ? t("update") : t("save")} />
          <MuiSubmitBtn text={t("reset")} color="btnColor" type="reset" />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateSharedPackages;
