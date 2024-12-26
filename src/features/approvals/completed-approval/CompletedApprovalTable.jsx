import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import CompletedApprovalTableAction from './CompletedApprovalTableAction';
import moment from 'moment';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useNavigate } from 'react-router-dom';
import { Box } from '@mui/material';
import { useDispatch } from 'react-redux';
import { ViewCompletedApr } from '../config/ApprovalApi';
import CompletedAprUpdateModal from '../utils/completed-modal/CompletedAprUpdateModal';
import { handleCashInvoiceStatus, handleCIAdvance } from 'src/features/billing-new/invoices/cash-invoice/config/CashInvoiceSlice';
const CompletedApprovalTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [show, setShow] = useState(false);
  const [selected, setSelected] = useState(false);

  const pName = (row) => {
    var pName = `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''}`;
    return pName;
  };

  const handleSOEdit = (row) => {
    if (row?.order_number) {
      navigate(`/billing/view-service-order/${row?.service_order_id}`, {
        state: {
          isView: true,
          status: 'Approved',
        },
      });
    } else {
      navigate(`/billing/update-service-order/${row?.service_order_id}`, {
        state: {
          isView: false,
          status: 'Draft',
          billType: 'Insurance',
        },
      });
    }
  };

  const BulkInvNumber = ({ row }) => {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleInvNavigate = (i) => {
      dispatch(handleCIAdvance());
      dispatch(handleCashInvoiceStatus(false));
      if (i?.invoice_status !== 'Draft') {
        var invType = row?.patient_type;
        navigate(`/billing/invoices/view-invoice/${i?.brach_invoice_id}`, {
          state: {
            isView: true,
            billType:
              invType === 'Cash'
                ? 'Cash'
                : invType === 'Cash Insurance' || invType === 'Insurance'
                  ? 'Insurance'
                  : invType === 'Cash Credit' || invType === 'Credit'
                    ? 'Credit'
                    : 'Cash',
          },
        });
      } else if (invoices_section?.edit) {
        navigate(`/billing/invoices/update-invoice/${i?.brach_invoice_id}`);
      }
    };
    return (
      <>
        {row?.invoice?.map((i) => {
          return (
            <Box className="styledLink" onClick={() => handleInvNavigate(i)}>
              {i?.performa_number
                ? `PRO - ${i?.performa_number}`
                : i?.invoice_number
                  ? `INV - ${i?.invoice_number}`
                  : `DRAFT - ${i?.draft_number}` || '-'}
            </Box>
          );
        })}
      </>
    );
  };

  const handlePEdit = (row) => {
    navigate(`/patient/update/${row?.patient_information?.id}`);
  };

  const handleEdit = (row) => {
    dispatch(ViewCompletedApr(row?.id));
    setSelected(row);
    setShow(true);
  };

  const tableColums = [
    {
      name: 'Approval No.',
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleEdit(row)}>
            {row?.approval_number || ''}
          </Box>
        );
      },
      selector: (row) => row?.approval_number || '',
    },
    {
      name: 'Invoice No.',
      sortable: false,
      omit: false,
      cell: (row) => (row?.invoice?.length > 0 ? <BulkInvNumber row={row} /> : '-'),
      selector: (row) => row?.invoice?.map((i) => i?.invoice_number)?.toString() || '',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      cell: (row) => (row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : ''),
      //   {
      //   return (
      //     <Box className="styledLink" onClick={() => handleEdit(row)}>
      //       {row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : ''}
      //     </Box>
      //   );
      // },
      selector: (row) => (row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : ''),
    },
    {
      name: 'Order Number',
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleSOEdit(row)}>
            {row?.order_number ? `SO - ${row?.order_number}` : `DRFT - ${row?.draft_number}`}
          </Box>
        );
      },
      selector: (row) => (row?.order_number ? `SO - ${row?.order_number}` : `DRFT - ${row?.draft_number}`),
    },
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      cell: (row) => {
        var textValue = (
          <Box className="styledLink" onClick={() => handlePEdit(row)}>
            {pName(row)}
          </Box>
        );
        return <CustomTableCell value={textValue} />;
      },
      selector: (row) => pName(row),
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.practitioners?.map((i) => i?.name)?.toString() || ''} />,
      selector: (row) => row?.doctor_name || '',
    },
    {
      name: 'Insurance Company',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.insurance_information?.insurance_name || ''} />,
      selector: (row) => row?.insurance_information?.insurance_name || '',
    },
    {
      name: 'Action',
      cell: (row) => <CompletedApprovalTableAction selectedItem={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <DataTable
        title=""
        columns={tableColums}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={DataTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
      />
      {show && <CompletedAprUpdateModal open={show} close={() => setShow(false)} selectedId={selected?.id} />}
    </>
  );
};

export default CompletedApprovalTable;
