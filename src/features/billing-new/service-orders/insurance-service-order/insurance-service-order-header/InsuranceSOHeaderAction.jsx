import * as React from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Box, IconButton, MenuItem, Stack, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import DropDown from 'src/components/ui/DropDown';
import {
  handleCIAdvance,
  handleCashInvoiceStatus,
} from 'src/features/billing-new/invoices/cash-invoice/config/CashInvoiceSlice';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import InsuranceServiceOrderStatus from './InsuranceServiceOrderStatus';
import InsuranceSOCancelModal from './InsuranceSOCancelModal';
import PrintComponent from 'src/components/ui/PrintComponent';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import InsuranceSODraftPrint from 'src/features/billing-new/billing-prints/service-order-prints/InsuranceSODraftPrint';

const InsuranceSOHeaderAction = ({ setValue }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const { insSOObj, insDocsWithItems, insSOFooterObj } = useSelector((state) => state.ServiceOrderInsuranceSlice);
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
  const amendTo = insSOObj?.ahmed_to_information;
  // const amendFrom = insSOObj?.ahmed_from_information;

  const isStatus = insSOObj?.status;

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [printableObj, setPrintableObj] = React.useState(null);
  const [openPrint, setOpenPrint] = React.useState(false);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleSOPayment = () => {
    navigate(`/billing/receipts/service-order-payment`, {
      state: {
        id: insSOObj?.id,
      },
    });
  };

  const createInvLink = () => {
    dispatch(handleCIAdvance());
    dispatch(handleCashInvoiceStatus(false));
    navigate(`/billing/invoices/add-invoice`, {
      state: {
        soId: insSOObj?.id,
        aptType: insSOObj?.type,
        inv_section: 'Invoice',
        billType: 'Insurance',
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

  const handleDraftPreview = () => {
    const obj = {
      ...insSOObj,
      bill_services: insDocsWithItems,
    };
    setPrintableObj(obj);
    setTimeout(() => {
      setOpenPrint(true);
    }, 1000); // 1 second delay
  };

  const isPaymentCreate =
    service_order_payment?.add &&
    isStatus === 'To Deliver and Bill' &&
    insSOObj?.cash_so_information?.pending_amount > 0;

  const isInvCreate = (isStatus === 'To Deliver and Bill' || isStatus === 'To Bill') && service_order_invoice?.add;

  const isDraftPrint = isStatus === 'Draft' && draft_service_order_print?.view && !state?.isAmendSO;

  const isApprovePrint =
    isStatus !== 'Amend' && approve_service_order_print?.view && isStatus !== 'Draft' && !state?.isAmendSO;

  const isHoldClose =
    isStatus !== 'Returned' &&
    isStatus !== 'Cancelled' &&
    isStatus !== 'Draft' &&
    isStatus !== 'Amend' &&
    !state?.isAmendSO;

  const isCancelSO =
    (isStatus === 'To Bill' ||
      isStatus === 'To Deliver' ||
      isStatus === 'To Deliver and Bill' ||
      isStatus === 'Completed') &&
    billing_service_order?.delete;
  const isAmendSO = isStatus === 'Cancelled' && !amendTo?.id;

  return (
    <Box display="flex" alignItems="center">
      {(isDraftPrint || isApprovePrint) && (
        <>
          <Stack direction="row" justifyContent="center" spacing={1.5}>
            <IconButton
              onClick={() => handleDraftPreview()}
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
              text={'insurance'}
              onPrintOpen={() => {
                setOpenPrint(false);
                setPrintableObj(null);
              }}
              child={
                <InsuranceSODraftPrint
                  printObj={printableObj}
                  footerTotalObj={insSOFooterObj}
                  printedName={userData?.name}
                />
              }
            />
          )}
        </>
      )}
      {isHoldClose && <InsuranceServiceOrderStatus />}

      {(isPaymentCreate || isInvCreate || isCancelSO || isAmendSO) && (
        <IconButton onClick={(event) => handleOpen(event)}>
          <MoreVertIcon />
        </IconButton>
      )}

      {anchorEl && isStatus !== 'Completed' && (
        <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
          {isPaymentCreate && <MenuItem onClick={() => handleSOPayment()}>Create Payment</MenuItem>}
          {/* {isInvCreate && setting?.create_invoice_from_service_order ? <MenuItem onClick={() => createInvLink()}>Create Invoice</MenuItem> : <Tooltip title="This permission is closed by admin" >
            <span>
              <MenuItem disabled={true} >Create Invoice</MenuItem>
            </span>
          </Tooltip>} */}
          {isInvCreate && setting?.create_invoice_from_service_order && (
            <MenuItem onClick={() => createInvLink()}>Create Invoice</MenuItem>
          )}
          {isInvCreate && !setting?.create_invoice_from_service_order && (
            <Tooltip title="This permission is closed by admin">
              <span>
                <MenuItem disabled={true}>Create Invoice</MenuItem>
              </span>
            </Tooltip>
          )}
          {isCancelSO && (
            <InsuranceSOCancelModal
              selectedId={insSOObj?.id}
              billType={insSOObj?.bill_type}
              setAnchorEl={setAnchorEl}
              changeTab={setValue}
            />
          )}
          {isAmendSO && <MenuItem onClick={() => handleSOAmend()}>Amend</MenuItem>}
        </DropDown>
      )}
    </Box>
  );
};
export default InsuranceSOHeaderAction;
