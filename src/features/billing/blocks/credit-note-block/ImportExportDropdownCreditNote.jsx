import { IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';

import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

import { useDispatch } from 'react-redux';
import moment from 'moment';
import { creditNoteExport } from '../../config/BillingApi';
import { getDateFormate, getFixedAmount } from 'src/constants/helper';
import { companyType } from './CreditNoteListTable';

const ImportExportDropdownCreditNote = ({ watch }) => {
  const [show, setShow] = useState(null);
  const dispatch = useDispatch();

  const downloadExcel = async () => {
    const body = {
      start_date: watch('start_date') ? moment(watch('start_date')).format('DD-MM-YYYY') : watch('start_date'),
      end_date: watch('end_date') ? moment(watch('end_date')).format('DD-MM-YYYY') : watch('end_date'),

      patient_id: watch('patient_id'),
      bill_type: watch('bill_type'),
      draft_number: watch('draft_number'),
      credit_number: watch('credit_number'),
      credit_note_status: watch('credit_note_status'),
      created_by_id: watch('created_by_id'),
      approved_by_id: watch('approved_by_id'),
    };
    dispatch(creditNoteExport(body))
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array

        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            result.push([
              `Note - ${row?.credit_number ? row?.credit_number : row?.draft_number || ''}`,

              `INV - ${row?.invoice_information?.invoice_number}` || '-',
              row?.create_date ? getDateFormate(new Date(row?.create_date)) : '',

              `${row?.patient_mrn || '-'} - ${row?.first_name || ''} ${row?.family_name || ''} `,
              companyType(row)?.newValue || '',
              row?.actual_type || '-',
              getFixedAmount(companyType(row)?.totalNet) || 0,
              row?.credit_note_status,
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            ['No', 'Invoice', 'Date', 'Patient', 'Customer', 'Bill Type', 'Amount', 'Status'],
            ...(flattenedArray || []),
          ],
          'CreditNotes'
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

export default ImportExportDropdownCreditNote;
