import { Box } from '@mui/material';
import { t } from 'i18next';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { fNumber } from 'src/utils/formatNumber';

const ServicesDetailsTable = ({ selectedItem }) => {
  const handleNetAmt = (row) => {
    var reqQty = parseFloat(row?.requested_qty || 0);
    var reqDiscAmt = parseFloat(row?.requested_discount || 0);
    var iDiscAmt = (reqDiscAmt / reqQty) * row?.quantity;
    var discAmt =
      row?.discount_type === 'AMT'
        ? parseInt(iDiscAmt || 0)
        : getDiscountAmount(row?.discount, row?.quantity, row?.price);
    var grossAmt = getGrossAmount(row?.quantity, row?.price);
    var singleVat = parseInt(row?.vat || 0) / parseInt(row?.actual_quantity || 0);
    var singleVatExmpt = row?.vat_exemption > 0 ? singleVat : 0;
    var netAmt = grossAmt - discAmt + (singleVat - singleVatExmpt);
    return { netAmt, singleVat };
  };

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      grow: 0,
      cell: (row) => {
        var code = '-';
        if (row?.bill_type === 'Insurance') {
          code = row?.code;
        } else {
          if (row?.type === 'Service') {
            code = `${t('ser')} - ${row?.code}`;
          } else {
            code = `${t('pkg')} - ${row?.code}`;
          }
        }
        return <CustomTableCell value={`${code}`} />;
      },
      selector: (row) => {
        var code = '-';
        if (row?.bill_type === 'Insurance') {
          code = row?.code;
        } else {
          if (row?.type === 'Service') {
            code = `${t('ser')} - ${row?.code}`;
          } else {
            code = `${t('pkg')} - ${row?.code}`;
          }
        }
        return <CustomTableCell value={`${code}`} />;
      },
    },
    {
      name: t('desc'),
      sortable: false,
      grow: 3,
      cell: (row) => <CustomTableCell value={row?.english_description || ''} />,
      selector: (row) => row?.english_description || '-',
    },
    {
      name: t('type'),
      name: 'Type',
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.service_type || ''} />,
      selector: (row) => row?.service_type || '-',
    },
    {
      name: t('classification'),
      sortable: false,
      grow: 3,
      cell: (row) => <CustomTableCell value={row?.classification || ''} />,
      selector: (row) => row?.classification || '-',
      minWidth: '9.375rem',
    },
    {
      name: t('qty'),
      sortable: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: t('delivered_qty'),
      sortable: false,
      selector: (row) => {
        // var v1 = Number(row?.delivery_note_quantity?.completed_note || 0);
        // var v2 = Number(row?.credit_note_qty || 0);
        // return v1 > 0 ? v1 - v2 : 0;
        // when credit note qty came need to change.
        return row?.inv_qty;
      },
    },
    {
      name: t('gross_amt'),
      sortable: false,
      selector: (row) => fNumber(getGrossAmount(row?.quantity, row?.price)) || '0',
    },
    {
      name: t('discount_amt'),
      name: 'Discount Amt.',
      sortable: false,
      cell: (row) => {
        var reqQty = parseFloat(row?.requested_qty || 0);
        var reqDiscAmt = parseFloat(row?.requested_discount || 0);
        var iDiscAmt = (reqDiscAmt / reqQty) * row?.quantity;
        var discAmt =
          row?.discount_type === 'AMT'
            ? fNumber(iDiscAmt || 0)
            : getDiscountAmount(row?.discount, row?.quantity, row?.price);
        return fNumber(discAmt) || '0';
      },
      selector: (row) => {
        var reqQty = parseFloat(row?.requested_qty || 0);
        var reqDiscAmt = parseFloat(row?.requested_discount || 0);
        var iDiscAmt = (reqDiscAmt / reqQty) * row?.quantity;
        var discAmt =
          row?.discount_type === 'AMT'
            ? fNumber(iDiscAmt || 0)
            : getDiscountAmount(row?.discount, row?.quantity, row?.price);
        return fNumber(discAmt) || '0';
      },
    },
    {
      name: t('vat_amt'),
      sortable: false,
      cell: (row) => fNumber(handleNetAmt(row)?.singleVat) || '0',
      selector: (row) => fNumber(handleNetAmt(row)?.singleVat) || '0',
      // selector: (row) => fNumber(row?.vat - row?.vat_exemption) || '0', // previous we are doing like this.
    },
    {
      name: t('net_amt'),
      sortable: false,
      cell: (row) => fNumber(handleNetAmt(row)?.netAmt) || '0',
      selector: (row) => fNumber(handleNetAmt(row)?.netAmt) || '0',
    },
  ];
  return (
    <>
      <Box
        sx={{
          margin: '1rem',
          border: (t) => `1px solid ${t.palette.grey[300]}`,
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
