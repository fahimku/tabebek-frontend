import React from 'react';
import { Grid, Typography } from '@mui/material';
import { CollapseStyle } from 'src/services/shared/sharedStyle';
import StatusChip from '../../blocks/invoice-blocks/invoice-table/StatusChip';

const CashTop = ({ selectedItem, isStatus }) => {
  return (
    <>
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
      </Grid>
    </>
  );
};

export default CashTop;

// import { Grid } from '@mui/material';
// import { t } from 'i18next';
// import React from 'react';
// import { SubTitle, SubTitleBox, TitleValue } from 'src/services/shared/sharedStyle';

// const CashTop = ({ invoiceDataObj }) => {
//   return (
//     <Grid container>
//       <SubTitleBox item xs={6} sm={4} md={2}>
//         <SubTitle>{t('Name')}</SubTitle>
//         <TitleValue>
//           {`${invoiceDataObj?.patient_information?.first_name || ''} ${
//             invoiceDataObj?.patient_information?.family_name || ''
//           } ` || '-'}
//         </TitleValue>
//       </SubTitleBox>
//       <SubTitleBox item xs={6} sm={4} md={2}>
//         <SubTitle>{t('MRN')}</SubTitle>
//         <TitleValue>{invoiceDataObj?.patient_information?.patient_mrn || '-'}</TitleValue>
//       </SubTitleBox>
//       <SubTitleBox item xs={6} sm={4} md={2}>
//         <SubTitle>{t('id/iqama no')}</SubTitle>
//         <TitleValue>{invoiceDataObj?.patient_information?.iqama_id_no || '-'}</TitleValue>
//       </SubTitleBox>
//       <SubTitleBox item xs={6} sm={4} md={2}>
//         <SubTitle>{t('Country')}</SubTitle>
//         <TitleValue>{invoiceDataObj?.patient_information?.name || '-'}</TitleValue>
//       </SubTitleBox>
//       <SubTitleBox item xs={6} sm={4} md={2}>
//         <SubTitle>{t('Type')}</SubTitle>
//         <TitleValue>{invoiceDataObj?.patient_type || '-'}</TitleValue>
//       </SubTitleBox>
//       <SubTitleBox item xs={6} sm={4} md={2}>
//         <SubTitle>{t('Doctor')}</SubTitle>
//         <TitleValue>{invoiceDataObj?.staff_information?.name || '-'}</TitleValue>
//       </SubTitleBox>
//       <SubTitleBox item xs={6} sm={4} md={2}>
//         <SubTitle>{t('Appointment Id')}</SubTitle>
//         <TitleValue>{invoiceDataObj?.appointment_id || '-'}</TitleValue>
//       </SubTitleBox>
//     </Grid>
//   );
// };

// export default CashTop;
