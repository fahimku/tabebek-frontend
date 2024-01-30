import { Grid, TableCell, TableRow } from "@mui/material";
import { Box } from "@mui/system";
import { t } from "i18next";
import React, { useState } from "react";
import MuiPagination from "../../../../components/form/MuiPagination";
import MuiTable from "../../../../components/ui/MuiTable";
import NoData from "../../../../components/ui/NoData";
import {
  HeadTitle,
  TitleWrapper,
} from "../../../../services/shared/sharedStyle";
import AddUpdateIllness from "../../blocks/presentillnessBlock/AddUpdateIllness";
import HpiRemarks from "../../blocks/presentillnessBlock/HpiRemarks";

const HistoryOfPresentIllness = () => {
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t("History of present illness121")}</HeadTitle>
      </TitleWrapper>
      <Grid container spacing={2} marginBottom={2}>
        <Grid item xs={12} md={3}>
          <HpiRemarks />
        </Grid>
        <Grid item xs={9}>
          <AddUpdateIllness />
        </Grid>
      </Grid>
      <Box mt={2}>
        {[1, 2].length !== 0 ? (
          <>
            <MuiTable headlist={tableHead}>
              {[1, 2].map((item) => (
                <TableRow key={item?.id}>
                  <TableCell>{item?.name}</TableCell>
                  <TableCell>{item?.email}</TableCell>
                  <TableCell>{item?.bill_type}</TableCell>
                  <TableCell>{item?.next_apt}</TableCell>
                  <TableCell>{item?.next_apt}</TableCell>
                  <TableCell>{item?.next_apt}</TableCell>
                  <TableCell>{item?.next_apt}</TableCell>
                  <TableCell>{item?.next_apt}</TableCell>
                  <TableCell>{item?.next_apt}</TableCell>
                </TableRow>
              ))}
            </MuiTable>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t("insurance_companies_per_page")}
              count={[1, 2, 3, 4].length}
            />
          </>
        ) : (
          <NoData value={t("history of present illness")} />
        )}
      </Box>
    </>
  );
};

export default HistoryOfPresentIllness;
const tableHead = [
  "location",
  "duration",
  "quality",
  "date of onset",
  "context",
  "signs",
  "severity",
  "modifying factors",
  "notes",
];