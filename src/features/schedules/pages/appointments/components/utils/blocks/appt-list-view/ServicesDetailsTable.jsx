import { Box } from '@mui/material';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';

const ServicesDetailsTable = ({ selectedItem }) => {
  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      width: '100px',
      selector: (row) => row?.code || '-',
    },
    {
      name: 'Nphies Code',
      sortable: false,
      selector: (row) => row?.nphies_code || '-',
    },
    {
      name: 'Descripton',
      width: '15.625rem',
      sortable: false,
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Qty',
      sortable: false,
      selector: (row) => row?.delivery_note_quantity?.total_note || '0',
    },
    {
      name: 'Delivered Qty',
      sortable: false,
      selector: (row) => row?.delivery_note_quantity?.completed_note || '0',
    },
    {
      name: 'price',
      sortable: false,
      selector: (row) => row?.price || '0',
    },
    {
      name: 'Discount',
      sortable: false,
      selector: (row) => row?.discount || '0',
    },
    {
      name: 'Discount Amount ',
      sortable: false,
      selector: (row) => row?.discount_amount || '0',
    },
  ];
  return (
    <>
      <Box
        sx={{
          margin: '1rem',
          border: (t) => `1px solid ${t.palette.gray.light}`,
          borderRadius: '10px',
        }}
      >
        <DataTable
          title=""
          columns={tableColums}
          data={selectedItem?.services || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          dense
          customStyles={customStyles}
        />
      </Box>
    </>
  );
};
export default ServicesDetailsTable;
