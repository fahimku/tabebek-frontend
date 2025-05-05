import { IconButton, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import moment from 'moment';
import { t } from 'i18next';

const JLTableImportExportDropdown = () => {
  const dispatch = useDispatch();
  const { soFilterObj } = useSelector((state) => state.ServiceOrderSlice);

  const [show, setShow] = useState(null);

  const downloadExcel = async () => {
    return;
    var sDate = soFilterObj.start_date ? moment(soFilterObj.start_date).format('DD-MM-YYYY') : '';
    var eDate = soFilterObj.end_date ? moment(soFilterObj.end_date).format('DD-MM-YYYY') : '';
    const body = {
      ...soFilterObj,
      start_date: sDate,
      end_date: eDate,
      patient_id: soFilterObj.patient_id?.id || '',
      staff_id: soFilterObj.staff_id?.id || '',
      created_by_id: soFilterObj.created_by_id?.id || '',
    };

    const flattenedArray =
      data?.data &&
      data?.data?.length > 0 &&
      data?.data?.reduce((result, row) => {
        // Add speciality to the result array
        result.push([
          row?.order_number ? `Order - ${row?.order_number || ''}` : `DRFT - ${row?.draft_number || ''}` || '-',
          row?.create_date ? moment(row?.create_date) : '',
          row?.appt_class_information?.appointment_id || '',
          row?.quantity || '',
          `${row?.patient_mrn || '-'} - ${row?.first_name || ''} ${row?.family_name || ''} `,
          row?.staff_information?.name || '',
          row?.bill_type || '',
          row?.status || '',
        ]);

        return result;
      }, []);

    await handleDownloadXLSX(
      [['No', 'Date', 'Appt. ID', 'Qty', 'Patient', 'Practitioner', 'Bill Type', 'Status'], ...(flattenedArray || [])],
      'ServiceOrder'
    );
  };

  return (
    <>
      <IconButton onClick={(e) => setShow(e.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {/* three dot dropdown */}
      <DropDown ddlist={[]} control={show} setcontrol={setShow}>
        <MenuItem onClick={() => downloadExcel()}>{t('export')}</MenuItem>
      </DropDown>
    </>
  );
};

export default JLTableImportExportDropdown;
