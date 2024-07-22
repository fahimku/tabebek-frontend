import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import { IconButton, Box, Typography } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';

import CustomSwitch from 'src/components/form/CustomSwitch';
import MuiModal from 'src/components/ui/MuiModal';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { handlePayersSelectedServices } from '../../config/CreditSlice';
import { useSelector } from 'react-redux';

import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useDispatch } from 'react-redux';

const InsuranceServiceArchivedTable = () => {
  const [actionIndex, setActionIndex] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const { creditArchivedServicesList } = useSelector((state) => state.CreditSlice);

  const dispatch = useDispatch();

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        handlePayersSelectedServices({
          check: 'restore',
          index: actionIndex,
        })
      );

      // Reset state variables
      setIsConfirm(false);
      setOpenDelete(false);
      setActionIndex(null);
    }
  }, [isConfirm]);

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      grow: 0,
      selector: (row) => row?.code || row?.package_information?.code || '-',
    },

    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      grow: 3,

      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Other Desc.',
      sortable: false,
      omit: false,
      grow: 3,

      selector: (row) => row?.arabic_description || '-',
    },

    {
      name: 'Classification',
      sortable: false,
      omit: false,
      grow: 3,

      selector: (row) => row?.classification_id?.name || row?.classification_information?.name || '-',
      cell: (row, index) => (
        <CustomTableCell value={row?.classification_id?.name || row?.classification_information?.name || '-'} />
      ),
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => row?.price,
    },
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      selector: (row) => row?.discount,
    },
    {
      name: 'Max Discount',
      sortable: false,
      omit: false,
      selector: (row) => row?.max_discount,
    },
    {
      name: 'Discount Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.discount_amount,
    },
    {
      name: 'Max Discount Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.max_discount_amount,
    },

    {
      name: 'Service Duration',
      sortable: false,
      omit: false,

      selector: (row) => row?.service_duration || '-',
    },
    // {
    //   name: 'Approval',
    //   sortable: false,
    //   omit: false,

    //   selector: (row) => row?.approval_status || '-',
    //   cell: (row, index) => (
    //     <CustomSwitch disabled value={row?.approval_status === 'Yes' ? true : false} onChange={() => {}} />
    //   ),
    // },

    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton
          onClick={() => {
            setActionIndex(index);
            setOpenDelete(true);
          }}
        >
          <RefreshIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <Box>
        <StyledDataTable
          columns={tableColums}
          data={creditArchivedServicesList || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
        />
      </Box>

      {openDelete && (
        <MuiModal
          size="xs"
          text2="Restore"
          open={openDelete}
          close={() => setOpenDelete(false)}
          isdelete={setIsConfirm}
        >
          <Typography align="center">{t('Are you sure to reactive this Service ?')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default InsuranceServiceArchivedTable;
