import React from 'react';
import DataTable from 'react-data-table-component';
import { Tooltip } from '@mui/material';
import CustomTablePagination from '../../../blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { LinearIndeterminate, customStyles } from '../../../blocks/invoice-blocks/invoice-table/InvoiceTable';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { handleInvActivityLogs, handlePerformaInvoice } from 'src/features/billing/config/BillingSlice';
import { useParams } from 'react-router-dom';

const PerformaSideTable = ({ data, loading }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { PerformaInvIdsArr } = useSelector((state) => state?.BillingSlice);
  // console.log(PerformaInvIdsArr);

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      fixed: true,
      selector: (row) => (row?.invoice_date ? getDateFormate(new Date(row?.invoice_date)) : '-'),
    },
    {
      name: 'Performa',
      sortable: false,
      fixed: true,
      selector: (row) => row?.performa_number || '-',
    },
    {
      name: 'Patient',
      sortable: false,
      fixed: true,
      selector: (row) => (
        <Tooltip
          placement="left"
          title={`${row?.patient_mrn || '-'} - ${row?.first_name || ''} ${row?.family_name || ''} `}
        >
          <span>{`${row?.patient_mrn || '-'} - ${row?.first_name || ''} ${row?.family_name || ''} `}</span>
        </Tooltip>
      ),
    },
    {
      name: 'Net Amount',
      sortable: false,
      fixed: true,
      selector: (row) => getFixedAmount(row?.insurance_credit_receivable) || '-',
    },
    {
      name: 'Vat',
      sortable: false,
      fixed: true,
      selector: (row) =>
        getFixedAmount(row?.vat_on_insurance_credit_receivable - row?.vat_exemption_insurance_credit_receivable) || '-',
    },
  ];

  const handleRowSelected = useCallback(({ selectedRows }) => {
    if (selectedRows?.length >= 0) {
      dispatch(
        handlePerformaInvoice({
          check: 'idsArr',
          idArr: selectedRows?.map((item) => item?.brach_invoice_id),
        })
      );
      if (id) {
        dispatch(
          handleInvActivityLogs({
            check: 'addUpdate',
            id: `list_id`,
            newLog: `Performa Invoice List Changed`,
          })
        );
      }
    }
  }, []);

  const rowSelectCritera = useCallback((row) => PerformaInvIdsArr?.includes(row?.brach_invoice_id), []);

  return (
    <>
      <DataTable
        columns={tableColums}
        data={data}
        pagination
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        fixedHeader
        highlightOnHover
        selectableRows
        selectableRowSelected={rowSelectCritera}
        onSelectedRowsChange={handleRowSelected}
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default PerformaSideTable;
