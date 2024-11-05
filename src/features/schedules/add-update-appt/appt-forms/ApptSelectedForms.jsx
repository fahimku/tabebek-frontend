import React, { useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import { getFixedAmount } from 'src/constants/helper';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { handleBillPackageService } from '../config/AddUpdateApptSlice';

const ApptSelectedForms = () => {
  const dispatch = useDispatch();
  const { singlePackageServicesList, singleApptData } = useSelector((state) => state.AddUpdateApptSlice);
  const viewOnly = singleApptData?.appointment_status === 'Cancelled';

  const [actionId, setActionId] = useState('');
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        handleBillPackageService({
          check: 'remove',
          index: actionId,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const tableColums = [
    {
      name: '#',
      sortable: false,
      grow: '0',
      selector: (row, index) => `${index}.` || '',
    },
    {
      name: t('desc'),
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('Bill Type'),
      sortable: false,
      selector: (row) => row?.bill_type || '',
    },
    {
      name: t('net_amt'),
      sortable: false,
      selector: (row) => getFixedAmount(row?.net_amount),
    },
    {
      name: t('approval_status'),
      omit: false,
      sortable: false,
      selector: (row) => row?.status || 0,
    },
    {
      name: t('action'),
      cell: (row, index) => (
        <IconButton
          disabled={viewOnly}
          onClick={() => {
            setActionId(index);
            setOpenDelete(true);
          }}
        >
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={singlePackageServicesList || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
        />
      </Box>
      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>
    </>
  );
};

export default ApptSelectedForms;
