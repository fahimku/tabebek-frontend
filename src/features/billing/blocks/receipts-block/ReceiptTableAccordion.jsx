import React from 'react';
import { Grid, Typography } from '@mui/material';
import { CollapseStyle } from 'src/services/shared/sharedStyle';

const ReceiptTableAccordion = ({ selectedItem }) => {
  console.log(selectedItem)
  return (
    <>
      <Grid
        container
        sx={{
          padding: '1rem',
          backgroundColor: 'rgb(244, 246, 248)',
        }}
      >
        <Grid item xs={12} md={6} xl={3}>
          <CollapseStyle>
            <Typography className="title">Name:</Typography>
            <Typography className="content">
              {`${selectedItem?.patient_information?.patient_mrn} - ${selectedItem?.patient_information?.first_name || ''
                } ${selectedItem?.patient_information?.family_name || ''} ` || '-'}
            </Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">ID/Iqama No:</Typography>
            <Typography className="content">{selectedItem?.patient_information?.iqama_id_no || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Nationality:</Typography>
            <Typography className="content">{selectedItem?.patient_information?.country_information?.name || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Bill Type:</Typography>
            <Typography className="content">{selectedItem?.patient_type || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Appointment Id:</Typography>
            <Typography className="content">{selectedItem?.appointment_id || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Created By:</Typography>
            <Typography className="content">{`${selectedItem?.created_information?.name} ${selectedItem.create_date}` || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Approved By:</Typography>
            <Typography className="content">{`${selectedItem?.approved_information?.name} ${selectedItem.approve_date}` || '-'}</Typography>
          </CollapseStyle>
        </Grid>
        {/* <Grid item xs={12} md={6} xl={3}>
          <CollapseStyle>
            <Typography className="title">Insurance Company:</Typography>
            <Typography className="content">{selectedItem?.insurance_company_information?.name}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Policy Holder:</Typography>
            <Typography className="content">{selectedItem?.policy_information?.policy_holder_name || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Policy Number:</Typography>
            <Typography className="content">{selectedItem?.policy_information?.policy_number || '-'}</Typography>
          </CollapseStyle>
        </Grid> */}
      </Grid>
    </>
  );
};

export default ReceiptTableAccordion;
