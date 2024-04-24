import { IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';

import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import { deliveryNoteExport } from '../config/DeliveryNoteApi';
import { useDispatch } from 'react-redux';
import moment from 'moment';

const ImportExportDropdown = ({ watch }) => {
  const [show, setShow] = useState(null);
  const dispatch = useDispatch();

  const downloadExcel = async () => {
    const body = {
      bill_type: watch('bill_type'),
      patient_id: watch('patient_id'),
      staff_id: watch('staff_id'),
      start_date: watch('start_date') ? moment(watch('start_date')).format('DD-MM-YYYY') : watch('start_date'),
      end_date: watch('end_date') ? moment(watch('end_date')).format('DD-MM-YYYY') : watch('end_date'),
      created_by_id: watch('created_by_id'),
      code: watch('code'),
      approved_by_id: watch('approved_by_id'),
      draft_number: watch('draft_number'),
      delivery_number: watch('delivery_number'),
      status: watch('status'),
    };
    dispatch(deliveryNoteExport(body))
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array

        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            result.push([
              row?.delivery_number
                ? `DN - ${row?.delivery_number}`
                : `DRFT - ${row?.service_order_information?.draft_number}` || '-',
              row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-',
              row?.quantity || '-',
              `${row?.patient_mrn || ''} - ${row?.first_name || ''} ${row?.middle_name || ''} ${
                row?.family_name || ''
              }`,
              row?.grand_total,
              row?.bill_type,
              row?.status || '',
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [['No', 'Date', 'Qty', 'Patient', 'Grand Total', 'Bill Type', 'Status'], ...(flattenedArray || [])],
          'DeliveryNotes'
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
