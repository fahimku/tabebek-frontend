import React from 'react';
import { Grid, Typography } from '@mui/material';
import { getDateFormate } from 'src/constants/helper';
import { CollapseStyle } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';

const ServiceOrderAccordion = ({ selectedItem }) => {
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
            <Typography className="title">{t('name')}</Typography>
            <Typography className="content">
              {`${selectedItem?.patient_information?.patient_mrn} - ${selectedItem?.patient_information?.first_name || ''
                } ${selectedItem?.patient_information?.family_name || ''} ` || '-'}
            </Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">{t('id_iqama_no')}:</Typography>
            <Typography className="content">{selectedItem?.patient_information?.iqama_id_no || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">{t('nationality')}:</Typography>
            <Typography className="content">{selectedItem?.patient_information?.country_information?.name || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">{t('bill_type')}:</Typography>
            <Typography className="content">{selectedItem?.bill_type || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">{t('appointment_id')}:</Typography>
            <Typography className="content">{selectedItem?.appointment_id || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">{t('practitioner')}:</Typography>
            <Typography className="content">
              {selectedItem?.practitioners?.map((i) => i?.name)?.toString() || '-'}
            </Typography>
          </CollapseStyle>
          {selectedItem?.created_by_information?.id && (
            <CollapseStyle>
              <Typography className="title">{t('created_by')}:</Typography>
              <Typography className="content">{`${selectedItem?.created_by_information?.name} ${selectedItem?.create_date} ` || '-'}</Typography>
            </CollapseStyle>
          )}
          {selectedItem?.approved_by_information?.id && (
            <CollapseStyle>
              <Typography className="title">{t('approved_by')}:</Typography>
              <Typography className="content">{`${selectedItem?.approved_by_information?.name} ${selectedItem?.approve_date} ` || '-'}</Typography>
            </CollapseStyle>
          )}
        </Grid>
        {selectedItem?.bill_type === 'Insurance' && (
          <Grid item xs={12} md={6} xl={3}>
            <CollapseStyle>
              <Typography className="title">{t('insurance_company')}:</Typography>
              <Typography className="content">
                {selectedItem?.insurance_creditor_info?.insurance_company_information?.name}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('policy_holder_name')}:</Typography>
              <Typography className="content">
                {selectedItem?.insurance_creditor_info?.policy_information?.policy_holder_name || '-'}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('policy_number')}:</Typography>
              <Typography className="content">
                {selectedItem?.insurance_creditor_info?.policy_information?.policy_number || '-'}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('expiry_date')}:</Typography>
              <Typography className="content">
                {selectedItem?.insurance_creditor_info?.policy_information?.expiry_date
                  ? getDateFormate(new Date(selectedItem?.insurance_creditor_info?.policy_information?.expiry_date))
                  : '-'}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('class')}:</Typography>
              <Typography className="content">
                {selectedItem?.insurance_creditor_info?.class_information?.class_name}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('co_insurance')}(%):</Typography>
              <Typography className="content">
                {selectedItem?.insurance_creditor_info?.class_information?.coinsurance_patient_share}
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('co_insurance_max')}:</Typography>
              <Typography className="content">
                {selectedItem?.insurance_creditor_info?.class_information?.coinsurance_maximum}
              </Typography>
            </CollapseStyle>
          </Grid>
        )}
        {selectedItem?.bill_type === 'Credit' && (
          <Grid item xs={12} md={6} xl={3}>
            <CollapseStyle>
              <Typography className="title">{t('credit_company_name')}:</Typography>
              <Typography className="content">
                {selectedItem?.insurance_creditor_info?.credit_company_information?.name || '-'}
              </Typography>
            </CollapseStyle>
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default ServiceOrderAccordion;
