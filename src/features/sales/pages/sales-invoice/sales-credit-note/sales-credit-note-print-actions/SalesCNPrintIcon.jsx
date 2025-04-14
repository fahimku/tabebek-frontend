import React, { useState } from 'react';
import { IconButton, ListItemIcon, ListItemText, MenuItem, Stack } from '@mui/material';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import PrintComponent from 'src/components/ui/PrintComponent';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import SalesCNApprovedPrint from '../../sales-prints/sales-credit-note-prints/SalesCNApprovedPrint';
import SalesCNDraftPrint from '../../sales-prints/sales-credit-note-prints/SalesCNDraftPrint';
import { GetBUTax, DraftTaxCNPrint } from '../config/SalesCNApi';
import { ApproveCreditNotePdf } from '../../../../../billing-new/invoices/cash-invoice/config/CashInvoiceApi';
import { salesCNItemsCalc } from '../add-update-sales-credit-note/utills';
import Loading from 'src/components/Loading';

const SalesCNPrintIcon = ({ isDraftPrint, isApprovePrint, id, from }) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.AuthSlice);

  const [printAbleInvoice, setPrintAbleInvoice] = useState(null);
  const [openPrint, setOpenPrint] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleDraftPreview = () => {
    setLoading(true);
    dispatch(DraftTaxCNPrint(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;

          dispatch(GetBUTax())
            .unwrap()
            .then((response) => {
              if (response?.data?.success) {
                var arr = [];
                newObj?.items?.forEach((item) => {
                  var taxObj = response?.data?.data?.find((i) => i?.precentage == item?.vat);
                  arr.push({
                    ...item,
                    vat: taxObj,
                  });
                });
                if (newObj?.actual_type === 'Credit') {
                  // dispatch(
                  //   handleSalesCNTableData({
                  //     check: 'calc',
                  //     billType: 'Credit',
                  //   })
                  // );
                } else if (newObj?.actual_type === 'Insurance') {
                  const { newArr, footerObj } = salesCNItemsCalc(arr);
                  setTimeout(() => {
                    setPrintAbleInvoice({
                      ...newObj,
                      services: newArr,
                      fObj: footerObj,
                    });
                    setOpenPrint(true);
                    setLoading(false);
                  }, 2000); // 1 second delay
                }
              }
            });
        } else {
          setLoading(false);
        }
      });
  };

  const handleApprovePreview = () => {
    setLoading(true);
    dispatch(ApproveCreditNotePdf(id))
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
              child={<SalesCNDraftPrint invoice={printAbleInvoice} printedName={userData?.name} />}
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
              child={<SalesCNApprovedPrint invoice={printAbleInvoice} printedName={userData?.name || ''} />}
            />
          )}
        </>
      )}
    </>
  );
};

export default SalesCNPrintIcon;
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
