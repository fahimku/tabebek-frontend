import { Box, Grid, TableCell, TableRow, Typography } from "@mui/material";
import { t } from "i18next";
import React, { useState } from "react";
import MuiTextField from "../../../../components/form/MuiTextField";
import { PatientHistoryBox } from "../../styles";
import MuiSubmitBtn from "../../../../components/form/MuiSubmitBtn";
import MuiTable from "../../../../components/ui/MuiTable";
import MuiPagination from "../../../../components/form/MuiPagination";
import NoData from "../../../../components/ui/NoData";

const BodySite = () => {
  const [add, setAdd] = useState([1, 2, 3, 4]);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  return (
    <PatientHistoryBox>
      <Box className="head">{t("Body Site")}</Box>
      <Box className="body">
        <Grid container spacing={2}>
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="search"
              label={t("Body site")}
              required={false}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField
              name="search"
              label={t("laterailty")}
              required={false}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField name="search" label={t("on site")} required={false} />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiTextField
              name="search"
              label={t("pain score")}
              required={false}
            />
          </Grid>
          <Grid item xs={12} md={1}>
            <MuiSubmitBtn text={t("add")} width="5rem" />
          </Grid>
          <Grid item xs={12}>
            {[1, 2].length !== 0 ? (
              <>
                <MuiTable headlist={tableHead}>
                  {[1, 2].map((item) => (
                    <TableRow key={item?.id}>
                      <TableCell>{item?.name}</TableCell>
                      <TableCell>{item?.email}</TableCell>
                      <TableCell>{item?.bill_type}</TableCell>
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
              <NoData value={t("service orders")} />
            )}
          </Grid>
        </Grid>
      </Box>
    </PatientHistoryBox>
  );
};

export default BodySite;
const tableHead = ["sn", "visit no.", "clinic/department", "reg no."];
