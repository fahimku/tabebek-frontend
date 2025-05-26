import React, { useState } from 'react';
import { IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { handleServiceOrderStatus } from '../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import ServiceOrderDeleteReasonModal from './ServiceOrderDeleteReasonModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import PrintIcon from '@mui/icons-material/Print';
import SendIcon from '@mui/icons-material/Send';
import PrintComponent from 'src/components/ui/PrintComponent';
import ServiceOrderDraftPrint from '../../billing-prints/service-order-prints/ServiceOrderDraftPrint';
import { DraftSOPrint, GetApprovedServiceOrderView, GetSingleServiceOrder } from '../config/ServiceOrderApi';
import ServiceOrderApprovedPrint from '../../billing-prints/service-order-prints/ServiceOrderApprovedPrint';
import { t } from 'i18next';
import DeleteIcon from '@mui/icons-material/Delete';
import { cashMultipleFooterCalc } from '../cash-service-order/cash-so-multi-detail';
import { provider_types } from 'src/services/shared/SharedObjects';
import Loading from 'src/components/Loading';
import { SOCashItemsCalc } from '../cash-service-order/utills';
import { whatsAppLogo } from 'src/constants/images';
import InsuranceSODraftPrint from 'src/features/billing-new/billing-prints/service-order-prints/InsuranceSODraftPrint';
import CreditSODraftPrint from 'src/features/billing-new/billing-prints/service-order-prints/CreditSODraftPrint';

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
  const [loading, setLoading] = useState(false);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

  const businessUnit = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0];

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
    setLoading(true);
    dispatch(GetApprovedServiceOrderView(stId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;

          var finalList = [];
          newObj?.practitioners?.map((docItem) => {
            const dType = provider_types?.find((i) => i?.value === docItem?.type);
            const findSp = {
              ...docItem?.speciality_information,
              speciality_name: docItem?.speciality_information?.name,
            };
            const billArr = [];
            const productArr = [];
            newObj?.bill_services?.forEach((i) => {
              if (i?.staff_id == docItem?.staff_id || i?.staff_id?.length > 0) {
                billArr.push(i);
              }
            });
            if (newObj?.products?.length > 0) {
              newObj?.products?.forEach((i) => {
                var uomObj = i?.unit_types?.find((j) => j?.unit_type_id === i?.unit_type_id);
                productArr.push({
                  ...i,
                  unit_type: uomObj,
                  type: 'Product',
                });
              });
            }
            var obj = {
              staff_id: docItem?.staff_information || '',
              staff_type: dType,
              specialty_id: findSp,
              sub_specialty_id: docItem?.sub_speciality_information,
              spList: [],
              srAndPkgList: [...billArr, ...productArr],
            };

            finalList = [...finalList, obj];
            const fCalc = cashMultipleFooterCalc(newObj);
            // var fValue = {
            //   quantity: newObj?.quantity,
            //   gross_amount: newObj?.gross_amt,
            //   discount_amount: newObj?.discount_amt,
            //   before_vat: newObj?.before_vat_amt,
            //   vat: newObj?.vat_amt,
            //   citizen_vat_exemption: newObj?.vat_exempt_amt,
            //   net_amount: newObj?.cash_so_information?.net_amount,
            // };
            setTimeout(() => {
              const obj = {
                ...newObj,
                bill_services: finalList,
                fCalc,
              };
              setPrintableObj(obj);
              setOpenPrint(true);
              setLoading(false);
            }, 1000); // 1 second delay
          });
        } else {
          setLoading(false);
        }
      });
  };

  const handleSODraft = (dId) => {
    setLoading(true);
    dispatch(GetSingleServiceOrder(dId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          handleCashSOPrintData(newObj);
        } else {
          setLoading(false);
        }
      });
  };

  const handleCashSOPrintData = (newObj) => {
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
      const productArr = [];
      const dType = provider_types?.find((i) => i?.value === docItem?.type);
      newObj?.bill_services?.forEach((i) => {
        if (
          i?.staff_id == docItem?.staff_id ||
          (i?.services?.length > 0 && i?.services[0]?.staff_id == docItem?.staff_id)
        ) {
          if (i?.type === 'Service') {
            billArr.push({
              ...i,
              discount: i?.implement_discount,
              discount_amount: i?.implement_discount_amount,
            });
          } else {
            var pArr = [];
            i?.services?.map((pItem) => {
              pArr.push({
                ...pItem,
                max_discount: pItem?.discount,
                max_discount_amount: pItem?.discount_amount,
                discount: pItem?.implement_discount,
                discount_amount: pItem?.implement_discount_amount,
              });
            });
            billArr.push({
              ...i,
              services: pArr,
            });
          }
        }
      });
      if (newObj?.products?.length > 0) {
        newObj?.products?.forEach((i) => {
          var uomObj = i?.unit_types?.find((j) => j?.unit_type_id === i?.unit_type_id);
          productArr.push({
            ...i,
            unit_type: uomObj,
            type: 'Product',
          });
        });
      }

      const { newArr, footerObj } = SOCashItemsCalc([...billArr, ...productArr], newObj?.patient_information?.id_type);
      var obj = {
        staff_id: docItem?.staff_information || '',
        staff_type: dType,
        specialty_id: docItem?.speciality_information,
        sub_specialty_id: docItem?.sub_speciality_information,
        spList: [],
        srAndPkgList: newArr,
      };
      finalList = [...finalList, obj];
      combinObj = {
        quantity: combinObj?.quantity + footerObj?.quantity,
        gross_amount: combinObj?.gross_amount + footerObj?.gross_amount,
        discount_amount: combinObj?.discount_amount + footerObj?.discount_amount,
        before_vat: combinObj?.before_vat + footerObj?.before_vat,
        vat: combinObj?.vat + footerObj?.vat,
        citizen_vat_exemption: combinObj?.citizen_vat_exemption + footerObj?.citizen_vat_exemption,
        net_amount: combinObj?.net_amount + footerObj?.net_amount,
      };
    });
    const pObj = {
      ...newObj,
      bill_services: finalList,
    };

    setTimeout(() => {
      setFObj(combinObj);
      setPrintableObj(pObj);
      setOpenPrint(true);
      setLoading(false);
    }, 1000); // 1 second delay
  };

  const handleWhatsappLink = () => {
    const pPhone = row?.patient_information?.phone || '966565625980';
    const printLink = `${window.location.origin}/service-order/${row?.hashId}`;

    window.open(`https://api.whatsapp.com/send?phone=+${pPhone}&text=${encodeURIComponent(printLink)}`);
  };

  const handleDraftLink = () => {
    const printLink = `${window.location.origin}/so-draft/${row?.hashId}`;
    window.open(`${printLink}`);
  };

  const handleDeleteSO = () => {
    setShow(true);
  };

  return (
    <>
      {openPrint && (
        <PrintComponent
          text={''}
          onPrintOpen={() => {
            setOpenPrint(false);
            setPrintableObj(null);
          }}
          child={
            row?.status === 'Draft' ? (
              row?.bill_type === 'Cash' ? (
                <ServiceOrderDraftPrint printObj={printableObj} footerTotalObj={fObj} printedName={userData?.name} />
              ) : row?.bill_type === 'Insurance' ? (
                <InsuranceSODraftPrint printObj={printableObj} footerTotalObj={fObj} printedName={userData?.name} />
              ) : row?.bill_type === 'Credit' ? (
                <CreditSODraftPrint printObj={printableObj} footerTotalObj={fObj} printedName={userData?.name} />
              ) : (
                ''
              )
            ) : (
              <ServiceOrderApprovedPrint printObj={printableObj} printedName={userData?.name} />
            )
          }
        />
      )}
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
          {/* <MenuItem
            onClick={() => {
              row.status === 'Draft' ? handleSODraft(row?.id) : handleSOView(row?.id);
            }}
          >
            <ListItemIcon>
              <PrintIcon fontSize="small" sx={{ fontSize: '1.1rem' }} />
            </ListItemIcon>
            <ListItemText>{loading ? <Loading text="Printing" /> : t('print')}</ListItemText>
          </MenuItem> */}
          {row?.status !== 'Draft' && (
            <MenuItem onClick={() => handleSOView(row?.id)}>
              <ListItemIcon>
                <PrintIcon fontSize="small" sx={{ fontSize: '1.1rem' }} />
              </ListItemIcon>
              <ListItemText>{loading ? <Loading text="Printing" /> : t('print')}</ListItemText>
            </MenuItem>
          )}
          {row?.status === 'Draft' && (
            <MenuItem onClick={() => handleDraftLink()}>
              <ListItemIcon>
                <PrintIcon fontSize="small" sx={{ fontSize: '1.1rem' }} />
              </ListItemIcon>
              <ListItemText>{t('Print')}</ListItemText>
            </MenuItem>
          )}
          {row?.status !== 'Draft' && (
            <MenuItem
              onClick={() => handleWhatsappLink()}
              disabled={!businessUnit?.respond_ai || !businessUnit?.respond_ai?.status}
            >
              <ListItemIcon>
                {businessUnit?.respond_ai && businessUnit?.respond_ai?.status ? (
                  <img src={whatsAppLogo} width={25} height={25} />
                ) : (
                  <SendIcon fontSize="small" sx={{ fontSize: '1.1rem' }} />
                )}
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
    </>
  );
};
export default SOTableAction;
