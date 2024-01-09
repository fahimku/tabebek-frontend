import React, { useState, useCallback, useEffect } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Typography,
  TextField,
  IconButton,
  Button,
} from '@mui/material';
import { useSelector } from 'react-redux';
import { HeadTitle, StyledDataTable, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { accountTableStyle } from 'src/features/accounts/styles';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { t } from 'i18next';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import { getPaymentMode } from './config/ModeOfPaymentApi';
import { useDispatch } from 'react-redux';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import GoBack from 'src/components/ui/GoBack';
import Action from './Action';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';

const PaymentModes = () => {
  const [isShowFilter, setIsShowFilter] = useState(false);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const { ModeOfPaymentsList } = useSelector(({ ModeOfPaymentSlice }) => ModeOfPaymentSlice);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  //   const filteredList = ModeOfPaymentsList.filter((item) => item.mode.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredList = ModeOfPaymentsList.filter((item) =>
    item?.mode?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const tableColumns = [
    {
      name: 'Name',
      sortable: false,
      minWidth: '30%',
      cell: (row) => row['mode'],
    },
    {
      name: 'type',
      sortable: false,
      minWidth: '30%',
      cell: (row) => row['type'],
    },
    {
      name: 'Action',
      cell: (row, index) => <Action index={index} data={row} {...{ show, setShow }} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => {
    const tableColumns = [
      {
        name: 'Business Unit',
        sortable: false,
        omit: false,
        selector: (row) => row?.business_unit || '-',
      },
      {
        name: 'Account',
        sortable: false,
        omit: false,
        selector: (row) => row?.account_code + ' - ' + row?.english_name || '-',
      },
    ];
    return (
      <StyledDataTable
        sx={{ p: 2 }}
        columns={tableColumns}
        data={data?.branches}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        striped
        pointerOnHover
        dense
        customStyles={customStyles}
      />
    );
  }, []);

  useEffect(() => {
    setLoading(true);
    dispatch(getPaymentMode()).then((data) => {
      setLoading(false);
    });
  }, []);

  return (
    <Box sx={boxWrapper}>
      <Box mb={2}>
        <TitleWrapper>
          <GoBack to="/accounts" />
          <HeadTitle>{t('Modes Of Payment')}</HeadTitle>
          <Wrapper>
            <IconButton
              sx={{
                mt: '0.5625rem',
                p: '.45rem',
                ml: '0.3125rem',
                ':hover': {
                  backgroundColor: (t) => t.palette.primary.main,
                  color: (t) => t.palette.common.white,
                },
              }}
              onClick={() => setIsShowFilter((o) => !o)}
            >
              <FilterAltIcon />
            </IconButton>
            <IconButton
              sx={{
                mt: '0.5625rem',
                p: '.45rem',
                ml: '0.3125rem',
                ':hover': {
                  backgroundColor: (t) => t.palette.primary.main,
                  color: (t) => t.palette.common.white,
                },
              }}
              onClick={() => {
                setSearchTerm('');
                setIsShowFilter(false);
              }}
            >
              <FilterAltOffIcon />
            </IconButton>
            <Box mt={1}>
              <Button
                variant="outlined"
                sx={{ width: '5rem', height: '2rem', ml: 1 }}
                size={'small'}
                startIcon={<AddIcon />}
                onClick={() => {
                  navigate('/accounts/modes-of-payment/add');
                }}
              >
                New
              </Button>
            </Box>
          </Wrapper>
        </TitleWrapper>
        <Box sx={{ mb: 2 }} display={isShowFilter ? 'block' : 'none'}>
          <TextField
            sx={{ width: { sm: '80%', md: '50%', xs: '100%' } }}
            label="Search Payment Mode"
            fullWidth
            InputLabelProps={{ shrink: true }}
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </Box>
      </Box>
      <DataTable
        title=""
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        pagination
        columns={tableColumns}
        data={filteredList}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        expandableRows
        customStyles={customStyles}
        expandableRowsComponent={ExpandedComponent}
      />
    </Box>
  );
};

export default PaymentModes;
