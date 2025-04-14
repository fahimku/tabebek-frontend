import React from 'react';
import { Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { StyledDataTable } from 'src/services/shared/sharedStyle';

const ReviewedUnApprovedSerModal = ({ open, close, mainClose }) => {
  const dispatch = useDispatch();
  const { autoSOObj } = useSelector((state) => state.ApprovalSlice);
  console.log({ autoSOObj });

  const tableColumns = [
    {
      name: 'Description',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      selector: (row) => row?.approval_satus || 0,
    },
    {
      name: 'Message',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.message} />,
      selector: (row) => row?.message || '',
    },
  ];

  return (
    <>
      <MuiDialog close={close} open={open} title="" size="md">
        <Grid container spacing={2} component="form" marginTop noValidate>
          <Grid item xs={12}>
            <Typography align="center">
              Auto approve service order and invoice can't be done because these services don't have approval .
            </Typography>
          </Grid>
          <Grid item xs={12}>
            <StyledDataTable title="" columns={tableColumns} data={autoSOObj || []} direction="auto" responsive />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn
              text="Okay"
              variant="outlined"
              type="button"
              width="5rem"
              textSize="1rem"
              onClick={() => {
                close();
                mainClose();
              }}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default ReviewedUnApprovedSerModal;
