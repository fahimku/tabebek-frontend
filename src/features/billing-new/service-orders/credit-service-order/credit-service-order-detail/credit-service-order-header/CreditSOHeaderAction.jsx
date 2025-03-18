import * as React from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Box, IconButton, MenuItem, Stack, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import { handleCIAdvance } from 'src/features/billing-new/invoices/cash-invoice/config/CashInvoiceSlice';
// import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
// import ServiceOrderApprovedPrint from 'src/features/billing-new/billing-prints/service-order-prints/ServiceOrderApprovedPrint';
import { handleServiceOrderStatus } from '../../../config/ServiceOrderSlice';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import PrintComponent from 'src/components/ui/PrintComponent';
import { t } from 'i18next';
import CreditSOCancelModal from './CreditSOCancelModal';
import CreditSOStatus from './CreditSOStatus';
import CreditSODraftPrint from 'src/features/billing-new/billing-prints/service-order-prints/CreditSODraftPrint';
import { cashMultipleFooterCalc } from '../../../cash-service-order/cash-so-multi-detail';

const CreditSOHeaderAction = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const { singleCreditSOObj, creditSelectedItems, creditSOFooterObj, multiPractitionerSrAndPkgList } = useSelector(
    (state) => state.CreditServiceOrderSlice
  );
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const setting = logedinBusinessunitList[0]?.setting;
  const {
    billing_service_order,
    service_order_invoice,
    draft_service_order_print,
    approve_service_order_print,
    service_order_payment,
  } = roleHasPermissionList;
  const amendTo = singleCreditSOObj?.ahmed_to_information;
  // const amendFrom = singleCreditSOObj?.ahmed_from_information;

  const isStatus = singleCreditSOObj?.status;

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [printableObj, setPrintableObj] = React.useState(null);
  const [openPrint, setOpenPrint] = React.useState(false);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleSOPayment = () => {
    navigate(`/billing/receipts/service-order-payment`, {
      state: {
        id: singleCreditSOObj?.id,
      },
    });
  };

  const handleSOAmend = () => {
    dispatch(handleServiceOrderStatus(true));
    navigate(`/billing/add-service-order`, {
      state: {
        isAmendSO: true,
      },
    });
    setAnchorEl(null);
  };

  const createInvLink = () => {
    dispatch(handleCIAdvance());
    dispatch(handleServiceOrderStatus(false));
    navigate(`/billing/invoices/add-invoice`, {
      state: {
        soId: singleCreditSOObj?.id,
        aptType: singleCreditSOObj?.type,
        inv_section: 'Invoice',
        billType: 'Credit',
      },
    });
  };

  const handleSOPreview = () => {
    const fCalc = cashMultipleFooterCalc(singleCreditSOObj);
    if (singleCreditSOObj?.so_section === 'Multiple') {
      const obj = {
        ...singleCreditSOObj,
        bill_services: multiPractitionerSrAndPkgList,
        fCalc,
      };
      setPrintableObj(obj);
      setTimeout(() => {
        setOpenPrint(true);
      }, 1000); // 1 second delay
    } else {
      const obj = {
        ...singleCreditSOObj,
        bill_services: creditSelectedItems,
        fCalc,
      };
      setPrintableObj(obj);
      setTimeout(() => {
        setOpenPrint(true);
      }, 1000); // 1 second delay
    }
  };

  //  state?.status ||
  const isPaymentCreate =
    service_order_payment?.add &&
    isStatus === 'To Deliver and Bill' &&
    singleCreditSOObj?.cash_so_information?.pending_amount > 0;

  const isInvCreate = (isStatus === 'To Deliver and Bill' || isStatus === 'To Bill') && service_order_invoice?.add;

  const isDraftPrint = isStatus === 'Draft' && draft_service_order_print?.view && !state?.isAmendSO;
  const isApprovePrint =
    isStatus !== 'Amend' && approve_service_order_print?.view && isStatus !== 'Draft' && !state?.isAmendSO;
  const isHoldClose = isStatus !== 'Cancelled' && isStatus !== 'Draft' && isStatus !== 'Amend' && !state?.isAmendSO;

  // isStatus !== 'Completed' &&

  const isCancelSO =
    (isStatus === 'To Bill' ||
      isStatus === 'To Deliver' ||
      isStatus === 'To Deliver and Bill' ||
      isStatus === 'Completed') &&
    billing_service_order?.delete;
  const isAmendSO = isStatus === 'Cancelled' && !amendTo?.id && !state?.isAmendSO;

  return (
    <Box display="flex" alignItems="center">
      {isDraftPrint && (
        <>
          <Stack direction="row" justifyContent="center" spacing={1.5}>
            <IconButton
              onClick={() => handleSOPreview()}
              sx={{
                ':hover': {
                  color: (t) => t.palette.primary.main,
                },
              }}
            >
              <LocalPrintshopTwoToneIcon />
            </IconButton>
          </Stack>
          {printableObj && openPrint && (
            <PrintComponent
              text={'Credit Service Order'}
              onPrintOpen={() => {
                setOpenPrint(false);
                setPrintableObj(null);
              }}
              child={
                <CreditSODraftPrint
                  printObj={printableObj}
                  footerTotalObj={creditSOFooterObj}
                  printedName={userData?.name}
                />
              }
            />
          )}
        </>
      )}
      {/* {isApprovePrint && (
        <>
          <Stack direction="row" justifyContent="center" spacing={1.5}>
            <IconButton
              onClick={() => handleSOPreview()}
              sx={{
                ':hover': {
                  color: (t) => t.palette.primary.main,
                },
              }}
            >
              <LocalPrintshopTwoToneIcon />
            </IconButton>
          </Stack>
          {printableObj && openPrint && (
            <PrintComponent
              text={'Visit summary'}
              onPrintOpen={() => {
                setOpenPrint(false);
                setPrintableObj(null);
              }}
              child={<ServiceOrderApprovedPrint printObj={printableObj} printedName={userData?.name} />}
            />
          )}
        </>
      )} */}

      {isHoldClose && <CreditSOStatus />}

      {(isPaymentCreate || isInvCreate || isCancelSO || isAmendSO) && (
        <IconButton onClick={(event) => handleOpen(event)}>
          <MoreVertIcon />
        </IconButton>
      )}

      {anchorEl && isStatus !== 'Completed' && (
        <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
          {isPaymentCreate && <MenuItem onClick={() => handleSOPayment()}>{t('create_payment')}</MenuItem>}
          {isInvCreate && (
            setting?.create_invoice_from_service_order ? <MenuItem onClick={() => createInvLink()}>{t('create_invoice')}</MenuItem> : <Tooltip title="This permission is closed by admin" >
              <span>
                <MenuItem disabled={true} >{t('create_invoice')}</MenuItem>
              </span>
            </Tooltip>
          )}
          {isCancelSO && (
            <CreditSOCancelModal
              selectedId={singleCreditSOObj?.id}
              billType={singleCreditSOObj?.bill_type}
              setAnchorEl={setAnchorEl}
            />
          )}
          {isAmendSO && <MenuItem onClick={() => handleSOAmend()}>{t('amend')}</MenuItem>}
        </DropDown>
      )}
    </Box>
  );
};
export default CreditSOHeaderAction;
