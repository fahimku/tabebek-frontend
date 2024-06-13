import { IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';

import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

import { useDispatch } from 'react-redux';

import { fNumber } from 'src/utils/formatNumber';
import { getDateFormate } from 'src/constants/helper';
import { checkInvoiceType } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { invoiceExport } from '../config/InvoiceApi';
import moment from 'moment';

const ImportExportDropdown = ({ watch }) => {
  const [show, setShow] = useState(null);
  const dispatch = useDispatch();

  const insuranceValue = (row) => {
    var newValue = '';
    var totalNet = 0;
    var totalDue = 0;

    switch (row?.invoice_type) {
      case 'Insurance':
        newValue = row?.insurance_company_information?.name;
        totalNet = row?.performa_invoice_information?.net_insurance_receivable;
        totalDue = row?.performa_invoice_information?.net_insurance_receivable;
        break;
      case 'Credit':
        newValue = row?.credit_company_information?.name;
        totalNet = row?.credit_invoice_information?.net_credit_receivable;
        totalDue = row?.credit_invoice_information?.net_credit_receivable;
        break;
      case 'Cash Credit':
        newValue = row?.credit_company_information?.name;
        totalNet =
          row?.invoice_status === 'Draft'
            ? row?.cash_invoice_information?.net_amount + row?.credit_invoice_information?.net_credit_receivable
            : row?.cash_invoice_information?.net_amount;
        totalDue =
          row?.invoice_status === 'Draft'
            ? row?.cash_invoice_information?.pending_amount + row?.credit_invoice_information?.net_credit_receivable
            : row?.cash_invoice_information?.pending_amount;
        break;
      case 'Cash Insurance':
        newValue = row?.insurance_company_information?.name;
        totalNet =
          row?.invoice_status === 'Draft'
            ? row?.cash_invoice_information?.net_amount + row?.performa_invoice_information?.net_insurance_receivable
            : row?.cash_invoice_information?.net_amount;
        totalDue =
          row?.invoice_status === 'Draft'
            ? row?.cash_invoice_information?.pending_amount +
              row?.performa_invoice_information?.net_insurance_receivable
            : row?.cash_invoice_information?.pending_amount;
        break;
      case 'Credit Insurance':
        newValue = row?.insurance_company_information?.name;
        totalNet =
          row?.invoice_status === 'Draft'
            ? row?.performa_invoice_information?.net_insurance_receivable +
              row?.credit_invoice_information?.net_credit_receivable
            : row?.performa_invoice_information?.net_insurance_receivable;
        totalDue =
          row?.invoice_status === 'Draft'
            ? row?.performa_invoice_information?.net_insurance_receivable +
              row?.credit_invoice_information?.net_credit_receivable
            : row?.performa_invoice_information?.net_insurance_receivable;
        break;
      default:
        newValue = row?.coinsurance_by_information?.id ? row?.coinsurance_by_information?.name : 'Cash';
        totalNet = row?.cash_invoice_information?.net_amount;
        totalDue = row?.cash_invoice_information?.pending_amount;
    }
    return { newValue, totalNet, totalDue };
  };
  const downloadExcel = async () => {
    const body = {
      invoice_number: watch('invoice_number'),
      search: watch('search'),
      bill_type: watch('bill_type'),
      start_date: watch('start_date') ? moment(watch('start_date')).format('DD-MM-YYYY') : watch('start_date'),
      end_date: watch('end_date') ? moment(watch('end_date')).format('DD-MM-YYYY') : watch('end_date'),
      patient_id: watch('patient_id'),
      staff_id: watch('staff_id'),
      draft_number: watch('draft_number'),
      created_by_id: watch('created_by_id'),
      approved_by_id: watch('approved_by_id'),
      invoice_status: watch('invoice_status'),
    };
    dispatch(invoiceExport(body))
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array

        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            result.push([
              row?.invoice_status !== 'Draft' ? `INV-${row?.invoice_number}` : `DRFT-${row?.draft_number}` || '-',
              row?.create_date ? getDateFormate(new Date(row?.create_date)) : '',
              `${row?.patient_mrn || ''} - ${row?.first_name || ''} ${row?.family_name || ''}`,
              `${row?.staff_information?.name || '-'} `,
              row.actual_type, // bad me chang kr ne kaa he
              'Cash', // bad me chang kr ne kaa he
              fNumber(insuranceValue(row)?.totalNet) || 0,
              fNumber(row?.cash_invoice_information?.receipt_amount + row?.cash_invoice_information?.credit_applied) ||
                0,
              row?.invoice_status !== 'Draft'
                ? fNumber(row?.cash_invoice_information?.pending_amount)
                : fNumber(insuranceValue(row)?.totalDue) || 0,
              row?.invoice_status,
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            [
              'No',
              'Date',
              'Patient',
              'Practitioner',
              'Customer',
              'Bill Type',
              'Net Amount',
              'Receipt Amount',
              'Due Amt.',
              'Status',
            ],
            ...(flattenedArray || []),
          ],
          'Invoices'
        );
      });
  };

  return (
    <>
      <IconButton onClick={(e) => setShow(e.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {/* three dot dropdown */}
      <DropDown ddlist={[]} control={show} setcontrol={setShow}>
        <MenuItem onClick={() => downloadExcel()}>Export</MenuItem>
      </DropDown>
    </>
  );
};

export default ImportExportDropdown;
