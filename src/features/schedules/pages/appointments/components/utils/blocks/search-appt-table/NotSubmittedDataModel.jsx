import { Grid } from '@mui/material';
import React from 'react';
import DoubleCheckModal from 'src/features/schedules/components/DoubleCheckModal';

const NotSubmittedDataModel = ({ returnedData, open, close }) => {
  return (
    <>
      <DoubleCheckModal open={open} close={close} title="Please check these appointments data:">
        <Grid item xs={12}>
          {returnedData?.map((i) => {
            return (
              <>
                <h4>{`Appointment No. ${i?.appointment_information?.appointment_id}`}</h4>
                <h4>{`Patient: ${i?.appointment_information?.patient_name}`}</h4>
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
