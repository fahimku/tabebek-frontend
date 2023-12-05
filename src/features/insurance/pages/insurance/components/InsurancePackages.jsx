import React, { useEffect, useState } from "react";
import {
  Box,
  MenuItem,
  TableCell,
  TableRow,
  ToggleButton,
  Typography,
} from "@mui/material";
import { t } from "i18next";
import { useDispatch, useSelector } from "react-redux";
import { useParams } from "react-router-dom";
import BorderColorIcon from "@mui/icons-material/BorderColor";
import DeleteIcon from "@mui/icons-material/Delete";
import {
  HeadTitle,
  MoreIcon,
  TitleWrapper,
  Wrapper,
} from "../../../../../services/shared/sharedStyle";
import SettingsBackupRestoreIcon from "@mui/icons-material/SettingsBackupRestore";
import MuiSubmitBtn from "../../../../../components/form/MuiSubmitBtn";
import MuiIcon from "../../../../../components/ui/MuiIcon";
import MuiToggle from "../../../../../components/ui/MuiToggle";
import AddUpdateInsurancePackageModal from "./AddUpdateInsurancePackageModal";
import {
  DeletePackage,
  GetPackages,
  RestorePackageSoftDelete,
} from "../../../../Inventory/pages/packages/config/PackagesApi";
import MuiTable from "../../../../../components/ui/MuiTable";
import MuiPagination from "../../../../../components/form/MuiPagination";
import NoData from "../../../../../components/ui/NoData";
import MuiModal from "../../../../../components/ui/MuiModal";
import DropDown from "../../../../../components/ui/DropDown";
import { ExportFile } from "../../../../../services/shared/SharedApi";
import ImportModal from "../../../../../components/ui/ImportModal";

const InsurancePackages = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { viewSingleInsuranceCompany } = useSelector(
    (state) => state.InsuranceSlice
  );
  const { packagesList } = useSelector((state) => state.PackagesSlice);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [packageType, setPackageType] = useState("Active");
  const [updateId, setUpdateId] = useState("");
  const [actionId, setActionId] = useState("");
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [insuranceMenu, setInsuranceMenu] = useState(null);
  const [openselectPackage, setOpenselectPackage] = useState(false);
  const [show1, setShow1] = useState(false);

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    type: packageType,
    search: "",
    insurance_credit_id: id || viewSingleInsuranceCompany?.id,
  };

  useEffect(() => {
    dispatch(GetPackages(body));
  }, [packageType, openselectPackage]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        DeletePackage({
          actionId,
          type: packageType === "Active" ? "delete" : "forceDelete",
        })
      ).then(() => {
        dispatch(GetPackages(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleFilter = (data) => {
    //   body.organization_name = data.organization_name;
    //   body.name = data.name;
    //   dispatch(GetCustomers(body)).then(() => {
    //     reset();
    //   });
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t("")}</HeadTitle>
        <Wrapper>
          <MuiSubmitBtn
            text={t("create_package")}
            onClick={() => {
              setUpdateId(null);
              setOpenselectPackage(true);
            }}
          />
          <MuiIcon
            statusImage={
              <MoreIcon onClick={(e) => setInsuranceMenu(e.currentTarget)} />
            }
          />

          <DropDown control={insuranceMenu} setcontrol={setInsuranceMenu}>
            <MenuItem onClick={() => setShow1(true)}>import</MenuItem>
            <MenuItem onClick={() => dispatch(ExportFile("insurance_service"))}>
              export
            </MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>
      {/* <Grid
        container
        spacing={2}
        marginTop
        marginBottom
        component="form"
        noValidate
        onSubmit={handleSubmit(handleFilter)}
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
      </Grid> */}

      <Box mt={3}>
        <MuiToggle>
          <ToggleButton
            value="active"
            sx={{ display: "block" }}
            onClick={() => setPackageType("Active")}
          >
            {t("active")} <sub>{`(${packagesList?.total_active_package})`}</sub>
          </ToggleButton>
          <ToggleButton
            value="archived"
            sx={{ display: "block" }}
            onClick={() => setPackageType("Archived")}
          >
            {t("archived")}
            <sub>{`(${packagesList?.total_archived_package})`}</sub>
          </ToggleButton>
        </MuiToggle>
        {packagesList?.total_rows !== 0 ? (
          <>
            <MuiTable headlist={Titles}>
              {packagesList?.data?.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.package_code}</TableCell>
                  <TableCell>{item.other_code}</TableCell>
                  <TableCell>{item.package_description_english}</TableCell>
                  <TableCell>{item.start_date}</TableCell>
                  <TableCell>{item.end_date}</TableCell>
                  <TableCell>{item.classification}</TableCell>
                  <TableCell>{item.price}</TableCell>
                  <TableCell align="center">
                    <MuiIcon
                      statusImage={
                        <BorderColorIcon
                          onClick={() => {
                            setUpdateId(item?.id);
                            setOpenselectPackage(true);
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
                    {packageType === "Archived" ? (
                      <MuiIcon
                        statusImage={
                          <SettingsBackupRestoreIcon
                            onClick={() =>
                              dispatch(RestorePackageSoftDelete(item?.id)).then(
                                () => {
                                  dispatch(GetPackages(body));
                                }
                              )
                            }
                          />
                        }
                      />
                    ) : (
                      ""
                    )}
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
              count={packagesList?.total_rows}
            />
          </>
        ) : (
          <NoData
            value={
              packageType === "Active"
                ? t("active_Packages")
                : t("archived_Packages")
            }
          />
        )}
      </Box>
      <MuiModal
        size="xs"
        open={openDelete}
        close={() => setOpenDelete(false)}
        isdelete={setIsConfirm}
      >
        <Typography align="center">{t("delete_confirmation_msg")}</Typography>
      </MuiModal>
      <AddUpdateInsurancePackageModal
        updateid={updateId}
        setupdateid={setUpdateId}
        open={openselectPackage}
        close={() => setOpenselectPackage(false)}
      />
      <ImportModal
        open={show1}
        close={() => setShow1(false)}
        name="insurance"
        type="insurance"
      />
    </>
  );
};

export default InsurancePackages;

const Titles = [
  "package_code",
  "other_code",
  "package_desc",
  "start_date",
  "end_date",
  "classification",
  "price",
  "action",
];
