import { IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import { useDispatch } from 'react-redux';
import { fNumber } from 'src/utils/formatNumber';
import { getDateFormate } from 'src/constants/helper';
import { invoiceExport } from '../config/InvoiceApi';
import moment from 'moment';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import { checkInvoiceType } from 'src/features/sales/pages/sales-invoice/sales-invoice-table';

const ImportExportDropdown = () => {
  const dispatch = useDispatch();
  const { invFilterObj } = useSelector((state) => state.InvoiceSlice);

  const [show, setShow] = useState(null);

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
    var sDate = invFilterObj.start_date ? moment(invFilterObj.start_date).format('DD-MM-YYYY') : '';
    var eDate = invFilterObj.end_date ? moment(invFilterObj.end_date).format('DD-MM-YYYY') : '';

    const body = {
      ...invFilterObj,
      start_point: 0,
      limit: 1000000,
      invoice_number: invFilterObj?.invoice_number || '',
      search: invFilterObj?.search || '',
      bill_type: invFilterObj?.bill_type || '',
      start_date: sDate,
      end_date: eDate,
      patient_id: invFilterObj?.patient_id?.id || '',
      staff_id: invFilterObj?.staff_id?.id || '',
      draft_number: invFilterObj?.draft_number || '',
      created_by_id: invFilterObj?.created_by_id?.id || '',
      approved_by_id: invFilterObj?.approved_by_id?.id || '',
      invoice_status: invFilterObj?.invoice_status || '',
      section: invFilterObj?.section || ""
    };
    dispatch(invoiceExport(body))
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array

        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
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
                      ? row?.cash_invoice_information?.pending_amount + row?.performa_invoice_information?.net_insurance_receivable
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
            result.push([
              row?.invoice_status !== 'Draft' ? `INV-${row?.invoice_number}` : `DRFT-${row?.draft_number}` || '-',
              row?.create_date ? moment(row?.create_date).format("DD-MM-YYYY") : '',
              `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''}`,
              `${row?.practitioners[0]?.name || '-'} `,
              `${row?.practitioners[0]?.speciality?.name || '-'} `,
              insuranceValue(row)?.newValue || '-',
              checkInvoiceType(row) || "-",
              fNumber(insuranceValue(row)?.totalNet) || 0,
              fNumber(row?.cash_invoice_information?.receipt_amount + row?.cash_invoice_information?.credit_applied) || 0,
              row?.invoice_status !== 'Draft'
                ? fNumber(row?.cash_invoice_information?.pending_amount)
                : fNumber(insuranceValue(row)?.totalDue) || 0,
              row?.zatca_information || "-",
              row?.verify_status ? 'Verified' : 'Unverified',
              row?.invoice_status || "-"
              // row.actual_type, // bad me chang kr ne kaa he
              // 'Cash', // bad me chang kr ne kaa he
              // fNumber(row?.cash_invoice_information?.receipt_amount + row?.cash_invoice_information?.credit_applied) ||
              // 0,
              // row?.invoice_status !== 'Draft'
              //   ? fNumber(row?.cash_invoice_information?.pending_amount)
              //   : fNumber(insuranceValue(row)?.totalDue) || 0,
              // row?.invoice_status,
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
              'Speciality',
              'Customer',
              'Bill Type',
              'Net Amount',
              'Receipt Amount',
              'Due Amt.',
              'Zatca status',
              'Verified status',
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
        <MenuItem >{t('Export as pdf')}</MenuItem>
        <MenuItem onClick={() => downloadExcel()}>{t('Export as excel ')}</MenuItem>
      </DropDown>
    </>
  );
};

export default ImportExportDropdown;
