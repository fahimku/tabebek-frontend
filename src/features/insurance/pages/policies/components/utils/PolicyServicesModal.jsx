import React, { useEffect, useState } from "react";
import MuiSideModal from "../../../../../../components/ui/MuiSideModal";
import AddBoxIcon from "@mui/icons-material/AddBox";
import { Grid, TableCell, TableRow } from "@mui/material";
import { t } from "i18next";
import MuiTextField from "../../../../../../components/form/MuiTextField";
import MuiAutoComplete from "../../../../../../components/form/MuiAutoComplete";
import { useDispatch, useSelector } from "react-redux";
import { BUServiceSubClassification } from "../../../../../Inventory/pages/services/config/ServicesApi";
import MuiSubmitBtn from "../../../../../../components/form/MuiSubmitBtn";
import NoData from "../../../../../../components/ui/NoData";
import MuiPagination from "../../../../../../components/form/MuiPagination";
import MuiTable from "../../../../../../components/ui/MuiTable";
import { SvgIconStyle } from "../../../../../../services/shared/sharedStyle";
import { HandlePolicyServices } from "../../config/PolicySlice";
import { useParams } from "react-router-dom";
import { PolicyAllServices } from "../../config/PolicyApi";

const PolicyServicesModal = ({ title, open, close }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { serviceClassificationList, serviceSubClassificationList } =
    useSelector((state) => state.ServiceSlice);
  const { allServicesList, singlePolicy } = useSelector(
    (state) => state.PolicySlice
  );
  // console.log(allServicesList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  const [search, setSearch] = useState();
  const [classification, setClassification] = useState({});
  const [subClassification, setsubClassification] = useState({});
  const [classificationName, setClassificationName] = useState("");
  const [subClassificationName, setsubClassificationName] = useState("");

  const body = {
    id: id || singlePolicy?.id,
    obj: {
      classification_id: classification,
      sub_classification_id: subClassification,
      search: search,
      start_point: page1,
      limit: rowsPerPage1,
      service_type_id: {},
    },
  };

  useEffect(() => {
    if (id || singlePolicy?.id) {
      dispatch(PolicyAllServices(body));
    }
  }, [page1, rowsPerPage1]);

  const handleFilter = () => {
    dispatch(PolicyAllServices(body));
  };

  return (
    <MuiSideModal title={title} open={open} close={close}>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12} md={3}>
          <MuiTextField
            label={t("search")}
            inputValue={search}
            changehandler={(newValue) => setSearch(newValue)}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            label={t("classification")}
            list={serviceClassificationList}
            getOptionLabel={(option) => option.name || ""}
            inputValue={classificationName}
            onInputChange={(newValue) => {
              setClassificationName(newValue);
            }}
            value={classification}
            changehandler={(newValue) => {
              setsubClassification({});
              setClassification(newValue);
              dispatch(BUServiceSubClassification(newValue?.id));
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="sub_classification_id"
            label={t("sub_classification")}
            list={serviceSubClassificationList}
            getOptionLabel={(option) => option.name || ""}
            inputValue={subClassificationName}
            onInputChange={(newValue) => {
              setsubClassificationName(newValue);
            }}
            value={subClassification}
            changehandler={(newValue) => {
              setsubClassification(newValue);
              dispatch(BUServiceSubClassification(newValue?.id));
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSubmitBtn
            type="button"
            text={t("filters")}
            onClick={() => handleFilter()}
          />
        </Grid>
        <Grid item xs={12}>
          {allServicesList?.total_rows !== 0 ? (
            <>
              <MuiTable headlist={Titles}>
                {allServicesList?.data?.map((item) => (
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
                            HandlePolicyServices({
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
                count={allServicesList?.total_rows}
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

export default PolicyServicesModal;

const Titles = [
  "service_code",
  "service_description",
  "service_type",
  "net_price",
  "action",
];
