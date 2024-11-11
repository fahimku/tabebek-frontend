import React from 'react';
import { t } from 'i18next';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import ApptFormsModalTable from './ApptFormsModalTable';

const ApptFormsModal = ({ open, close, tempType }) => {
  return (
    <>
      <MuiSideModal open={open} close={close} title={t('Forms')} width={40}>
        <ApptFormsModalTable tempType={tempType} close={close} />
      </MuiSideModal>
    </>
  );
};

export default ApptFormsModal;
