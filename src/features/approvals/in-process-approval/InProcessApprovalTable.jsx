import React, { useState } from 'react';
import DataTable from 'react-data-table-component';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import InProcessApprovalTableAction from './InProcessApprovalTableAction';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import moment from 'moment';
import { useDispatch } from 'react-redux';
import InprocessModal from '../utils/inprocess-modal';
import { Box } from '@mui/material';
import { ViewInprocessApr } from '../config/ApprovalApi';
import { useNavigate } from 'react-router-dom';
import { renderOption } from 'src/utils/formateStrings';

const InProcessApprovalTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const pName = (row) => {
    var pName = `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''}`;
    return pName;
  };

  const [selected, setSelected] = useState(null);
  const [show, setShow] = useState(false);

  const handleEdit = (row) => {
    dispatch(ViewInprocessApr(row?.id));
    setSelected(row);
    setShow(true);
  };
  const handleSOEdit = (row) => {
    navigate(`/billing/update-service-order/${row?.id}`, {
      state: {
        isView: false,
        status: 'Draft',
        billType: 'Insurance',
      },
    });
  };

  const handlePEdit = (row) => {
    navigate(`/patient/update/${row?.patient_information?.id}`);
  };

  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleEdit(row)}>
            {row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : ''}
          </Box>
        );
      },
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
      cell: (row) => (
        <CustomTableCell
          value={renderOption(row?.insurance_information) || row?.insurance_information?.insurance_name || ''}
        />
      ),
      selector: (row) => renderOption(row?.insurance_information) || row?.insurance_information?.insurance_name || '',
    },
    // {
    //   name: 'Status',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.question_count || '',
    // },
    {
      name: 'Action',
      cell: (row) => <InProcessApprovalTableAction selectedItem={row} />,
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
      {show && <InprocessModal open={show} close={() => setShow(false)} selectedId={selected?.id} />}
    </>
  );
};

export default InProcessApprovalTable;
