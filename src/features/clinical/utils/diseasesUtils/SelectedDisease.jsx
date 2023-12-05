import { Box, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react'
import MuiPagination from '../../../../components/form/MuiPagination';
import MuiTable from '../../../../components/ui/MuiTable';
import NoData from '../../../../components/ui/NoData';

const SelectedDisease = () => {
    const [page1, setPage1] = useState(0);
    const [rowsPerPage1, setRowsPerPage1] = useState(10);
    return (

        <Box mt={3}>
            {[1, 2, 3, 4].length !== 0 ? (
                <>
                    <MuiTable headlist={tableHead}>
                        {[1, 2, 3, 4].map((item) => (
                            <TableRow key={item?.id}>
                                <TableCell>{item?.name}</TableCell>
                                <TableCell>{item?.email}</TableCell>
                                <TableCell
                                    align="center"
                                >
                                    {/* <MuiIcon
                statusImage={
                  <BorderColorIcon
                    onClick={() =>
                      navigate(`/insurance/update/${item?.id}`)
                    }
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
              /> */}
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
                        count={[1, 2, 3, 4].length}
                    />
                </>
            ) : (
                <NoData value={t("service orders")} />
            )}
        </Box>
    )
}

export default SelectedDisease

const tableHead = [
    "icd code",
    "description",
    "action",
];
