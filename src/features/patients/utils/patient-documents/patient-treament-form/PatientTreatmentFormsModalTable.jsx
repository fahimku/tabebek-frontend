import React from 'react';
import { IconButton } from '@mui/material';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { handleTreatmentNote } from 'src/features/clinical/config/ClinicalSlice';

const TreatmentFormAction = ({ row }) => {
  const dispatch = useDispatch();
  const handleAdd = () => {
    dispatch(
      storeAppointmentTemplateNote({
        check: 'ADD',
        newValue: { ...row, status: 'Pending' },
      })
    );
    console.log(row)
  };

  return (
    <IconButton onClick={handleAdd}>
      <AddBoxIcon />
    </IconButton>
  );
};

const PatientTreatmentFormsModalTable = () => {
  // Static data for the three rows
  const staticData = [
    {
      id: 1,
      name: '924IJU',
      version_code: 'V1',
      template_code: 'TC1',
      template_type: 'For Assesment Form',
    },
    {
      id: 2,
      name: 'Form Checking',
      version_code: 'V1',
      template_code: 'TC2',
      template_type: 'For Assesment Form',
    },
    {
      id: 3,
      name: 'Form Patient',
      version_code: 'V1',
      template_code: 'TC3',
      template_type: 'For Assesment Form',
    },
  ];

  const tableColumns = [
    {
      name: t('Name'),
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.name || ''} />,
      selector: (row) => row?.name || '',
    },
    {
      name: t('Version Code'),
      sortable: false,
      selector: (row) => row?.version_code || '',
    },
    {
      name: t('Template Code'),
      sortable: false,
      selector: (row) => row?.template_code || '',
    },
    {
      name: t('Template Type'),
      sortable: false,
      selector: (row) => row?.template_type || '',
    },
    {
      name: t('action'),
      cell: (row) => <TreatmentFormAction row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <StyledDataTable
      columns={tableColumns}
      data={staticData}
      customStyles={tableInputStyle}
      pagination
      noDataComponent={t('No Records Found')}
    />
  );
};

export default PatientTreatmentFormsModalTable;