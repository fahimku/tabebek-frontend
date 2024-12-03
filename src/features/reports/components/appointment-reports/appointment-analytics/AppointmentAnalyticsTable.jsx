import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const AppointmentAnalyticsTable = ({ tableData, loading }) => {
  const [tableColumns, setTableColumns] = useState([]);

  useEffect(() => {
    if (tableData && tableData.length > 0) {
      let total = [];
      const columnArr = tableData[0]?.analytics_report?.map(({ title }, index) => {
        return {
          // name: title + ' ' + (index + 1),
          name: title,
          sortable: false,
          selector: (row) => {
            var report = 0;
            if (row?.analytics_report?.length > 0) {
              report = (row?.analytics_report[index] && row?.analytics_report[index]?.count) || 0;
              total.push(Number(report));
            }
            return report;
          },
        };
      });

      const copyArr = [
        {
          name: 'Practitioner',
          sortable: false,
          selector: (row) => row.name,
          cell: (row) => <CustomTableCell value={`${row.name || ''}`} />,
        },
        ...(columnArr || []), // Ensure columnArr is an array before spreading it
        // {
        //   name: 'Total',
        //   sortable: false,
        //   selector: (row) => total.reduce((accumulator, currentValue) => accumulator + currentValue, 0),
        // },
      ];

      // console.log('copyArr', copyArr);
      setTableColumns(copyArr);
    }
  }, [tableData]);

  return (
    <>
      <DataTable
        title=""
        columns={tableColumns}
        data={tableData}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        pagination
        paginationComponent={DataTablePagination}
        direction="auto"
        responsive
        subHeaderAlign="right"
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default AppointmentAnalyticsTable;
