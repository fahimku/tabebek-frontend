import React, { useState, useEffect } from 'react';
import { Box, TextField, Button, Grid } from '@mui/material';
import { useSelector } from 'react-redux';
import { HeadTitle, StyledDataTable, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import { getPaymentMode } from './config/ModeOfPaymentApi';
import { useDispatch } from 'react-redux';
import GoBack from 'src/components/ui/GoBack';
import Action from './Action';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';

const ExpandedComponent = ({ data }) => {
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
};

const PaymentModes = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { ModeOfPaymentsList } = useSelector(({ ModeOfPaymentSlice }) => ModeOfPaymentSlice);

  const [isShowFilter, setIsShowFilter] = useState(true);
  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  //   const filteredList = ModeOfPaymentsList.filter((item) => item.mode.toLowerCase().includes(searchTerm.toLowerCase()));
  const filteredList = ModeOfPaymentsList?.filter((item) =>
    item?.mode?.toLowerCase()?.includes(searchTerm?.toLowerCase())
  );

  useEffect(() => {
    setLoading(true);
    dispatch(getPaymentMode()).then((data) => {
      setLoading(false);
    });
  }, []);

  const handleRefresh = () => {
    setSearchTerm('');
    setIsShowFilter(true);

    setLoading(true);
    dispatch(getPaymentMode()).then((data) => {
      setLoading(false);
    });
  };

  const handleFilter = () => {
    setIsShowFilter(!isShowFilter);
  };

  const tableColumns = [
    {
      name: 'Name',
      sortable: false,
      minWidth: '30%',
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => navigate(`/accounts/modes-of-payment/${row?.id}`)}>
            {row['mode'] || ''}
          </Box>
        );
      },
    },
    {
      name: 'Type',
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

  return (
    <Box sx={boxWrapper}>
      <Grid container spacing={2} noValidate>
        <Grid item xs={12}>
          <TitleWrapper>
            <GoBack to="/accounts" />
            <HeadTitle>{t('Modes Of Payment')}</HeadTitle>
            <Wrapper>
              <FilterGroupIcons isShow={isShowFilter} handleFilter={handleFilter} handleRefresh={handleRefresh} />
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
            </Wrapper>
          </TitleWrapper>
        </Grid>
        {isShowFilter && (
          <Grid item xs={12}>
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
          </Grid>
        )}
        <Grid item xs={12}>
          <DataTable
            title=""
            paginationComponent={DataTablePagination}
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
        </Grid>
      </Grid>
    </Box>
  );
};

export default PaymentModes;
