import React, { useState } from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { t } from 'i18next';
import AssignServiceTable from './AssignServiceTable';

const AssignServicesSideModal = () => {
  const [show, setShow] = useState(false);
  return (
    <>
      <MuiSubmitBtn
        variant="text"
        textSize="1rem"
        marginLeft="0px"
        width="9rem"
        type="button"
        startIcon={<AddIcon />}
        text={t('Add Services')}
        onClick={() => setShow(true)}
      />
      <MuiSideModal open={show} close={() => setShow(false)} title="Patients">
        <AssignServiceTable
          data={[1, 2, 3]}
          // filters={filters}
          // handlePerRowsChange={handlePerRowsChange}
          // handlePageChange={handlePageChange}
          // totalRows={invoiceSersPkgsList?.total_rows}
          // loading={loading}
          // invType={invType}
        />
      </MuiSideModal>
    </>
  );
};

export default AssignServicesSideModal;
