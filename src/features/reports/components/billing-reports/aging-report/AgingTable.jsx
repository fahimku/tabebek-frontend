import { Tooltip } from '@material-ui/core';
import { Box } from '@mui/material';
import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getFixedAmount } from 'src/constants/helper';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const AgingTable = ({ tableData, filters, titles, loading }) => {
  const navigate = useNavigate();
  const [newValue, setNewValue] = useState([]);

  useEffect(() => {
    var newArr = [];
    newArr.push({
      name: 'Patient Name',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.patient_mrn || ''} - ${row?.patient_name || ''}` || '-'} />,
      // cell: (row) => {
      //   const iValue = (
      //     <Box
      //       className="styledLink"
      //       onClick={() => {
      //         navigate(`/patient/update/${row?.patient_id}`);
      //       }}
      //     >
      //       {`${row?.patient_mrn || ''} - ${row?.patient_name || ''}` || '-'}
      //     </Box>
      //   );
      //   return (
      //     <Tooltip title="Go to file">
      //       <CustomTableCell value={iValue} />
      //     </Tooltip>
      //   );
      // },

      selector: (row) => (
        <Tooltip placement="left" title={`${row?.patient_mrn || ''} - ${row?.patient_name || ''}` || ''}>
          <span>{`${row?.patient_mrn || ''} - ${row?.patient_name || ''}` || '-'}</span>
        </Tooltip>
      ),
    });
    newArr.push({
      name: 'Patient ID',
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_id || '-',
    });
    newArr.push({
      name: 'Nationality',
      sortable: false,
      omit: false,
      selector: (row) => row?.country || '-',
    });
    titles?.slice(2, titles?.length - 1)?.map((item, index) => {
      newArr.push({
        name: item,
        sortable: false,
        omit: false,
        selector: (row) => getFixedAmount(row?.ageign_data[index]) || 0,
      });
    });
    titles?.slice(titles?.length - 1, titles?.length)?.map((item, index) => {
      newArr.push({
        name: item,
        sortable: false,
        omit: false,
        selector: (row) => getFixedAmount(row?.total) || 0,
      });
    });
    setNewValue(newArr);
  }, [titles]);

  return (
    <>
      <DataTable
        title={filters}
        columns={newValue}
        data={tableData}
        pagination
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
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
    </>
  );
};

export default AgingTable;
