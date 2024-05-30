import React, { useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

const AppointmentAnalyticsTable = ({ tableData, filters, loading }) => {
  const [tableColumns, setTableColumns] = useState([]);

  useEffect(() => {
    if (tableData && tableData.length > 0) {
      let total = [];
      const columnArr = tableData[0]?.analytics_report.map(({ title }, index) => {
        return {
          // name: title + ' ' + (index + 1),
          name: title,
          sortable: false,
          selector: (row) => {
            const report = (row?.analytics_report[index] && row?.analytics_report[index]?.count) || 0;
            total.push(Number(report));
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

      console.log('copyArr', copyArr);
      setTableColumns(copyArr);
    }
  }, [tableData]);

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColumns}
        data={tableData}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        pagination
        paginationComponent={CustomTablePagination}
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
