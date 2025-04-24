import { IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';

import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

import { useDispatch } from 'react-redux';
import moment from 'moment';

import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';
import { receiptExport } from '../../config/BillingApi';

const ImportExportDropdownReceipt = ({ watch }) => {
  const [show, setShow] = useState(null);
  const dispatch = useDispatch();

  const downloadExcel = async () => {
    const body = {
      start_date: watch('start_date') ? moment(watch('start_date')).format('DD-MM-YYYY') : watch('start_date'),
      end_date: watch('end_date') ? moment(watch('end_date')).format('DD-MM-YYYY') : watch('end_date'),
      customer_id: '',
      patient_id: watch('patient_id'),
      draft_number: '',
      receipt_number: watch('receipt_number'),
      insurance_credit_id: '',
      status: '',
      created_by_id: watch('created_by_id'),
      approved_by_id: watch('approved_by_id'),
    };
    dispatch(receiptExport(body))
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array

        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            var title = '';
            var str = row?.payment_method_information
              ?.map((i) => i?.payment_transaction_id)
              ?.filter((id) => !!id) // remove undefined, null, 0, empty strings
              ?.toString();
            if (row?.type === 'Pay' && row?.receipt_status !== 'Draft') {
              title = `Pay - ${row?.receipt_number || ''}`;
            } else if (row?.receipt_status === 'Approved' || row?.receipt_status === 'Cancelled') {
              title = `REC - ${row?.receipt_number || ''}`;
            } else {
              title = `DRFT - ${row?.draft_number || ''}`;
            }
            result.push([
              title,
              row?.create_date ? getDateFormate(new Date(row?.create_date)) : '',

              `${row?.patient_information?.patient_mrn || '-'} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''}  ${
                row?.patient_information?.family_name || ''
              }`,
              row?.customer_id,
              fNumber(row?.advance_amount),
              fNumber(row?.receipt_amount),
              row?.payment_method_information?.map((i) => i?.mode)?.toString() || '-',
              str || '-',
              row?.type || '-',
              row?.section || '-',
              row?.receipt_status || '',
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            [
              'No',
              'Date',
              'Patient',
              'Customer',
              'Advanced Amt.',
              'Receipt Amt.',
              'Payment Method',
              'Reference No.',
              'Payment Type',
              'Ref. Section',
              'Status',
            ],
            ...(flattenedArray || []),
          ],
          'Payments'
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
        <MenuItem>Export as pdf</MenuItem>
        <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
      </DropDown>
    </>
  );
};

export default ImportExportDropdownReceipt;
