import React from 'react';
import { Grid, Typography } from '@mui/material';
import { getDateFormate } from 'src/constants/helper';
import { CollapseStyle } from 'src/services/shared/sharedStyle';
import moment from 'moment';
// import ServiceOrderView from './ServiceOrderView';
// import { useSelector } from 'react-redux';

const PendingAccordionDetails = ({ selectedItem }) => {
  // const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  // const { billing_service_orders } = roleHasPermissionList;
  var invArr = [];
  selectedItem?.invoice?.map((i) => {
    var str = `, ${i?.invoice_status || ''}, ${i?.create_date ? moment(i?.create_date).format('lll') : ''}`;
    if (i?.invoice_number) {
      invArr.push(`INV - ${i?.invoice_number}${str}`);
    } else if (i?.performa_number) {
      invArr.push(`PROFORMA - ${i?.performa_number}${str}`);
    } else {
      invArr.push(`DRAFT - ${i?.draft_number}${str}`);
    }
  });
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
            <Typography className="content">{selectedItem?.bill_type || '-'}</Typography>
          </CollapseStyle>
          {/* <CollapseStyle>
            <Typography className="title">Appointment Id:</Typography>
            <Typography className="content">{selectedItem?.appointment_id || '-'}</Typography>
          </CollapseStyle> */}
          <CollapseStyle>
            <Typography className="title">Practitioner:</Typography>
            <Typography className="content">
              {(selectedItem.practitioners &&
                selectedItem.practitioners.length > 0 &&
                selectedItem.practitioners?.map((val) => ` ${val?.staff_information?.name}`).toString()) ||
                '-'}
            </Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Invoice:</Typography>
            <Typography className="content">{invArr?.map((i) => i).toString() || '-'}</Typography>
          </CollapseStyle>
          {/* <CollapseStyle>
            <Typography className="title">Created By:</Typography>
            <Typography className="content">{selectedItem?.created_information?.name || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Approved By:</Typography>
            <Typography className="content">{selectedItem?.approved_information?.name || '-'}</Typography>
          </CollapseStyle> */}
        </Grid>
        {selectedItem?.bill_type === 'Insurance' && (
          <Grid item xs={12} md={6} xl={3}>
            <CollapseStyle>
              <Typography className="title">Insurance Company:</Typography>
              <Typography className="content">{selectedItem?.insurance_information?.name}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Policy Holder:</Typography>
              <Typography className="content">{selectedItem?.policy_information?.policy_holder_name || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Policy Number:</Typography>
              <Typography className="content">{selectedItem?.policy_information?.policy_number || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Expiry Date:</Typography>
              <Typography className="content">
                {selectedItem?.policy_information?.expiry_date
                  ? getDateFormate(new Date(selectedItem?.policy_information?.expiry_date))
                  : '-'}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Class:</Typography>
              <Typography className="content">{selectedItem?.class_information?.class_name}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">CoInsurance(%):</Typography>
              <Typography className="content">{selectedItem?.class_information?.coinsurance_patient_share}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">CoInsurance(Max) :</Typography>
              <Typography className="content">{selectedItem?.class_information?.coinsurance_maximum}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">Approval :</Typography>
              <Typography className="content">{`${selectedItem?.approval?.approval_number}, ${selectedItem?.approval_status || ''} ${selectedItem?.approval?.approval_date ? moment(selectedItem?.approval?.approval_date).format('lll') : ''}`}</Typography>
            </CollapseStyle>
          </Grid>
        )}
        {selectedItem?.bill_type === 'Credit' && (
          <Grid item xs={12} md={6} xl={3}>
            <CollapseStyle>
              <Typography className="title">Credit Company Name:</Typography>
              <Typography className="content">{selectedItem?.credit_information?.name || '-'}</Typography>
            </CollapseStyle>
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default PendingAccordionDetails;
