import React, { useState } from 'react';
import { IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import {
  handlePrintObjectServiceOrderView,
  handleServiceOrderStatus,
  handleSOPatient,
} from '../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import ServiceOrderDeleteReasonModal from './ServiceOrderDeleteReasonModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import PrintIcon from '@mui/icons-material/Print';
import SendIcon from '@mui/icons-material/Send';
import PrintComponent from 'src/components/ui/PrintComponent';
import { handleCashMultiStaffServices, setSOLoading } from '../cash-service-order/config/CashServiceOrderSlice';
import ServiceOrderDraftPrint from '../../billing-prints/service-order-prints/ServiceOrderDraftPrint';
import { GetApprovedServiceOrderView, GetSingleServiceOrder, GetSOStaff, SOStaffSp } from '../config/ServiceOrderApi';
import ServiceOrderApprovedPrint from '../../billing-prints/service-order-prints/ServiceOrderApprovedPrint';
import { t } from 'i18next';
import { cashItemsCalculation } from 'src/utils/billingCalculations';
import { cashSingleFooterCalc } from '../cash-service-order/cash-so-single-detail';
import DeleteIcon from '@mui/icons-material/Delete';

const SOTableAction = ({ row }) => {
  const { userData } = useSelector((state) => state.AuthSlice);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [anchorEl, setAnchorEl] = useState(null);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const [printableObj, setPrintableObj] = React.useState(null);
  const [openPrint, setOpenPrint] = React.useState(false);
  const [fObj, setFObj] = React.useState(null);
  const [show, setShow] = useState(false);

  const isDelete = row?.status === 'Draft' && roleHasPermissionList?.billing_service_order?.delete;

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleNavigate = () => {
    dispatch(handleServiceOrderStatus(false));
    if (roleHasPermissionList?.billing_service_order?.edit && row?.status === 'Draft') {
      navigate(`/billing/update-service-order/${row?.id}`, {
        state: {
          isView: false,
          status: row?.status,
          billType: row?.bill_type,
        },
      });
    }
    if (roleHasPermissionList?.billing_service_order?.view && row?.status !== 'Draft') {
      navigate(`/billing/view-service-order/${row?.id}`, {
        state: {
          isView: true,
          status: row?.status,
        },
      });
    }
  };

  const handleSOView = (stId) => {
    dispatch(GetApprovedServiceOrderView(stId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          const fCalc = cashSingleFooterCalc(newObj);

          if (newObj?.so_section === 'Multiple') {
            // const obj = {
            //   ...newObj,
            //   bill_services: cashMultiStaffList,
            //   fCalc,
            // };
            // setPrintableObj(obj);
            // setOpenPrint(true);
          } else {
            const obj = {
              ...newObj,
              fCalc,
            };
            setPrintableObj(obj);
            setOpenPrint(true);
          }
        }
      });
  };

  const handleSODraft = (dId) => {
    dispatch(GetSingleServiceOrder(dId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          if (newObj?.so_section === 'Multiple') {
            handleIsMultipleData(newObj);
          } else {
            handleIsSingleData(newObj);
          }
        }
      });
  };

  const handleIsSingleData = (newObj) => {
    var billArr = [];
    newObj?.bill_services?.forEach((i) => {
      billArr.push({
        ...i,
        discount: i?.implement_discount,
        discount_amount: i?.implement_discount_amount,
      });
    });
    const { newArr, footerObj } = cashItemsCalculation(billArr, newObj?.patient_information?.country_id);

    const obj = {
      ...newObj,
      bill_services: newArr,
    };
    setFObj(footerObj);
    setPrintableObj(obj);
    setOpenPrint(true);
  };

  const handleIsMultipleData = (newObj) => {
    var finalList = [];
    var combinObj = {
      quantity: 0,
      gross_amount: 0,
      discount_amount: 0,
      before_vat: 0,
      vat: 0,
      citizen_vat_exemption: 0,
      net_amount: 0,
    };
    newObj?.practitioners?.map((docItem) => {
      const billArr = [];
      newObj?.bill_services?.forEach((i) => {
        if (
          i?.staff_id == docItem?.staff_id ||
          (i?.services?.length > 0 && i?.services[0]?.staff_id == docItem?.staff_id)
        ) {
          billArr.push({
            ...i,
            discount: i?.implement_discount,
            discount_amount: i?.implement_discount_amount,
          });
        }
      });
      const { newArr, footerObj } = cashItemsCalculation(billArr, newObj?.patient_information?.country_id);
      var obj = {
        staff_id: docItem?.staff_information || '',
        staff_type: null,
        specialty_id: docItem?.speciality_information,
        sub_specialty_id: docItem?.sub_speciality_information,
        spList: [],
        srAndPkgList: newArr,
      };
      combinObj = {
        quantity: combinObj?.quantity + footerObj?.quantity,
        gross_amount: combinObj?.gross_amount + footerObj?.gross_amount,
        discount_amount: combinObj?.discount_amount + footerObj?.discount_amount,
        before_vat: combinObj?.before_vat + footerObj?.before_vat,
        vat: combinObj?.vat + footerObj?.vat,
        citizen_vat_exemption: combinObj?.citizen_vat_exemption + footerObj?.citizen_vat_exemption,
        net_amount: combinObj?.net_amount + footerObj?.net_amount,
      };
      finalList = [...finalList, obj];
    });
    const pObj = {
      ...newObj,
      bill_services: finalList,
    };
    setFObj(combinObj);
    setPrintableObj(pObj);
    setOpenPrint(true);
  };

  const handleWhatsappLink = () => {
    const pPhone = row?.patient_information?.phone || '966565625980';
    const printLink = `${window.location.origin}/service-order/${row?.hashId}`;

    window.open(`https://api.whatsapp.com/send?phone=+${pPhone}&text=${encodeURIComponent(printLink)}`);
  };

  const handleDeleteSO = () => {
    setShow(true);
  };

  return (
    <>
      <IconButton onClick={(event) => handleOpen(event)}>
        <MoreVertIcon />
      </IconButton>

      {anchorEl && (
        <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
          <MenuItem onClick={() => handleNavigate()}>
            <ListItemIcon>
              <RemoveRedEyeIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('view')}</ListItemText>
          </MenuItem>
          <MenuItem
            onClick={() => {
              row.status === 'Draft' ? handleSODraft(row?.id) : handleSOView(row?.id);
            }}
          >
            <ListItemIcon>
              <PrintIcon fontSize="small" sx={{ fontSize: '1.1rem' }} />
            </ListItemIcon>
            <ListItemText>{t('print')}</ListItemText>
          </MenuItem>
          {row?.status !== 'Draft' && (
            <MenuItem onClick={() => handleWhatsappLink()}>
              <ListItemIcon>
                <SendIcon fontSize="small" sx={{ fontSize: '1.1rem' }} />
              </ListItemIcon>
              <ListItemText>{t('whatsApp')}</ListItemText>
            </MenuItem>
          )}
          {isDelete && (
            <MenuItem onClick={() => handleDeleteSO()}>
              <ListItemIcon>
                <DeleteIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Delete</ListItemText>
            </MenuItem>
          )}
        </DropDown>
      )}

      {isDelete && (
        <ServiceOrderDeleteReasonModal selectedId={row?.id} setAnchorEl={setAnchorEl} open={show} close={setShow} />
      )}
      {row.status === 'Draft' && openPrint && (
        <PrintComponent
          text={''}
          onPrintOpen={() => {
            setOpenPrint(false);
            setPrintableObj(null);
          }}
          child={<ServiceOrderDraftPrint printObj={printableObj} footerTotalObj={fObj} printedName={userData?.name} />}
        />
      )}
      {row.status !== 'Draft' && openPrint && (
        <PrintComponent
          text={''}
          onPrintOpen={() => {
            setOpenPrint(false);
            setPrintableObj(null);
          }}
          child={<ServiceOrderApprovedPrint printObj={printableObj} printedName={userData?.name} />}
        />
      )}
    </>
  );
};
export default SOTableAction;
// dispatch(GetSOStaff())
// .unwrap()
// .then(({ data }) => {
//   if (data?.success) {
//     var finalList = [];

