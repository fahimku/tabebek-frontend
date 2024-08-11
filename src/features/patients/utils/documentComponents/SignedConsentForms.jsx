import { Box, Grid, TableCell, TableRow } from "@mui/material";
import { t } from "i18next";
import React, { useEffect, useState } from "react";
import MuiTable from "../../../../components/ui/MuiTable";
import NoData from "../../../../components/ui/NoData";
// import UcafModal from "../utils/UcafModal";

const SignedConsentForms = () => {
  return (
    <>
      <Box mt={3}>
        {[1] !== 0 ? (
          <>
            <MuiTable headlist={tableHead}>
              {[1]?.map((item, index) => (
                <TableRow key={item?.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item?.appointment_date}</TableCell>
                  <TableCell>{item?.approval_number}</TableCell>
                  <TableCell>{item?.patient_name}</TableCell>
                  <TableCell>{item?.doctor_name}</TableCell>
                  <TableCell>{item?.insurance_company}</TableCell>
                  <TableCell>Completed</TableCell>
                </TableRow>
              ))}
            </MuiTable>
            {/* <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t("in process per page")}
              count={[]}
            /> */}
          </>
        ) : (
          <NoData value={t("consent forms")} />
        )}
      </Box>
    </>
  );
};

export default SignedConsentForms;

const tableHead = [
  "sr",
  "date",
  "approval no.",
  "patient name",
  "Specialist / Doctor Name",
  "insurance company",
  "view form",
  "status",
  "action",
];
