import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import DoubleCheckModal from 'src/features/schedules/components/DoubleCheckModal';

const NotSubmittedDataModel = ({ returnedData, open, close }) => {
  return (
    <>
      <DoubleCheckModal open={open} close={close} title={t('please_check_these_appointments_data')}>
        <Grid item xs={12}>
          {returnedData?.map((i) => {
            return (
              <>
                <h4>{`${t('appt_no')} ${i?.appointment_information?.appointment_id}`}</h4>
                <h4>{`${t('patient')} ${i?.appointment_information?.patient_name}`}</h4>
                <p
                  style={{
                    color: 'red',
                  }}
                >
                  {i?.message}
                </p>
              </>
            );
          })}
        </Grid>
      </DoubleCheckModal>
    </>
  );
};

export default NotSubmittedDataModel;
