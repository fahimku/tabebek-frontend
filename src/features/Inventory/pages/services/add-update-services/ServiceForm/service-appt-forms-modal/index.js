import React from 'react';
import { t } from 'i18next';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import ApptFormsModalTable from './ApptFormsModalTable';

const ServiceApptFormsModal = ({ open, close, tempType, formIdForBulk = null }) => {
  return (
    <>
      <MuiSideModal open={open} close={close} title={t('Forms')} width={40}>
        <ApptFormsModalTable tempType={tempType} close={close} formIdForBulk={formIdForBulk} />
      </MuiSideModal>
    </>
  );
};

export default ServiceApptFormsModal;
