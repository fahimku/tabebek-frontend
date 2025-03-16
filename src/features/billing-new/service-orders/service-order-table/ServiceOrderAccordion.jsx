import React from 'react';
import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import { getDateFormate } from 'src/constants/helper';
import { CollapseStyle, connectionListStyle, HtmlTooltip, UlDot } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import SOInvConn from '../service-order-connections/SOInvConn';
import { useNavigate } from 'react-router-dom';

const ServiceOrderAccordion = ({ selectedItem }) => {
  const navigate = useNavigate();

  const InvText = ({ item }) => {
    var invStr = "";
    if (item?.invoice_status === "Approved" || item?.invoice_status === "Cancelled") {
      if (item?.invoice_number && item?.performa_number) {
        invStr = `PRO - ${item?.performa_number} - INV - ${item?.invoice_number} , Status :  ${item?.invoice_status}`;
      } else if (item?.invoice_number && !item?.performa_number) {
        invStr = `INV - ${item?.invoice_number} , Status :  ${item?.invoice_status}`;
      } else if (item?.performa_number && !item?.invoice_number) {
        invStr = `PRO - ${item?.performa_number} , Status :  ${item?.invoice_status}`;
      }
    } else {
      invStr = `DRAFT - ${item?.draft_number}`;
    }
    const handleInvMove = () => {
      navigate(`/billing/invoices/view-invoice/${item?.brach_invoice_id}`, {
        state: {
          isView: true,
          section: item?.performa_number ? 'Proforma' : 'Insurance',
        },
      });
    };

    return (
      <>
        <Box>
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                {t('Move to invoice')}
              </Typography>
            }
          >
            <Box sx={{ cursor: "pointer" }} onClick={() => handleInvMove()}>
              {invStr}
            </Box>
          </HtmlTooltip>
        </Box>
      </>
    );
  };


  console.log({ selectedItem });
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
            <Typography className="content">{selectedItem?.appointment_id || selectedItem?.appt_class_information?.appointment_id}</Typography>
          </CollapseStyle>
          <CollapseStyle sx={{ alignItems: "center" }}>
            <Typography className="title">{t('Invoice')}:</Typography>
            <Typography className="content">
              {selectedItem?.invoice?.length > 0 ? <List dense="dense" >
                {selectedItem?.invoice?.length > 0 &&
                  selectedItem?.invoice?.map((item, index) =>
                  (
                    <ListItem sx={{ paddingLeft: "0 !important", fontWeight: "normal !important" }}>
                      <ListItemText primary={<InvText item={item} />} />
                    </ListItem>
                  )
                  )}
              </List> : "-"}
            </Typography>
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