//     newObj?.practitioners?.map((docItem) => {
//       const findDoc = data?.data?.find((i) => i?.id === docItem?.staff_id);
//       dispatch(
//         SOStaffSp({
//           date: '',
//           practitioner_id: findDoc?.id,
//           allow_multiple_appointments: findDoc?.allow_multiple_appointments || '',
//         })
//       )
//         .unwrap()
//         .then(({ data }) => {
//           if (data?.success && data?.data?.length > 0) {
//             const findSp = data?.data?.find((i) => i?.id === docItem?.specialty_id);
//             const findSubSp = findSp?.sub_specialities?.find((i) => i?.id === docItem?.sub_specialty_id);
//             const billArr = [];
//             newObj?.bill_services?.forEach((i) => {
//               if (
//                 i?.staff_id == findDoc?.id ||
//                 (i?.services?.length > 0 && i?.services[0]?.staff_id == findDoc?.id)
//               ) {
//                 billArr.push({
//                   ...i,
//                   discount: i?.implement_discount,
//                   discount_amount: i?.implement_discount_amount,
//                 });
//               }
//             });
//             var obj = {
//               staff_id: findDoc || '',
//               staff_type: null,
//               specialty_id: findSp,
//               sub_specialty_id: findSubSp,
//               spList: data?.data,
//               srAndPkgList: billArr,
//             };

//             finalList = [...finalList, obj];
//             dispatch(
//               handleCashMultiStaffServices({
//                 check: 'REPLACE_ARR',
//                 value: finalList,
//                 fValue: null,
//               })
//             );
//             dispatch(
//               handleCashMultiStaffServices({
//                 check: 'CASH_MULTI_CALC',
//                 c_id: newObj?.patient_information?.country_id,
//               })
//             );
//             console.log('newObj', newObj);
//             setTimeout(() => {
//               const obj = {
//                 ...newObj,
//                 bill_services: finalList,
//               };

//               setPrintableObj(obj);
//               setOpenPrint(true);
//             }, 1000);
//           }
//         });
//     });
//     dispatch(setSOLoading(false));
//     // if (approve_service_order?.add) {
//     //   dispatch(handleServiceOrderStatus(false));
//     // } else {
//     //   dispatch(handleServiceOrderStatus(true));
//     // }
//   } else {
//     dispatch(setSOLoading(false));
//     // if (approve_service_order?.add) {
//     //   dispatch(handleServiceOrderStatus(false));
//     // } else {
//     //   dispatch(handleServiceOrderStatus(true));
//     // }
//   }
// });
