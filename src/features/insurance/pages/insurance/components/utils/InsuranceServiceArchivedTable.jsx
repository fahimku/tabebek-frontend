import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Paper,
  IconButton,
  Box,
  Typography,
  Tooltip,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import NoData from '../../../../../../components/ui/NoData';
import { accountTableStyle } from 'src/features/accounts/styles';
import CustomSwitch from 'src/components/form/CustomSwitch';
import MuiModal from 'src/components/ui/MuiModal';
import SettingsIcon from '@mui/icons-material/Settings';
import CustomTableColumnsDialog, { useForceUpdate } from 'src/components/ui/CustomTableColumnsDialog';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { handlePayersSelectedServices } from '../../config/InsuranceSlice';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useDispatch } from 'react-redux';

const InsuranceServiceArchivedTable = () => {
  const [actionIndex, setActionIndex] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const { insuranceArchivedServicesList } = useSelector((state) => state.InsuranceSlice);

  const forceUpdate = useForceUpdate();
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

  const handleRemoveRow = (index) => {
    setActionIndex(index);
    setOpenDelete(true);
  };

  const columns = [
    { titleTable: 'Code', title: 'Code', value: 'code' },
    { titleTable: 'Naphis Code', title: 'Naphis Code', value: 'nafis_code' },
    { titleTable: 'Other Code', title: 'Other Code', value: 'other_code' },
    { titleTable: 'English Description', title: 'English Description', value: 'english_description' },
    { titleTable: 'Arabic Description', title: 'Arabic Description', value: 'arabic_description' },
    { titleTable: 'Service Type', title: 'Service Type', value: 'service_type' },
    { titleTable: 'Classification', title: 'Classification', value: 'classification' },
    { titleTable: 'Price', title: 'Price', value: 'price' },
    { titleTable: 'Discount', title: 'Discount Percentage', value: 'discount' },
    { titleTable: 'Discount Amount', title: 'Discount Amount', value: 'discount_amount' },
    { titleTable: 'Max Discount', title: 'Max Discount', value: 'max_discount' },
    { titleTable: 'Max Discount Amount', title: 'Max Discount Amount', value: 'max_discount_amount' },
    { titleTable: 'Net Amount', title: 'Net Amount', value: 'net_amount' },
    { titleTable: 'Service Duration', title: 'Service Duration', value: 'service_duration' },
    { titleTable: 'Approval', title: 'Approval', value: 'approval' },
  ];

  if (!localStorage.getItem('insuranceServiceArchivedTable')) {
    localStorage.setItem(
      'insuranceServiceArchivedTable',
      JSON.stringify({
        code: true,
        nafis_code: true,
        other_code: true,
        english_description: true,
        arabic_description: true,
        service_type: true,
        classification: true,
        price: true,
        discount: true,
        discount_amount: true,
        service_duration: true,
        approval: true,
        net_amount: true,
        max_discount_amount: true,
        max_discount: true,
      })
    );
  }

  const isShowColumn = (val) => {
    const obj = JSON.parse(localStorage.getItem('insuranceServiceArchivedTable'));
    return obj[val];
  };

  const styleElps = {
    p: '.25rem',
    display: '-webkit-box',
    WebkitBoxOrient: 'vertical',
    WebkitLineClamp: '2',
    overflow: 'hidden',
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      grow: 0,
      selector: (row) => row?.code || row?.package_information?.code || '-',
    },
    {
      name: 'Naphis code',
      sortable: false,
      omit: false,
      grow: 0,
      selector: (row) => row?.nafis_code || '-',
    },
    {
      name: 'Other Code',
      sortable: false,
      omit: false,
      grow: 3,

      selector: (row) => row?.other_code || '-',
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

      selector: (row) => row?.classification_information?.name || '-',
      cell: (row, index) => <CustomTableCell value={row?.classification_information?.name} />,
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
    {
      name: 'Approval',
      sortable: false,
      omit: false,

      selector: (row) => row?.approval_status || '-',
      cell: (row, index) => (
        <CustomSwitch disabled value={row?.approval_status === 'Yes' ? true : false} onChange={() => {}} />
      ),
    },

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
      {open && (
        <CustomTableColumnsDialog
          {...{
            columns,
            setOpen,
            open,
            localStorageTblName: 'insuranceServiceArchivedTable',
            handleColumn: () => forceUpdate(),
          }}
        />
      )}

      <Box>
        <StyledDataTable
          columns={tableColums}
          data={insuranceArchivedServicesList || []}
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
          <Typography align="center">{t('Are you sure to reactive this servise ?')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default InsuranceServiceArchivedTable;
