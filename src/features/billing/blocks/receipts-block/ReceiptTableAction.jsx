import { Box, IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { PrintReceipt } from 'src/features/billing/config/BillingApi';
import DropDown from 'src/components/ui/DropDown';
import ReceiptDeleteReasonModal from './ReceiptDeleteReasonModal';
import { useNavigate } from 'react-router-dom';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import PaymentCancelReasonModal from './PaymentCancelReasonModal';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import PrintIcon from '@mui/icons-material/Print';
import SendIcon from '@mui/icons-material/Send';
import PrintComponent from 'src/components/ui/PrintComponent';
import { handlePaymentReset, handleViewPaymentArrs } from 'src/features/billing-new/payments/config/BillsPaymentSlice';
import PaymentPrint from 'src/features/billing-new/billing-prints/payment-prints/PaymentPrint';
import { GetDraftRefundPayment, ViewApprovePayReceipt } from 'src/features/billing-new/payments/config/BillsPaymentApi';
import Loading from 'src/components/Loading';
import { t } from 'i18next';
SendIcon;

const ReceiptTableAction = ({ row, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { billing_draft_payment, billing_payment, billing_print_payment, billing_print_advance_payment } =
    roleHasPermissionList;

  const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  const [openPrint, setOpenPrint] = useState(false);
  const [loading, setLoading] = useState(false);
  const [menu, setMenu] = useState(null);

  const handleOpenPreview = () => {
    setLoading(true);
    console.log({ row });
    if (row?.section === 'Pay') {
      if (row?.receipt_status === 'Draft') {
        dispatch(GetDraftRefundPayment(row?.id))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setPrintAbleInvoice(data?.data);
              setTimeout(() => {
                setOpenPrint(true);
                setLoading(false);
              }, 1000);
            } else {
              setLoading(false);
            }
          });
      } else {
        dispatch(ViewApprovePayReceipt(row?.id))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              const { mainArr } = handleViewPaymentArrs(data?.data?.pay_receipts);
              var totalAllocated = 0;
              var totalUnAllocated = 0;
              mainArr?.map((i) => {
                totalAllocated += i?.allocated_amount || 0;
                totalUnAllocated += i?.unallocated_amount || 0;
              });
              const footerCalc = {
                allowcated_amt: totalAllocated,
                unAllowcated_amt: totalUnAllocated,
                diff_amt: 0,
              };
              setPrintAbleInvoice({
                ...data?.data,
                advance_service: mainArr,
                paymentFooterCalc: footerCalc,
              });
              setTimeout(() => {
                setOpenPrint(true);
                setLoading(false);
              }, 1000);
            } else {
              setLoading(false);
            }
          });
      }
    } else {
      dispatch(PrintReceipt(row?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setPrintAbleInvoice(data?.data);
            setTimeout(() => {
              setOpenPrint(true);
              setLoading(false);
            }, 1000);
          } else {
            setLoading(false);
          }
        });
    }
  };

  const handleMenu = (event) => {
    setMenu(event.currentTarget);
  };

  const handleEdit = () => {
    if (row?.section === 'Service Order') {
      navigate(`/billing/receipts/service-order-payment/${row?.id}`);
    } else {
      navigate(`/billing/receipts/draft-receipt/${row?.id}`);
    }
  };

  const handleView = () => {
    dispatch(handlePaymentReset());
    if (row?.receipt_status === 'Draft') {
      if (row?.type === 'Receive' && row?.section === 'Service Order') {
        navigate(`/billing/receipts/service-order-payment/${row?.id}`, {
          state: {
            section: row?.section,
            type: row?.type,
          },
        });
      } else {
        navigate(`/billing/receipts/simple-payment/${row?.id}`, {
          state: {
            type: row?.type,
            status: 'Draft',
          },
        });
      }
    } else {
      if (row?.type === 'Receive' && row?.section === 'Service Order') {
        navigate(`/billing/receipts/service-order-payment/${row?.id}`, {
          state: {
            isView: true,
            section: row?.section,
            type: row?.type,
          },
        });
      } else {
        navigate(`/billing/receipts/simple-payment/${row?.id}`, {
          state: {
            isView: true,
            type: row?.type,
            status: 'Approve',
          },
        });
      }
    }
  };
  // const handleView = () => {
  //   if (row?.section === 'Service Order') {
  //     navigate(`/billing/receipts/service-order-payment/${row?.id}`, {
  //       state: {
  //         isView: true,
  //         id: row?.id,
  //       },
  //     });
  //   } else {
  //   }
  // };

  const handleAmend = () => {
    navigate(`/billing/receipts/service-order-payment`, {
      state: {
        id,
      },
    });
  };

  const printPermission = row?.create_advance_receipt
    ? billing_print_advance_payment?.view
    : billing_print_payment?.view;
  const isDelete = row?.receipt_status !== 'Approved' && billing_draft_payment?.delete;

  console.log(row?.receipt_status);

  const handleWhatsappLink = () => {
    const pPhone = row?.patient_information?.phone || '966565625980';
    const printLink = `${window.location.origin}/${row?.section === 'Service Order' ? 'service-order-payment' : 'payment'}/${row?.hashId}`;
    window.open(`https://api.whatsapp.com/send?phone=+${pPhone}&text=${encodeURIComponent(printLink)}`);
  };
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        {/* row?.receipt_status !== 'Draft' && */}
        {/* <PermissionsGate access={printPermission}>
          <InvoiceToolbar handleOpen={() => handleOpenPreview()}>
            <PaymentPrint invoice={printAbleInvoice} />
          </InvoiceToolbar>
        </PermissionsGate> */}

        <IconButton onClick={(event) => handleMenu(event)}>
          <MoreVertIcon />
        </IconButton>

        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            {/* {row?.receipt_status !== 'Approved' && billing_draft_payment?.edit && (
              <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
            )}
            {row?.receipt_status === 'Draft' && billing_payment?.view && (
              <MenuItem onClick={() => handleView()}>View</MenuItem>
            )}
            {row?.receipt_status === 'Draft' && billing_payment?.view && (
              <MenuItem onClick={() => handleAmend()}>Amend</MenuItem>
            )} */}
            {isDelete && (
              <ReceiptDeleteReasonModal isAdvance={row?.create_advance_receipt} row={row} fetchList={fetchList} />
            )}

            {/* {row?.receipt_status !== 'Draft' && billing_draft_payment?.delete && (
              <PaymentCancelReasonModal row={row} fetchList={fetchList} />
            )} */}

            {/* {isDelete && <ServiceOrderDeleteReasonModal selectedId={row?.id} setAnchorEl={setAnchorEl} />} */}

            <MenuItem onClick={() => handleView()}>
              <ListItemIcon>
                <RemoveRedEyeIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>View</ListItemText>
            </MenuItem>
            <PermissionsGate access={printPermission}>
              <MenuItem
                onClick={() => {
                  handleOpenPreview();
                }}
              >
                <ListItemIcon>
                  <PrintIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>{loading ? <Loading text="Printing" /> : t('print')}</ListItemText>
              </MenuItem>
            </PermissionsGate>
            {row?.receipt_status !== 'Draft' && (
              <MenuItem onClick={() => handleWhatsappLink()}>
                <ListItemIcon>
                  <SendIcon fontSize="small" />
                </ListItemIcon>
                <ListItemText>WhatsApp</ListItemText>
              </MenuItem>
            )}
          </DropDown>
        )}
      </Box>
      {openPrint && (
        <PrintComponent
          text={''}
          onPrintOpen={() => {
            setOpenPrint(false);
          }}
          child={<PaymentPrint invoice={printAbleInvoice} printedName={userData?.name} />}
        />
      )}
    </>
  );
};
export default ReceiptTableAction;
