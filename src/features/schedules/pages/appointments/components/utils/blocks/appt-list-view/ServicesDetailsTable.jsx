import { Box } from '@mui/material';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';

const ServicesDetailsTable = ({ selectedItem }) => {
  const tableColums = [
    {
      name: 'Service Code',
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
      name: 'Service Descripton',
      width: '15.625rem',
      sortable: false,
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Service Type',
      sortable: false,
      selector: (row) => row?.service_type || '-',
    },
    {
      name: 'Classification',
      sortable: false,
      selector: (row) => row?.classification || '-',
      minWidth: '9.375rem',
    },
    {
      name: 'Sub Classification',
      sortable: false,
      selector: (row) => row?.sub_classification || '-',
      minWidth: '9.375rem',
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
    {
      name: 'Net Amount',
      sortable: false,
      selector: (row) => row?.net_amount || '0',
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
