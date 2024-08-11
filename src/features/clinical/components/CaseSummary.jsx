import { Box, TableCell, TableRow } from "@mui/material";
import { t } from "i18next";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import MuiPagination from "../../../components/form/MuiPagination";
import MuiTable from "../../../components/ui/MuiTable";
import NoData from "../../../components/ui/NoData";

const CaseSummary = () => {
  const navigate = useNavigate();
  const { caseSummaryList } = useSelector((state) => state.ClinicalSlice);
  // console.log(caseSummaryList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  
  return (
    <>
      <Box mt={3}>
        {caseSummaryList?.data?.length !== 0 ? (
          <>
            <MuiTable headlist={tableHead}>
              {caseSummaryList?.data?.map((item) => (
                <TableRow key={item?.id}>
                  <TableCell>{item?.name}</TableCell>
                  <TableCell>{item?.email}</TableCell>
                  <TableCell>{item?.bill_type}</TableCell>
                  <TableCell>{item?.next_apt}</TableCell>
                  <TableCell>{item?.registration_date}</TableCell>
                  <TableCell>{item?.phone}</TableCell>
                  <TableCell>{item?.phone}</TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      cursor: "pointer",
                    }}
                    onClick={() => {
                      navigate(`patient-view/${item}`);
                    }}
                  >
                    view
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t("insurance_companies_per_page")}
              count={caseSummaryList?.data?.length}
            />
          </>
        ) : (
          <NoData value={t("case summary")} />
        )}
      </Box>
    </>
  );
};

export default CaseSummary;
const tableHead = [
  "Date",
  "Specialist / Doctor Name",
  "Chief Complaint",
  "Temperature",
  "BP sys/Dia",
  "Diagnosis",
  "Medicine",
  "action",
];
