import React from 'react';
import { Box } from '@mui/material';
import { useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { getFixedAmount } from 'src/constants/helper';
import { t } from 'i18next';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';

const ApptSOTable = () => {
  const { apptSoList } = useSelector((state) => state.AddUpdateApptSlice);

  // console.log(apptSoList, 'apptSoList');

  const tableColums = [
    {
      name: t('#'),
      sortable: false,
      grow: 0,
      selector: (row) => (row?.order_number ? `SO - ${row?.order_number}` : `SO - ${row?.draft_number}`),
    },
    {
      name: t('Net Amt.'),
      sortable: false,
      selector: (row) => getFixedAmount(row?.net_amount) || 0,
    },
    {
      name: t('Receipt Amt.'),
      sortable: false,
      selector: (row) => getFixedAmount(row?.receipt_amount) || 0,
    },
    {
      name: t('Due Amt.'),
      sortable: false,
      selector: (row) => getFixedAmount(row?.pending_amount) || 0,
    },
    {
      name: t('status'),
      sortable: false,
      cell: (row) => handleStatus(row?.status) || '',
    },
  ];

  // const ExpandedComponent = ({ data }) => <InnerPackageServices selectedItem={data} />;

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={apptSoList}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          // expandableRows
          // expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
          // expandableRowsComponent={ExpandedComponent}
        />
      </Box>
    </>
  );
};

export default ApptSOTable;

// const InnerPackageServices = ({ selectedItem }) => {
//   const { apptModalDetails } = useSelector((state) => state.AddUpdateApptSlice);
//   const tableColums = [
//     {
//       name: t('code'),
//       sortable: false,
//       selector: (row) => `SER - ${row?.code}` || '',
//     },
//     {
//       name: t('qty'),
//       sortable: false,
//       selector: (row) => row?.quantity || '',
//     },
//     {
//       name: t('desc'),
//       sortable: false,
//       selector: (row) => row?.english_description || '',
//     },
//     {
//       name: t('price'),
//       sortable: false,
//       selector: (row) => row?.price || 0,
//     },
//     {
//       name: t('net_amt'),
//       sortable: false,
//       selector: (row) => getFixedAmount(row?.net_amount),
//     },
//     {
//       name: t('status'),
//       omit: apptModalDetails?.patient_type === 'Insurance' ? false : true,
//       sortable: false,
//       selector: (row) => row?.net_amount || 0,
//     },
//   ];
//   return (
//     <>
//       <DataTable
//         title=""
//         columns={tableColums}
//         data={selectedItem?.services}
//         direction="auto"
//         responsive
//         subHeaderAlign="right"
//         fixedHeader
//         highlightOnHover
//         pointerOnHover
//         dense
//       />
//     </>
//   );
// };
