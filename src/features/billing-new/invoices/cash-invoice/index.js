import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useLocation, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { HeadTitle, HtmlTooltip, TitleWrapper, Wrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';
import CashInvoiceDetails from './add-cash-invoice/CashInvoiceDetails';
import CashInvoiceConnections from './cash-invoice-connections';
import CashInvoiceActions from './add-cash-invoice/CashInvoiceActions';
import StatusChip from '../invoice-table/StatusChip';
import { Chip, IconButton, Stack, Tooltip, Typography } from '@mui/material';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import doneAllFill from '@iconify/icons-eva/done-all-fill';
import { Icon } from '@iconify/react';

import { MIconButton } from 'src/components/@material-extend';
import { VerifyInvoice } from '../config/InvoiceApi';
import ViewCashInvoice from 'src/patient-portal/features/invoices/pt-cash-invoice-view';
import { ZatcaStatus } from '../invoice-table';
import { ViewInvoice } from './config/CashInvoiceApi';
import { Cached, Info, Restore } from '@mui/icons-material';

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

const CashInvoice = () => {
  const { id } = useParams();
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const dispatch = useDispatch();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  var invType = state?.billType || SOInvData?.actual_type || SOInvData?.patient_information?.bill_type;
  // if (id) {
  //   var invType = 'Cash';
  // } else {
  //   var invType = state?.billType || SOInvData?.actual_type || SOInvData?.patient_information?.bill_type;
  // }
  // console.log(state?.billType, SOInvData?.actual_type, SOInvData?.patient_information?.bill_type);

  const tabDisabled = !id || SOInvData?.invoice_status === 'Draft';

  // console.log(state,"state");

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const handleVerify = () => {
    dispatch(VerifyInvoice(SOInvData?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(ViewInvoice(SOInvData?.id));
        }
      });
  };

  const tabs = [
    {
      label: t('details'),
      TabPanel: <CashInvoiceDetails />,
      isShow: true,
    },
    {
      label: t('contact_and_address'),
      disabled: tabDisabled,
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: t('terms'),
      disabled: tabDisabled,

      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: t('more_info'),
      disabled: tabDisabled,

      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: t('connections'),
      disabled: tabDisabled,

      TabPanel: <CashInvoiceConnections />,
      isShow: true,
    },
    {
      label: t('forms'),
      disabled: tabDisabled,

      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
  ];

  var invTitle = '';
  if (invType === 'Insurance') {
    var invNumber = SOInvData?.performa_number || SOInvData?.invoice_number || SOInvData?.draft_number || '';
    var title = state?.section === 'Proforma' ? 'Proforma' : 'Insurance';
    invTitle = `${id ? `${title}${t(' Invoice')} - ${invNumber}` : `${title}${t(' Invoice')}`}`;
  } else if (invType === 'Credit') {
    var invNumber = SOInvData?.performa_number || SOInvData?.invoice_number || SOInvData?.draft_number || '';
    invTitle = t(
      viewOnly
        ? `${t('Credit Invoice')} - ${invNumber}`
        : id
          ? `${t('Credit Invoice')} - ${invNumber}`
          : `${t('Credit Invoice')}`
    );
  } else if (invType === 'Cash') {
    var invNumber = SOInvData?.invoice_number || SOInvData?.draft_number || '';
    invTitle = t(
      viewOnly
        ? `${t('cash_invoice')} - ${invNumber}`
        : id
          ? `${t('cash_invoice')} - ${invNumber}`
          : `${t('cash_invoice')}`
    );
  } else {
    invTitle = t(viewOnly || id ? '' : `${t('cash_invoice')} - ${invNumber}`);
  }

  return (
    <>
      <TitleWrapper>
        <GoBack to={state?.section === 'Proforma' ? '/billing/proformas' : '/billing/invoices'} />
        <HeadTitle>
          <Box marginRight={1}>{invTitle}</Box>
          {id || viewOnly ? SOInvData?.id && <StatusChip row={SOInvData} /> : <MuiChip label={t('new')} />}
          {SOInvData?.zatca_status_info ? <ZStatus status={SOInvData?.zatca_status_info} /> : ''}
        </HeadTitle>
        <Wrapper>
          <CashInvoiceActions setValue={setValue} />
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="services & packages">
            {tabs?.map((v, i) => (
              <Tab
                label={v?.label}
                disabled={v?.disabled}
                sx={{
                  display: v?.isShow ? 'block' : 'none',
                }}
                value={i}
              />
            ))}
          </Tabs>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {' '}
            {SOInvData?.invoice_status === 'Approved' && (
              <IconButton size="small" color="primary">
                <HtmlTooltip
                  title={
                    <Typography variant="caption" color="textSecondary">
                      This verification is an internal verification of invoices before reporting it to ZATCA
                    </Typography>
                  }
                >
                  <Info fontSize="small" />
                </HtmlTooltip>
              </IconButton>
            )}
            {SOInvData?.verify_status && SOInvData?.invoice_status === 'approved' && (
              <ZatcaStatus zatca_status={'Verified'} status="Success" />
            )}
            {!SOInvData?.verify_status && SOInvData?.invoice_status === 'approved' && (
              <ZatcaStatus zatca_status={'Not Verified'} status="" />
            )}
            {SOInvData?.invoice_status === 'Approved' && !SOInvData?.verify_status && (
              <Tooltip title=" Mark  as verify">
                <MIconButton color="primary" onClick={handleVerify}>
                  <Icon icon={doneAllFill} width={20} height={20} />
                </MIconButton>
              </Tooltip>
            )}
            {SOInvData?.invoice_status === 'Approved' && SOInvData?.verify_status && (
              <Tooltip title=" Mark  as un verify">
                <IconButton onClick={handleVerify}>
                  <Cached width={20} height={20} />
                </IconButton>
              </Tooltip>
            )}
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

export default CashInvoice;
