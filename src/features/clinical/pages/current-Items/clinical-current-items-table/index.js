import React, { useEffect, useRef, useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box } from '@mui/material';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { boxWrapper, tableInputStyle } from 'src/services/shared/sharedStyle';
import { useDispatch } from 'react-redux';
import CCItemTableAction from './CCItemTableAction';
import { useSelector } from 'react-redux';

const ClinicalCurrentItemsTable = () => {
  const dispatch = useDispatch();

  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [tableData, setTableData] = useState([]);

  useEffect(() => {
    setTableData(SingleAptClinicObj?.service_information);
  }, [SingleAptClinicObj]);

  const tableColums = [
    {
      name: 'code',
      sortable: false,
      omit: false,
      selector: (row) => row?.code || '-',
    },
    // {
    //   name: 'Nphies Code',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.nphies_code || '-',
    // },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => row?.price,
    },
    {
      name: 'Gross',
      sortable: false,
      omit: false,
      selector: (row) => row?.gross_amount,
    },
    {
      name: 'Disc. Amt.',
      sortable: false,
      omit: false,
      selector: (row) => row?.vat,
    },
    {
      name: 'exemption',
      sortable: false,
      omit: false,
      selector: (row) => row?.vat_exemption,
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <CCItemTableAction row={row} index={index} tableData={tableData} setTableData={setTableData} />
      ),
      allowOverflow: true,
      minWidth: '20%',
    },
  ];

  return (
    <>
      <Box sx={[boxWrapper, tableInputStyle]}>
        <DataTable
          title=""
          columns={tableColums}
          data={tableData}
          // pagination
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
      </Box>
    </>
  );
};

export default ClinicalCurrentItemsTable;
