import { Box } from '@mui/material';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { fNumber } from 'src/utils/formatNumber';

const ServicesDetailsTable = ({ selectedItem }) => {
  const handleNetAmt = (row) => {
    var discAmt = getDiscountAmount(row?.discount, row?.delivery_note_quantity?.total_note, row?.price);
    var grossAmt = getGrossAmount(row?.delivery_note_quantity?.total_note, row?.price);
    var netAmt = grossAmt - discAmt + (row?.vat - row?.vat_exemption);
    return fNumber(netAmt);
  };
  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      grow: 0,
      selector: (row) => (row?.type === 'Service' ? `SER - ${row?.code}` : `PKG - ${row?.code}` || '-'),
    },
    {
      name: 'Desc.',
      sortable: false,
      grow: 3,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Type',
      sortable: false,
      selector: (row) => row?.service_type || '-',
    },
    {
      name: 'Classification',
      sortable: false,
      grow: 3,
      selector: (row) => row?.classification || '-',
      minWidth: '9.375rem',
    },
    {
      name: 'Qty',
      sortable: false,
      selector: (row) => row?.delivery_note_quantity?.total_note || 0,
    },
    {
      name: 'Delivered Qty',
      sortable: false,
      selector: (row) => {
        var v1 = Number(row?.delivery_note_quantity?.completed_note || 0);
        var v2 = Number(row?.credit_note_qty || 0);
        // return v1 > 0 ? v1 - v2 : 0;
        return v1;
      },
    },
    {
      name: 'Gross Amt.',
      sortable: false,
      selector: (row) => fNumber(getGrossAmount(row?.delivery_note_quantity?.total_note, row?.price)) || '0',
    },
    {
      name: 'Discount Amt.',
      sortable: false,
      selector: (row) => getDiscountAmount(row?.discount, row?.delivery_note_quantity?.total_note, row?.price) || '0',
    },
    {
      name: 'Vat Amt.',
      sortable: false,
      selector: (row) => fNumber(row?.vat - row?.vat_exemption) || '0',
    },
    {
      name: 'Net Amount',
      sortable: false,
      cell: (row) => handleNetAmt(row) || '0',
      selector: (row) => handleNetAmt(row) || '0',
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
