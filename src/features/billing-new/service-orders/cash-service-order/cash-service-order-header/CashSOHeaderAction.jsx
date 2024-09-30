import * as React from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Box, IconButton, MenuItem, Stack } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import {
  handleCIAdvance,
  handleCashInvoiceStatus,
} from 'src/features/billing-new/invoices/cash-invoice/config/CashInvoiceSlice';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import ServiceOrderDraftPrint from 'src/features/billing-new/billing-prints/service-order-prints/ServiceOrderDraftPrint';
import ServiceOrderApprovedPrint from 'src/features/billing-new/billing-prints/service-order-prints/ServiceOrderApprovedPrint';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import CashSOStatus from './CashSOStatus';
import ServiceOrderCancelModal from './ServiceOrderCancelModal';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import PrintComponent from 'src/components/ui/PrintComponent';
import { cashSingleFooterCalc } from '../cash-so-single-detail';
import { t } from 'i18next';
import { GetServiceOrderInvData } from 'src/features/billing-new/invoices/cash-invoice/config/CashInvoiceApi';
import { toast } from 'react-toastify';

const CashSOHeaderAction = ({ setValue }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const { singleServiceOrderObj, footerTotalObj, selectedItemsList, cashMultiStaffList, cashPkgDetails } = useSelector(
    (state) => state.CashServiceOrderSlice
  );
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const {
    billing_service_order,
    service_order_invoice,
    draft_service_order_print,
    approve_service_order_print,
    service_order_payment,
  } = roleHasPermissionList;
  const amendTo = singleServiceOrderObj?.ahmed_to_information;
  // const amendFrom = singleServiceOrderObj?.ahmed_from_information;
  var paidTotal = singleServiceOrderObj?.service_order_receipt || 0;
  // console.log({ singleServiceOrderObj });

  const isStatus = singleServiceOrderObj?.status;

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [printableObj, setPrintableObj] = React.useState(null);
  const [openPrint, setOpenPrint] = React.useState(false);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleSOPayment = () => {
    navigate(`/billing/receipts/service-order-payment`, {
      state: {
        id: singleServiceOrderObj?.id,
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
    dispatch(handleCashInvoiceStatus(false));
    navigate(`/billing/invoice/${singleServiceOrderObj?.bill_type?.toLowerCase()}-invoice`, {
      state: {
        soId: singleServiceOrderObj?.id,
        aptType: singleServiceOrderObj?.type,
        inv_section: 'Invoice',
      },
    });
  };

  const ReturnSO = () => {
    dispatch(handleCIAdvance());
    dispatch(handleCashInvoiceStatus(false));

    dispatch(
      GetServiceOrderInvData({
        id: singleServiceOrderObj?.id,
        secType: 'So Return',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          console.log(data);
          navigate(`/billing/invoice/${singleServiceOrderObj?.bill_type?.toLowerCase()}-invoice`, {
            state: {
              soId: singleServiceOrderObj?.id,
              aptType: singleServiceOrderObj?.type,
              inv_section: 'So Return',
            },
          });
        } else {
          toast?.warn(data?.message);
        }
      });
  };

  const handleSOPreview = () => {
    const fCalc = cashSingleFooterCalc(singleServiceOrderObj);
    if (singleServiceOrderObj?.so_section === 'Multiple') {
      const obj = {
        ...singleServiceOrderObj,
        bill_services: cashMultiStaffList,
        fCalc,
      };
      setPrintableObj(obj);
      setTimeout(() => {
        setOpenPrint(true);
      }, 1000); // 1 second delay
    } else {
      const obj = {
        ...singleServiceOrderObj,
        bill_services: selectedItemsList,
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
    isStatus !== 'Completed' &&
    singleServiceOrderObj?.cash_so_information?.pending_amount > 0;

  const isInvCreate =
    (isStatus === 'To Deliver and Bill' || isStatus === 'To Bill') &&
    isStatus !== 'Completed' &&
    service_order_invoice?.add;

  const isDraftPrint = isStatus === 'Draft' && draft_service_order_print?.view && !state?.isAmendSO;
  const isApprovePrint =
    isStatus !== 'Amend' && approve_service_order_print?.view && isStatus !== 'Draft' && !state?.isAmendSO;
  const isHoldClose =
    isStatus !== 'Returned' &&
    isStatus !== 'Cancelled' &&
    isStatus !== 'Draft' &&
    isStatus !== 'Amend' &&
    !state?.isAmendSO;
  // isStatus !== 'Completed' &&

  const isCancelSO =
    (isStatus === 'To Bill' ||
      isStatus === 'To Deliver' ||
      isStatus === 'To Deliver and Bill' ||
      isStatus === 'Completed') &&
    billing_service_order?.delete;
  const isAmendSO = isStatus === 'Cancelled' && !amendTo?.id && !state?.isAmendSO;
  const isReturnSO =
    isStatus !== 'Returned' &&
    isStatus !== 'Draft' &&
    isStatus !== 'Completed' &&
    cashPkgDetails?.isDiscInv &&
    paidTotal > 0;
  // console.log({
  //   isStatus,
  //   sdf: cashPkgDetails?.isDiscInv,
  //   paidTotal,
  // });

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
              text={'Visit summary'}
              onPrintOpen={() => {
                setOpenPrint(false);
                setPrintableObj(null);
              }}
              child={
                <ServiceOrderDraftPrint
                  printObj={printableObj}
                  footerTotalObj={footerTotalObj}
                  printedName={userData?.name}
                />
              }
            />
          )}

          {/* <InvoiceToolbar handleOpen={() => handleSOPreview()}>
            <ServiceOrderDraftPrint
              printObj={printableObj}
              footerTotalObj={footerTotalObj}
              printedName={userData?.name}
            />
          </InvoiceToolbar> */}
        </>
      )}
      {isApprovePrint && (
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

          {/*  <InvoiceToolbar handleOpen={() => handleSOPreview()}>
          <ServiceOrderApprovedPrint
            printObj={printableObj}
            footerTotalObj={footerTotalObj}
            printedName={userData?.name}
          />
        </InvoiceToolbar> */}
        </>
      )}

      {isHoldClose && <CashSOStatus />}

      {(isPaymentCreate || isInvCreate || isCancelSO || isAmendSO || isReturnSO) && (
        <IconButton onClick={(event) => handleOpen(event)}>
          <MoreVertIcon />
        </IconButton>
      )}

      {anchorEl && (
        <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
          {isPaymentCreate && <MenuItem onClick={() => handleSOPayment()}>{t('create_payment')}</MenuItem>}
          {isInvCreate && <MenuItem onClick={() => createInvLink()}>{t('create_invoice')}</MenuItem>}
          {isReturnSO && <MenuItem onClick={() => ReturnSO()}>{t('Return')}</MenuItem>}
          {/* <MenuItem onClick={() => handleConsents()}>Attached Consents</MenuItem> */}
          {isCancelSO && (
            <ServiceOrderCancelModal
              selectedId={singleServiceOrderObj?.id}
              billType={singleServiceOrderObj?.bill_type}
              setAnchorEl={setAnchorEl}
              changeTab={setValue}
            />
          )}
          {isAmendSO && <MenuItem onClick={() => handleSOAmend()}>{t('Amend')}</MenuItem>}
        </DropDown>
      )}
    </Box>
  );
};
export default CashSOHeaderAction;
