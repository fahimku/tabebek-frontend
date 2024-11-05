import React from 'react';
import { t } from 'i18next';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import ApptFormsModalTable from './ApptFormsModalTable';

const ApptFormsModal = ({ open, close }) => {
  return (
    <>
      <MuiSideModal open={open} close={close} title={t('Forms')} width={40}>
        <ApptFormsModalTable />
      </MuiSideModal>
    </>
  );
};

export default ApptFormsModal;
