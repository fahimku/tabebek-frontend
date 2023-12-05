import React from "react";
import { TableCell, TableRow } from "@mui/material";
import { t } from "i18next";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import SettingsBackupRestoreIcon from "@mui/icons-material/SettingsBackupRestore";
import MuiIcon from "../../../../../../components/ui/MuiIcon";
import MuiTable from "../../../../../../components/ui/MuiTable";
// import MuiPagination from "../../../../../../components/form/MuiPagination";
import NoData from "../../../../../../components/ui/NoData";
import { HandleInsuranceArchivedServicesList } from "../../config/InsuranceSlice";

const InsuranceServiceArchivedTable = ({ type }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { insuranceArchivedServicesList } = useSelector(
    (state) => state.InsuranceSlice
  );
  // console.log(insuranceArchivedServicesList);

  // const [page1, setPage1] = useState(0);
  // const [rowsPerPage1, setRowsPerPage1] = useState(10);

  const restoreToActive = (selectedItem) => {
    dispatch(
      HandleInsuranceArchivedServicesList({
        check: "restore",
        selectedItem,
      })
    );
  };

  const serviceTitles = [
    t("service_code"),
    t("other_code"),
    t("service_description"),
    t("service_type"),
    t("classification"),
    t("price"),
    t("discount"),
    t("approval"),
    t("action"),
  ];
  return (
    <div>
      {insuranceArchivedServicesList?.length !== 0 ? (
        <>
          <MuiTable headlist={serviceTitles}>
            {insuranceArchivedServicesList?.map((item, index) => (
              <TableRow key={item?.id}>
                <TableCell>{item?.service_code}</TableCell>
                <TableCell>{item?.other_code}</TableCell>
                <TableCell>{item?.service_description_english}</TableCell>
                <TableCell>{item?.service_type}</TableCell>
                <TableCell>{item?.classification}</TableCell>
                <TableCell>{item?.price}</TableCell>
                <TableCell>{item?.quantity}</TableCell>
                <TableCell
                  sx={{
                    color: (t) =>
                      item?.approval
                        ? t.palette.success.light
                        : t.palette.error.main,
                    fontWeight: "bold",
                  }}
                >
                  {item?.approval ? "Yes" : "No"}
                </TableCell>
                <TableCell align="center">
                  <MuiIcon
                    statusImage={
                      <SettingsBackupRestoreIcon
                        onClick={() => restoreToActive(item)}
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
            count={insuranceArchivedServicesList?.length}
          /> */}
        </>
      ) : (
        <NoData value={t("archive_insurance_services")} />
      )}
    </div>
  );
};

export default InsuranceServiceArchivedTable;
