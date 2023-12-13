import React from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import AssignedPatientsTable from './AssignedPatientsTable';
import { t } from 'i18next';

const AssignedPatients = () => {
  return (
    <>
      <AssignedPatientsTable
        data={[1, 2, 3]}
        // filters={filters}
        // handlePerRowsChange={handlePerRowsChange}
        // handlePageChange={handlePageChange}
        // totalRows={invoiceSersPkgsList?.total_rows}
        // loading={loading}
        // invType={invType}
      />
      <MuiSubmitBtn
        variant="text"
        textSize="1rem"
        marginLeft="0px"
        width="9rem"
        type="button"
        startIcon={<AddIcon />}
        text={t('Add Services')}
      />
    </>
  );
};

export default AssignedPatients;
