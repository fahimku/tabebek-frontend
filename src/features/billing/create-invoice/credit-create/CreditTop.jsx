import React from 'react';
import { Grid, Typography } from '@mui/material';
import { CollapseStyle } from 'src/services/shared/sharedStyle';
import StatusChip from '../../blocks/invoice-blocks/invoice-table/StatusChip';

const CreditTop = ({ selectedItem, isStatus }) => {
  return (
    <Grid
      container
      sx={{
        padding: '1rem',
        backgroundColor: 'rgb(244, 246, 248)',
      }}
    >
      <Grid
        item
        xs={12}
        sx={{
          display: 'flex',
          justifyContent: 'flex-end',
        }}
      >
        {isStatus && <StatusChip row={selectedItem} />}
      </Grid>
      <Grid item xs={12} md={6} xl={3}>
        <CollapseStyle>
          <Typography className="title">Name:</Typography>
          <Typography className="content">
            {`${selectedItem?.patient_information?.patient_mrn} - ${
              selectedItem?.patient_information?.first_name || ''
            } ${selectedItem?.patient_information?.family_name || ''} ` || '-'}
          </Typography>
        </CollapseStyle>
        <CollapseStyle>
          <Typography className="title">ID/Iqama No:</Typography>
          <Typography className="content">{selectedItem?.patient_information?.iqama_id_no || '-'}</Typography>
        </CollapseStyle>
        <CollapseStyle>
          <Typography className="title">Nationality:</Typography>
          <Typography className="content">{selectedItem?.patient_information?.name || '-'}</Typography>
        </CollapseStyle>
        <CollapseStyle>
          <Typography className="title">Bill Type:</Typography>
          <Typography className="content"> {selectedItem?.patient_type || '-'}</Typography>
        </CollapseStyle>
        <CollapseStyle>
          <Typography className="title">Appointment Id:</Typography>
          <Typography className="content">{selectedItem?.appointment_id || '-'}</Typography>
        </CollapseStyle>
        <CollapseStyle>
          <Typography className="title">Practitioner:</Typography>
          <Typography className="content">{selectedItem?.staff_information?.name || '-'}</Typography>
        </CollapseStyle>
      </Grid>

      {selectedItem?.patient_type === 'Credit' && (
        <Grid item xs={12} md={6} xl={3}>
          <CollapseStyle>
            <Typography className="title">Credit Company Name:</Typography>
            <Typography className="content">
              {selectedItem?.insurance_creditor_info?.credit_company_information?.name || '-'}
            </Typography>
          </CollapseStyle>
        </Grid>
      )}
    </Grid>
  );
};

export default CreditTop;
