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
  AddSharedServices,
  BUServiceClassification,
  BUServiceSubClassification,
  BusinessUnitTax,
  GetSharedOtherBusinessUnit,
  SharedBUClassification,
  SharedBUSubClassification,
  SharedServiceTable,
  ViewSingleSharedService,
} from "../config/ServicesApi";
import { useNavigate, useParams } from "react-router-dom";
import {
  handleServiceClone,
  handleSharedServiceStatus,
} from "../config/ServiceSlice";
import MuiPagination from "../../../../../components/form/MuiPagination";
import MuiTable from "../../../../../components/ui/MuiTable";
import NoData from "../../../../../components/ui/NoData";
import MuiCheckBox from "../../../../../components/form/MuiCheckBox";
import GoBack from "../../../../../components/ui/GoBack";

const AddUpdateSharedService = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue } = useForm();
  const {
    isServiceClone,
    serviceClassificationList,
    serviceSubClassificationList,
    sharedServiceTableList,
    sharedOtherBusinessUnitList,
    sharedClassficationList,
    sharedSubClassficationList,
  } = useSelector((state) => state.ServiceSlice);
  // console.log(sharedServiceTableList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [allSelected, setAllSelected] = useState(false);
  const [filterObj, setFilterObj] = useState({
    classification_id: {},
    sub_classification_id: {},
    search: "",
    start_point: page1,
    limit: rowsPerPage1,
    group_id: id || isServiceClone,
  });
  // console.log(filterObj);

  useEffect(() => {
    dispatch(SharedServiceTable(filterObj));
  }, [page1, rowsPerPage1]);

  useEffect(() => {
    dispatch(GetSharedOtherBusinessUnit());
    dispatch(BUServiceClassification());
    dispatch(BusinessUnitTax());
    if (id || isServiceClone) {
      dispatch(ViewSingleSharedService(id || isServiceClone))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue("shared_business_unit", data?.business_unit_id);
          setValue("shared_classification_id", data?.classification_id);
          setValue("shared_sub_classification_id", data?.sub_classification_id);
          setValue("group_name", data?.group_name);
        });
    }
  }, []);

  const handleReset = () => {
    reset();
    navigate("/services/list/shared-list");
    dispatch(handleServiceClone(null));
  };

  const handleSharedService = (data) => {
    let arr = [];
    sharedServiceTableList?.data?.map((item) => {
      if (item.status === true) {
        arr.push(item.id);
      }
    });
    const body = {
      group_name: data?.group_name,
      business_unit_id: data?.shared_business_unit,
      classification_id: data?.shared_classification_id,
      sub_classification_id: data?.shared_sub_classification_id,
      service_id: arr,
    };
    if (sharedServiceTableList?.length !== 0) {
      dispatch(AddSharedServices(body));
      reset();
      dispatch(handleSharedServiceStatus(null));
    }
  };

  const sharedTitles = [
    // <MuiCheckBox
    //   name={`selected_all`}
    //   value={allSelected}
    //   changehandler={(newValue) => {
    //     setAllSelected(newValue);
    //     dispatch(
    //       handleSharedServiceStatus({
    //         value: newValue,
    //         check: "checkbox",
    //       })
    //     );
    //   }}
    // />,
    "",
    "service_code",
    "other_code",
    "service_description",
    "service_type",
    "classification",
    "price",
  ];

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/services/list/shared-list" />
          {id ? t("update_shared_service") : t("new_shared_service")}
        </HeadTitle>
      </TitleWrapper>
      <Grid container spacing={2}>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="search"
            label={t("search")}
            inputValue={filterObj.search}
            changehandler={(newValue) =>
              setFilterObj({ ...filterObj, search: newValue })
            }
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="classification_id"
            label={t("classification")}
            value={filterObj.classification_id}
            list={serviceClassificationList}
            getOptionLabel={(option) => option.name || ""}
            changehandler={(data) => {
              setFilterObj({ ...filterObj, sub_classification_id: {} });
              setFilterObj({ ...filterObj, classification_id: data });
              dispatch(BUServiceSubClassification(data?.id));
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="sub_classification_id"
            label={t("sub_classification")}
            value={filterObj.sub_classification_id}
            list={serviceSubClassificationList}
            getOptionLabel={(option) => option.name || ""}
            changehandler={(data) => {
              setFilterObj({ ...filterObj, sub_classification_id: data });
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSubmitBtn
            text={t("filters")}
            onClick={() => dispatch(SharedServiceTable(filterObj))}
          />
        </Grid>
      </Grid>
      <Grid
        container
        spacing={2}
        component="form"
        marginTop
        noValidate
        onSubmit={handleSubmit(handleSharedService)}
        onReset={() => handleReset()}
      >
        <Grid item xs={12}>
          {sharedServiceTableList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={sharedTitles}>
                {sharedServiceTableList?.data?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>
                      <MuiCheckBox
                        value={item?.status}
                        changehandler={(newValue) => {
                          dispatch(
                            handleSharedServiceStatus({
                              value: newValue,
                              item,
                              check: "checkbox",
                            })
                          );
                        }}
                      />
                    </TableCell>
                    <TableCell>{item?.service_code}</TableCell>
                    <TableCell>{item?.other_code}</TableCell>
                    <TableCell>{item?.service_description_english}</TableCell>
                    <TableCell>{item?.service_type}</TableCell>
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
                label={t("services_per_page")}
                count={sharedServiceTableList?.total_rows}
              />
            </>
          ) : (
            <NoData value={t("shared_services")} />
          )}
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="group_name"
            label={t("service_group_name")}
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

export default AddUpdateSharedService;
