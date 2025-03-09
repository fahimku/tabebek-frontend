import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useLocation, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';
import { Chip, IconButton, Stack, Tooltip } from '@mui/material';
import CreditNoteDetails from './credit-note-detail';
import StatusChip from '../invoices/invoice-table/StatusChip';

const ZStatus = ({ status }) => {
  var str = `Zatca Status: ${status}`;
  var color = '';
  var bgColor = '';
  if (status === 'Success') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'Not Reported') {
    color = 'rgb(183 0 0)';
    bgColor = 'rgb(255 101 0 / 16%)';
  } else if (status === 'Warning') {
    color = 'rgb(183, 110, 0)';
    bgColor = 'rgba(255, 171, 0, 0.16)';
  } else if (status === 'Error') {
    color = 'rgb(183, 29, 24)';
    bgColor = 'rgba(255, 86, 48, 0.16)'; //red
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)'; //gray
  }

  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        '.MuiChip-root': {
          color: color,
          backgroundColor: bgColor,
          fontWeight: 600,
          borderRadius: '5px',
          height: '25px',
          '.MuiChip-label': {
            paddingLeft: '7px',
            paddingRight: '7px',
          },
        },
        margin: '0 1px',
      }}
    >
      <Chip label={str} />
    </Stack>
  );
};

const CreditNote = () => {
  const { id } = useParams();
  const { creditNoteData } = useSelector((state) => state.CreditNoteSlice);
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  var invType = state?.billType || creditNoteData?.actual_type || creditNoteData?.patient_information?.bill_type;

  // console.log(state,"state");

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  // const handleVerify = () => {
  //   dispatch(VerifyInvoice(creditNoteData?.id))
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data?.success) {
  //         dispatch(ViewInvoice(creditNoteData?.id));
  //       }
  //     });
  // };

  const tabs = [
    {
      label: t('details'),
      TabPanel: <CreditNoteDetails />,
      isShow: true,
    },
    {
      label: t('contact_and_address'),
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: t('terms'),
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: t('more_info'),
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: t('connections'),
      // TabPanel: <CashInvoiceConnections />,
      isShow: true,
    },
    {
      label: t('forms'),
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
  ];

  var invTitle = '';
  var invNumber =
    creditNoteData?.performa_number || creditNoteData?.invoice_number || creditNoteData?.draft_number || '';
  // if (invType === 'Insurance') {
  //   var title = state?.section === 'Proforma' ? 'Proforma' : 'Insurance';
  //   invTitle = `${title}${t(' Invoice')} - ${invNumber}`;
  // } else if (invType === 'Credit') {
  //   invTitle = t(
  //     viewOnly
  //       ? `${t('Credit Invoice')} - ${invNumber}`
  //       : id
  //         ? `${t('Credit Invoice')} - ${invNumber}`
  //         : `${t('Credit Invoice')} - ${invNumber}`
  //   );
  // } else if (invType === 'Cash') {
  //   invTitle = t(
  //     viewOnly
  //       ? `${t('cash_invoice')} - ${invNumber}`
  //       : id
  //         ? `${t('cash_invoice')} - ${invNumber}`
  //         : `${t('cash_invoice')} - ${invNumber}`
  //   );
  // } else {
  //   invTitle = t(viewOnly ? '' : id ? '' : `${t('Credit Note')} - ${invNumber}`);
  // }
  invTitle = viewOnly || id ? `${t('Credit Note')} - ${invNumber}` : `${t('Credit Note')}`;

  return (
    <>
      <TitleWrapper>
        <GoBack to={state?.section === 'Proforma' ? '/billing/proformas' : '/billing/invoices'} />
        <HeadTitle>
          <Box marginRight={1}>{invTitle}</Box>
          {id || viewOnly ? creditNoteData?.id && <StatusChip row={creditNoteData} /> : <MuiChip label={t('new')} />}
          {/* {creditNoteData?.zatca_status_info ? <ZStatus status={creditNoteData?.zatca_status_info} /> : ''} */}
        </HeadTitle>
        {/* <Wrapper>
          <CashInvoiceActions setValue={setValue} />
        </Wrapper> */}
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="credit note">
            {tabs?.map((v, i) => (
              <Tab
                label={v?.label}
                sx={{
                  display: v?.isShow ? 'block' : 'none',
                }}
                value={i}
              />
            ))}
          </Tabs>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {/* {creditNoteData?.verify_status && <ZatcaStatus zatca_status={'Verified'} status="Success" />} */}
            {/* {!creditNoteData?.verify_status && <ZatcaStatus zatca_status={'Not Verified'} status="" />} */}
            {/* {creditNoteData?.invoice_status === 'Approved' && !creditNoteData?.verify_status && (
              <Tooltip title=" Mark  as verify">
                <MIconButton color="primary" onClick={handleVerify}>
                  <Icon icon={doneAllFill} width={20} height={20} />
                </MIconButton>
              </Tooltip>
            )} */}
            {/* {creditNoteData?.invoice_status === 'Approved' && creditNoteData?.verify_status && (
              <Tooltip title=" Mark  as un verify">
                <IconButton onClick={handleVerify}>
                  <Cached width={20} height={20} />
                </IconButton>
              </Tooltip>
            )} */}
          </Box>
        </Box>
        {tabs?.map((v, i) => (
          <TabPanel
            sx={{
              display: v?.isShow ? 'block' : 'none',
            }}
            value={value}
            index={i}
          >
            {v.TabPanel}
          </TabPanel>
        ))}
      </Box>
    </>
  );
};

export default CreditNote;
