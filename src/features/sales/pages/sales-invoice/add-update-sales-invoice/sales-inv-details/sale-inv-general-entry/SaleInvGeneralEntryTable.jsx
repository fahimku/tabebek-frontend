import { Box } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { useLocation, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { GetpaymentAccs } from '../../../../../../billing-new/payments/config/BillsPaymentApi';
import { handleInvSaleGE, handleSaleInvStatus } from '../../../config/SalesInvoiceSlice';

const InvoiceAccountDropDown = ({ row, index }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { paymentAccLsit } = useSelector((state) => state?.BillsPaymentSlice);

  const nameValue = (obj) => (obj?.account_code ? `${obj?.account_code || ''} - ${obj?.english_name || ''}` : '');

  const [accSearch, setAccSearch] = useState(nameValue(row));

  const handleOpenAccDropdown = () => {
    if (paymentAccLsit?.length === 0) {
      dispatch(GetpaymentAccs());
    }
  };

  const handleAccChange = (newValue) => {
    setAccSearch(nameValue(newValue));
    dispatch(
      handleInvSaleGE({
        check: 'Acc',
        index,
        newValue,
      })
    );
    dispatch(handleSaleInvStatus(true));
  };

  return (
    <Box
      sx={{
        width: '100%',
        fieldset: {
          border: 'none',
        },
      }}
    >
      <MuiAutoComplete
        name="account_id"
        label=""
        isRequired={true}
        disableClearable={true}
        list={paymentAccLsit || []}
        disabled={viewOnly}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => nameValue(option)}
        inputValue={accSearch || ''}
        onInputChange={(newValue) => setAccSearch(newValue)}
        value={row?.account_id}
        changehandler={(newValue) => handleAccChange(newValue)}
        onOpen={() => handleOpenAccDropdown()}
      />
    </Box>
  );
};

const SaleInvGeneralEntryTable = ({ dataList }) => {
  const [omittedColumns, setOmittedColumns] = useState([]);
  const tableColumns = [
    {
      name: '#',
      sortable: false,
      maxWidth: '2rem',
      selector: (_, index) => `${index + 1}.` || '-',
    },
    // {
    //   name: 'Mode',
    //   sortable: false,
    //   maxWidth: '2rem',
    //   selector: (row) => row?.reference_id || '-',
    // },
    {
      name: 'Account',
      sortable: false,
      cell: (row, index) =>
        row?.account_id?.value === 'Total' ? '' : <InvoiceAccountDropDown row={row} index={index} />,
    },
    {
      name: 'Debit',
      sortable: false,
      selector: (row) => (row?.debit || 0)?.toFixed(2) || 0,
    },
    {
      name: 'Credit',
      sortable: false,
      selector: (row) => (row?.credit || 0)?.toFixed(2) || 0,
    },
    {
      name: 'Balance',
      sortable: false,
      selector: (row) => Math.abs(row?.balance || 0)?.toFixed(2) || 0,
    },
  ];

  const visibleColumns = tableColumns?.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns?.includes(columnName)
        ? prevColumns?.filter((col) => col !== columnName)
        : [...prevColumns, columnName]
    );
  };
  return (
    <>
      <StyledDataTable
        // title={' '}
        columns={visibleColumns}
        data={dataList}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        dense
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default SaleInvGeneralEntryTable;
