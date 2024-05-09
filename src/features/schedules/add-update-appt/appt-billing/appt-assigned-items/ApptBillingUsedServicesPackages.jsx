import React from 'react';
import { Box } from '@mui/material';
import { useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';

const handleNetAmt = (row) => {
  var sGrossAmt = getGrossAmount(row?.quantity, row?.price);
  var sDiscAmt = getDiscountAmount(row?.discount, row?.quantity, row?.price);
  var sNetBeforeVat = sGrossAmt - sDiscAmt;
  var sVatAmt = (sNetBeforeVat / 100) * row?.tax;

  var sVatExmpt = row?.vat_exemption > 0 ? sVatAmt : 0;
  var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;
  // console.log(sNetAmt, sVatExmpt, sNetBeforeVat, row?.vat_exemption, sVatAmt);

  return sNetAmt;
};

const InnerPackageServices = ({ selectedItem }) => {
  const { apptModalDetails } = useSelector((state) => state.AddUpdateApptSlice);
  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => `SER - ${row?.code}` || '',
    },
    {
      name: 'Qty',
      sortable: false,
      selector: (row) => row?.quantity || '',
    },
    {
      name: 'Desc.',
      sortable: false,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Price',
      sortable: false,
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: 'Status',
      omit: apptModalDetails?.patient_type === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.net_amount || 0,
    },
  ];
  return (
    <>
      <DataTable
        title=""
        columns={tableColums}
        data={selectedItem?.services}
        direction="auto"
        responsive
        subHeaderAlign="right"
        fixedHeader
        highlightOnHover
        pointerOnHover
        dense
      />
    </>
  );
};

const ApptBillingUsedServicesPackages = () => {
  const { singlebillApptUsedList, apptModalDetails } = useSelector((state) => state.AddUpdateApptSlice);

  // console.log(singlebillApptUsedList);

  const tableColums = [
    // {
    //   name: 'Invoice',
    //   sortable: false,
    //   selector: (row) =>
    //     row?.invoice_number
    //       ? row?.invoice_number
    //       : row?.performa_number
    //         ? row?.performa_number
    //         : row?.draft_number || '-',
    // },
    {
      name: 'Code',
      sortable: false,
      grow: 0,
      selector: (row) => (row?.type === 'Service' ? `SER - ${row?.code}` : `PKG - ${row?.code}` || ''),
    },
    {
      name: 'Desc.',
      sortable: false,
      grow: 3,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || 0,
    },
    {
      name: 'quantity',
      sortable: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => handleNetAmt(row) || 0,
    },
    {
      name: 'Status',
      omit: apptModalDetails?.patient_type === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.invoice_status || 0,
    },
  ];

  const ExpandedComponent = ({ data }) => <InnerPackageServices selectedItem={data} />;

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={singlebillApptUsedList}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          expandableRows
          expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
          expandableRowsComponent={ExpandedComponent}
        />
      </Box>
    </>
  );
};

export default ApptBillingUsedServicesPackages;
