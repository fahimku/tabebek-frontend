import React, { useState, useCallback } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
  Collapse,
  Box,
  Typography,
} from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import KeyboardArrowUpIcon from '@mui/icons-material/KeyboardArrowUp';
import { useSelector } from 'react-redux';
import { StyledDataTable, boxWrapper } from 'src/services/shared/sharedStyle';
import { accountTableStyle } from 'src/features/accounts/styles';
import AssignedPatientsTableAction from 'src/features/schedules/pages/appointment-classes/add-update-appt-class/assigned-patients/AssignedPatientsTableAction';
import PatientAssignServices from 'src/features/schedules/pages/appointment-classes/add-update-appt-class/assigned-patients/PatientAssignServices';
import NoData from 'src/components/ui/NoData';
import Action from './Action';

const ClassificationTable = () => {
  const [openRows, setOpenRows] = useState([]);
  const { classificationsList } = useSelector((s) => s.ClassificationSlice);

  const tableColumns = [
    {
      name: 'Name',
      sortable: false,
      minWidth: '30%',
      cell: (row) => row.name,
      selector: (row) => row?.patientData?.name || '-',
    },
    {
      name: 'Action',
      cell: (row, index) => <Action index={index} data={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(
    ({ data }) => (
      <>
        {data?.sub_classification && data?.sub_classification.length > 0 ? (
          <Box sx={{ p: 2 }}>
            <Paper sx={accountTableStyle}>
              <TableContainer size="small">
                <Table stickyHeader aria-label="sticky table">
                  <TableHead>
                    <TableRow>
                      <TableCell>Sub Classification Name</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {data?.sub_classification &&
                      data?.sub_classification.length > 0 &&
                      data?.sub_classification.map((v) => (
                        <TableRow hover>
                          <TableCell>{v.name}</TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Box>
        ) : (
          <Box sx={{ p: 4, width: '100%', display: 'flex', justifyContent: 'center' }}>
            <Typography sx={{ textAlign: 'center' }} textAlign={'center'} variant="p">
              No Records to Display
            </Typography>
          </Box>
        )}
      </>
    ),
    []
  );

  return (
    <>
      <StyledDataTable
        title=""
        columns={tableColumns}
        data={classificationsList}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        expandableRows
        expandableRowsComponent={ExpandedComponent}
      />
    </>
  );
};

export default ClassificationTable;
