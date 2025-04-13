import React, { useState } from 'react';
import { IconButton, ListItemIcon, ListItemText, MenuItem, Stack } from '@mui/material';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import PrintComponent from 'src/components/ui/PrintComponent';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { AppearDraftInv, ApproveInvPdf } from '../../../../../billing-new/invoices/cash-invoice/config/CashInvoiceApi';
import { invoiceInsuranceItemsCalc } from 'src/utils/billingCalculations';
import InsuranceInvDraft from '../../../../../billing-new/billing-prints/invoice-print/InsuranceInvDraft';
import InsuranceInvApproved from '../../../../../billing-new/billing-prints/invoice-print/InsuranceInvApproved';
import { t } from 'i18next';
import Loading from 'src/components/Loading';

const InsuranceInvPrintIcon = ({ isDraftPrint, isApprovePrint, id, from }) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.AuthSlice);

  const [printAbleInvoice, setPrintAbleInvoice] = useState(null);
  const [openPrint, setOpenPrint] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDraftPreview = () => {
    setLoading(true);
    dispatch(AppearDraftInv(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;

          var c_id = newObj?.patient_information?.country_id || '';
          var coInsMax =
            Number(newObj?.visit_information?.patient_max_payable || 0) - Number(newObj?.visit_payable || 0);
          var coInsPatientShare = Number(newObj?.coinsurance_patient_share || 0);
          var coInsWithVat = 0;
          var netAmount = 0;
          var netInsReceivable = 0;
          const {
            newArr,
            totalGrossAmount,
            totalDiscountAmount,
            totalBeforeVat,
            totalVatAmount,
            totalVatExmpt,
            totalQty,

            totalPatientShare,
            totalPatientVat,
            totalInsuranceReceivable,
            totalInsuranceReceivableVat,
          } = invoiceInsuranceItemsCalc(newObj?.services, c_id, coInsPatientShare, coInsMax);

          coInsWithVat = totalPatientShare + totalPatientVat;
          netAmount = coInsWithVat - totalPatientVat;
          netInsReceivable = totalInsuranceReceivable + totalInsuranceReceivableVat;
          var footerObj = {
            gross_amount: totalGrossAmount,
            discount_amount: totalDiscountAmount,
            net_before_vat: totalBeforeVat,
            tax: totalVatAmount,
            // cash_invoice_information
            citizen_vat_exemption: totalVatExmpt,
            net_amount: netAmount,
            quantity: totalQty,
            co_insurance_with_vat: coInsWithVat,
            co_insurance: totalPatientShare,
            vat_on_co_insurance: totalPatientVat,
            // credit invoice info
            insurance_credit_receivable: totalInsuranceReceivable,
            vat_on_insurance_credit_receivable: totalInsuranceReceivableVat,
            citizen_vat_exemption_insurance_credit_receivable: 0,
            net_insurance_credit_receivable: netInsReceivable,
          };

          setTimeout(() => {
            setPrintAbleInvoice({
              ...newObj,
              services: newArr,
              fObj: footerObj,
            });
            setOpenPrint(true);
            setLoading(false);
          }, 1000); // 1 second delay
        } else {
          setLoading(false)
        }
      });
  };

  const handleApprovePreview = () => {
    setLoading(true)
    dispatch(ApproveInvPdf(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTimeout(() => {
            setPrintAbleInvoice(data?.data);
            setOpenPrint(true);
            setLoading(false);
          }, 1000); // 1 second delay
        } else {
          setLoading(false);
        }
      });
  };

  return (
    <>
      {isDraftPrint && (
        <>
          {from === 'list' ? (
            <MenuItem onClick={() => handleDraftPreview()}>
              <ListItemIcon>
                <LocalPrintshopTwoToneIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{loading ? <Loading text="Printing" /> : t('print')}</ListItemText>
            </MenuItem>
          ) : (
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
          )}
          {printAbleInvoice && openPrint && (
            <PrintComponent
              text={'Insurance Draft Print'}
              onPrintOpen={() => {
                setOpenPrint(false);
                setPrintAbleInvoice(null);
              }}
              child={<InsuranceInvDraft invoice={printAbleInvoice} printedName={userData?.name} />}
            />
          )}
        </>
      )}
      {isApprovePrint && (
        <>
          {from === 'list' ? (
            <MenuItem onClick={() => handleApprovePreview()}>
              <ListItemIcon>
                <LocalPrintshopTwoToneIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{loading ? <Loading text="Printing" /> : t('print')}</ListItemText>
            </MenuItem>
          ) : (
            <Stack direction="row" justifyContent="center" spacing={1.5}>
              <IconButton
                onClick={() => handleApprovePreview()}
                sx={{
                  ':hover': {
                    color: (t) => t.palette.primary.main,
                  },
                }}
              >
                <LocalPrintshopTwoToneIcon />
              </IconButton>
            </Stack>
          )}
          {printAbleInvoice && openPrint && (
            <PrintComponent
              text={'Insurance Approve Print'}
              onPrintOpen={() => {
                setOpenPrint(false);
                setPrintAbleInvoice(null);
              }}
              child={<InsuranceInvApproved invoice={printAbleInvoice} printedName={userData?.name} />}
            />
          )}
        </>
      )}
    </>
  );
};

export default InsuranceInvPrintIcon;
// if (newObj?.actual_type === 'Cash') {
// } else if (newObj?.actual_type === 'Credit') {
//   dispatch(
//     handleInvPkgServices({
//       check: 'calc',
//       c_id: pInfo?.country_id,
//       billType: 'Credit',
//       co_ins_max: customerObj?.patient_credit_information?.maximum_payable,
//       co_ins_patient_share: customerObj?.patient_credit_information?.patient_share,
//     })
//   );
// } else if (newObj?.actual_type === 'Insurance') {
//   var coInsMax =
//     Number(newObj?.visit_information?.patient_max_payable || 0) - Number(newObj?.visit_payable || 0);
//   dispatch(
//     handleInvPkgServices({
//       check: 'calc',
//       c_id: pInfo?.country_id,
//       billType: 'Insurance',
//       co_ins_max: coInsMax,
//       co_ins_patient_share: Number(newObj?.coinsurance_patient_share || 0),
//     })
//   );
// }
