import { AccordionDetails, AccordionSummary, Box, Grid, MenuItem } from '@mui/material';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { GetApprovedServiceOrderView, GetSingleServiceOrder, UpdateServiceOrder } from '../../config/ServiceOrderApi';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import { getDateFormate, getToday } from 'src/constants/helper';
import { t } from 'i18next';
import {
  handleAppointmentData,
  handleBillPackageService,
} from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import AddIcon from '@mui/icons-material/Add';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { ApptAssignedServices } from 'src/features/schedules/pages/appointments/config/AppointmentApi';
import BillingServicesPackagesModal from 'src/features/schedules/pages/appointments/components/utils/blocks/billing-services-packages-modal/BillingServicesPackagesModal';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { useSelector } from 'react-redux';
import { fNumber } from 'src/utils/formatNumber';
import ServiceOrderActivityLogs from './ServiceOrderActivityLogs';
import ServiceOrderAssignedItemTable from './ServiceOrderAssignedItemTable';
import { cashApproveItemsCalc, cashItemsCalculation } from 'src/utils/billingCalculations';
import { handleServiceOrderCalcArr, handleServiceOrderStatus } from '../../config/ServiceOrderSlice';

const ServiceOrderDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      date: getToday(),
      customer_purchase_order: '',
      order_type: '',
      delivery_date: getToday(),
      warehouses_id: '',
      patient_id: '',
      iqama_id_no: '',
      bill_type: '',
      staff_id: '',
      sp: '',
      sub_sp: '',
      comment: '',
      cost_center_id: '',
    },
  });
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singlePackageServicesList } = useSelector((state) => state.AppointmentSlice);
  const { serviceOrderStatus } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const {
    draft_service_order,
    approve_service_order,
    service_order_qty,
    service_order_discount,
    service_order_delete,
    service_order_add_item,
    service_order_add_service,
    service_order_add_package,
    draft_service_order_print,
    approve_service_order_print,
    approve_service_order_cancel,
  } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList[0];

  const [singleObjData, setSingleObjData] = useState(null);
  const [totalObj, setTotalObj] = useState(null);
  const [servicePkgMainArr, setServicePkgMainArr] = useState([]);
  const [show, setShow] = useState(false);

  const calcFunc = useCallback(
    (arr) => {
      var c_id = singleObjData?.patient_information?.country_id;
      if (c_id) {
        if (!viewOnly) {
          const { newArr, footerObj } = cashItemsCalculation(arr, c_id);
          setServicePkgMainArr(newArr);
          setTotalObj(footerObj);
          dispatch(
            handleServiceOrderCalcArr({
              fObj: footerObj,
              sArr: newArr,
            })
          );
        } else {
          const { newArr, footerObj } = cashApproveItemsCalc(arr, c_id);
          dispatch(
            handleServiceOrderCalcArr({
              fObj: footerObj,
              sArr: newArr,
            })
          );
          setServicePkgMainArr(newArr);
          setTotalObj(footerObj);
        }
      }
    },
    [singlePackageServicesList, singleObjData]
  );

  useEffect(() => {
    calcFunc(singlePackageServicesList);
  }, [singlePackageServicesList, singleObjData]);

  const handleStateApi = (stId) => {
    dispatch(GetApprovedServiceOrderView(stId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          dispatch(
            handleBillPackageService({
              check: 'list',
              newList: newObj?.bill_services?.map(({ service_order_id, ...keepAttrs }) => keepAttrs),
            })
          );
          dispatch(
            handleAppointmentData({
              check: 'fill',
              newObj: {
                specialty_id: newObj?.specialty_id,
                sub_specialty_id: newObj?.sub_specialty_id,
                staff_id: newObj?.staff_information || '',
                patient_id: newObj?.patient_information || '',
              },
            })
          );

          var pName = `${newObj?.patient_information?.patient_mrn || ''} ${
            newObj?.patient_information?.first_name || ''
          } ${newObj?.patient_information?.family_name || ''}`;
          setSingleObjData(newObj);
          setValue('customer_id', newObj?.cusotmers?.cash_customer_information?.name);
          setValue('date', newObj?.create_date);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('delivery_date', newObj?.approve_date);
          setValue('warehouses_id', '');
          setValue('patient_id', pName);
          setValue('iqama_id_no', newObj?.patient_information?.iqama_id_no);
          setValue('bill_type', newObj?.bill_type);
          setValue('sp', newObj?.speciality_information?.name);
          setValue('sub_sp', newObj?.sub_speciality_information?.name);
          setValue('staff_id', newObj?.staff_information?.name);
        }
      });
  };

  const handleDraftSingleApi = (dId) => {
    dispatch(GetSingleServiceOrder(dId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          dispatch(
            handleBillPackageService({
              check: 'list',
              newList: newObj?.bill_services?.map(({ service_order_id, ...keepAttrs }) => keepAttrs),
            })
          );
          dispatch(
            handleAppointmentData({
              check: 'fill',
              newObj: {
                specialty_id: newObj?.specialty_id,
                sub_specialty_id: newObj?.sub_specialty_id,
                staff_id: newObj?.staff_information || '',
                patient_id: newObj?.patient_information || '',
              },
            })
          );

          var pName = `${newObj?.patient_information?.patient_mrn || ''} ${
            newObj?.patient_information?.first_name || ''
          } ${newObj?.patient_information?.family_name || ''}`;
          setSingleObjData(newObj);
          setValue('customer_id', newObj?.cash_customer?.name);
          setValue('date', newObj?.create_date);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('delivery_date', newObj?.create_date);
          setValue('warehouses_id', '');
          setValue('patient_id', pName);
          setValue('iqama_id_no', newObj?.patient_information?.iqama_id_no);
          setValue('bill_type', newObj?.bill_type);
          setValue('sp', newObj?.speciality_information?.name);
          setValue('sub_sp', newObj?.sub_speciality_information?.name);
          setValue('staff_id', newObj?.staff_information?.name);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (state?.id) {
      handleStateApi(state?.id);
    } else {
      handleDraftSingleApi(id);
    }
  }, []);

  const fetchData = () => {
    const body = {
      specialty_id: singleObjData?.specialty_id,
      sub_specialty_id: singleObjData?.sub_specialty_id,
      practitioner_id: singleObjData?.staff_id,
    };
    dispatch(ApptAssignedServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setShow(true);
        }
      });
  };

  const handleAddserviceBtn = () => {
    if (singleObjData?.bill_type !== 'Cash') fetchData();
    setShow(true);
  };

  const handleServiceOrder = (type) => {
    var billArr = [];
    servicePkgMainArr?.map((i) => {
      var servicePkgObj = {
        id: i?.id,
        code: i?.code,
        nphies_code: i?.nphies_code,
        other_code: i?.other_code || '',
        service_type: i?.service_type,
        english_description: i?.english_description,
        arabic_description: i?.arabic_description,
        classification: i?.classification_information?.name || i?.classification,
        sub_classification: i?.sub_classification_information?.name || i?.sub_classification,
        price: i?.price,
        gross_amount: i?.gross_amount,
        discount: i?.discount,
        discount_amount: i?.discount_amount,
        before_vat: i?.before_vat,
        vat: i?.vat,
        vat_exemption: i?.vat_exemption,
        net_amount: i?.net_amount,
        service_duration: i?.service_duration,
        tax: i?.tax_information?.precentage || i?.tax,
        no_of_session: i?.no_of_session || '',
        quantity: i?.quantity,
        type: i?.type,
        approval: 'No',
        allow_bulk: singleObjData?.type === 'Class' ? false : i?.inventory_setting_information?.allow_bulk || false,
      };
      if (i?.type === 'Service') {
        servicePkgObj.order_item_id = i?.order_item_id;
        servicePkgObj.service_order_id = i?.service_order_id;
        servicePkgObj.service_type = i?.service_type;
      } else {
        var pkgPrice = 0;
        var pkgNetAmt = 0;
        var pkgGross = 0;
        var pkgBeforeVat = 0;
        var pkgDiscAmt = 0;
        var pkgVatExmpt = 0;
        var pkgVatAmt = 0;
        var pkgServices = [];
        var orderTypeList = i?.services?.map((sI) => {
          var innerServiceObj = {
            id: sI?.id,
            code: sI?.code,
            order_item_id: sI?.order_item_id,
            service_order_id: sI?.service_order_id,
            nphies_code: sI?.nphies_code,
            other_code: sI?.other_code || '',
            service_type: sI?.service_type,
            english_description: sI?.english_description,
            arabic_description: sI?.arabic_description,
            classification: sI?.classification_information?.name || sI?.classification,
            sub_classification: sI?.sub_classification_information?.name || sI?.sub_classification,
            price: sI?.price,
            gross_amount: sI?.gross_amount,
            discount: sI?.discount,
            discount_amount: sI?.discount_amount,
            before_vat: sI?.before_vat,
            vat: sI?.vat,
            vat_exemption: sI?.vat_exemption,
            net_amount: sI?.net_amount,
            service_duration: sI?.service_duration,
            tax: sI?.tax_information?.precentage || sI?.tax,
            no_of_session: sI?.no_of_session || '',
            quantity: sI?.quantity,
            type: sI?.type,
            approval: 'No',
            allow_bulk:
              singleObjData?.type === 'Class' ? false : sI?.inventory_setting_information?.allow_bulk || false,
            service_type: sI?.service_type,
          };

          pkgServices.push(innerServiceObj);

          pkgPrice += sI?.price;
          pkgNetAmt += sI?.net_amount;
          pkgGross += sI?.gross_amount;
          pkgBeforeVat += sI?.before_vat;
          pkgDiscAmt += sI?.discount_amount;
          pkgVatExmpt += sI?.vat_exemption;
          pkgVatAmt += sI?.vat;

          return sI?.service_type;
        });
        const uniqueArray = [...new Set(orderTypeList)];
        servicePkgObj.order_package_id = i?.order_package_id;
        servicePkgObj.service_order_id = i?.service_order_id;
        servicePkgObj.price = pkgPrice;
        servicePkgObj.net_amount = pkgNetAmt;
        servicePkgObj.gross_amount = pkgGross;
        servicePkgObj.before_vat = pkgBeforeVat;
        servicePkgObj.discount_amount = pkgDiscAmt;
        servicePkgObj.vat_exemption = pkgVatExmpt;
        servicePkgObj.vat = pkgVatAmt;
        servicePkgObj.services = pkgServices;
        servicePkgObj.start_date = i?.start_date || '';
        servicePkgObj.end_date = i?.end_date || '';
        servicePkgObj.service_type = uniqueArray?.toString();
      }
      billArr.push(servicePkgObj);
    });
    var mainOrderTypeList = billArr?.map((sI) => sI?.service_type);
    const getUniqueOrderArr = [...new Set(mainOrderTypeList)];

    const body = {
      id: id,
      obj: {
        grand_total: totalObj?.net_amount,
        quantity: totalObj?.quantity,
        service_type: getUniqueOrderArr?.toString(),
        customer_id: singleObjData?.cash_customer?.id,
        bill_type: watch('bill_type'),
        comment: watch('comment') || '',
        activity_log: 'llllloooooogggggg',
        status: type,
        bill_services: billArr,
        delivery_date: getDateFormate(new Date(watch('delivery_date'))),
        cost_center_id: watch('cost_center_id') || '',
        warehouses_id: watch('warehouses_id') || '',
        allow_bulk: logedInBUObj?.setting?.allow_bulk_with_or_without_payment,
        business_unit_id: logedInBUObj?.id,
        appt_class_id: singleObjData?.appt_class_id,
        patient_id: singleObjData?.patient_id,
        type: singleObjData?.type,
      },
    };
    // console.log(body);

    dispatch(UpdateServiceOrder(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          if (type === 'Draft') {
            handleDraftSingleApi(id);
            if (approve_service_order?.add) {
              dispatch(handleServiceOrderStatus(false));
            } else {
              dispatch(handleServiceOrderStatus(true));
            }
            // navigate('/billings/0');
          } else {
            handleStateApi(id);
            dispatch(handleServiceOrderStatus(false));
            navigate(`/view-service-order`, {
              state: {
                isView: true,
                id: id,
                status: 'To Deliver and Bill',
              },
            });
            dispatch(
              handleAppointmentData({
                check: 'reset',
              })
            );
          }
        }
      });
  };

  const handleAdded = (value) => {
    dispatch(handleServiceOrderStatus(value));
  };

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Customer')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="customer_id"
            label={t('Name')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiDatePicker
            name="date"
            label={t('Date')}
            readOnly={viewOnly}
            inputFormat="dd-MM-yyyy"
            handleChange={() => {
              dispatch(handleServiceOrderStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="customer_purchase_order"
            label={t(`Customer's Purchase Order`)}
            disabled={viewOnly}
            changehandler={() => {
              dispatch(handleServiceOrderStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            name="order_type"
            label={t('Order Type')}
            disabled={viewOnly}
            //  value={status} changeHandler={(newValue) => setStatus(newValue)}
            changeHandler={() => {
              dispatch(handleServiceOrderStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          >
            <MenuItem value="">Choose</MenuItem>
            {orderTypeList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiDatePicker
            name="delivery_date"
            label={t('Delivery Date')}
            readOnly={viewOnly}
            inputFormat="dd-MM-yyyy"
            changeHandler={() => {
              dispatch(handleServiceOrderStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Patient')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="patient_id"
            label={t('Name')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="iqama_id_no"
            label={t('Iqama/ID')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="bill_type"
            label={t('Bill Type')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="sp"
            label={t('Speciality')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="sub_sp"
            label={t('Sub Speciality')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="staff_id"
            label={t('Practitioner')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="warehouses_id"
            label={t('Warehouse')}
            disabled={viewOnly}
            changehandler={() => {
              dispatch(handleServiceOrderStatus(true));
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <ServiceOrderAssignedItemTable
            tableData={servicePkgMainArr}
            calcFunc={calcFunc}
            billType={singleObjData?.bill_type}
            viewOnly={viewOnly}
          />
        </Grid>
        <Grid item xs={12}>
          {!viewOnly && service_order_add_item?.add && (
            <MuiSubmitBtn
              text="Add Item"
              variant="text"
              type="button"
              width="7rem"
              height="2.3rem"
              startIcon={<AddIcon />}
              onClick={() => handleAddserviceBtn()}
            />
          )}
        </Grid>

        <Grid item xs={12}>
          <Box sx={calcWrapper}>
            <Box className="calclbl">
              <Box>Gross Amount</Box>
              <Box className="calcvalue">{fNumber(totalObj?.gross_amount)}</Box>
            </Box>
            <Box className="calclbl">
              <Box>Discount Amount</Box>
              <Box className="calcvalue">{fNumber(totalObj?.discount_amount)}</Box>
            </Box>
            <Box className="calclbl">
              <Box>Total Before VAT</Box>
              <Box className="calcvalue">{fNumber(totalObj?.before_vat)}</Box>
            </Box>
            <Box className="calclbl">
              <Box>Total VAT</Box>
              <Box className="calcvalue">{fNumber(totalObj?.vat)}</Box>
            </Box>
            <Box className="calclbl">
              <Box>Citizen VAT Exemption</Box>
              <Box className="calcvalue">{fNumber(totalObj?.citizen_vat_exemption)}</Box>
            </Box>
            <Box className="calclbl">
              <Box>Net Amount</Box>
              <Box className="calcvalue">{fNumber(totalObj?.net_amount)}</Box>
            </Box>
          </Box>
        </Grid>
        {!viewOnly && (
          <Grid item xs={12} align="right">
            {!serviceOrderStatus && approve_service_order?.add && id ? (
              <MuiSubmitBtn
                variant="contained"
                width="9rem"
                text="Save as approve"
                onClick={() => handleServiceOrder('Approved')}
              />
            ) : (
              (serviceOrderStatus || draft_service_order?.add) && (
                <MuiSubmitBtn
                  variant="contained"
                  width="9rem"
                  text="save as draft"
                  onClick={() => handleServiceOrder('Draft')}
                />
              )
            )}
            {/* <MuiSubmitBtn type="submit" variant="contained" width="9rem" text="save as draft" /> */}
          </Grid>
        )}
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Accounting Dimentions</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <MuiTextField name="cost_center" disabled={viewOnly} label={t('Cost Center')} rows={3} />
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Comments & Logs</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <MuiTextField
                name="comment"
                label={t('Comment')}
                rows={3}
                disabled={viewOnly}
                multiline={true}
                changehandler={() => {
                  dispatch(handleServiceOrderStatus(true));
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <ServiceOrderActivityLogs />
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
      {show && (
        <BillingServicesPackagesModal
          open={show}
          close={() => setShow(false)}
          pType={singleObjData?.bill_type}
          isAdded={handleAdded}
        />
      )}
    </>
  );
};
export default ServiceOrderDetails;

const orderTypeList = ['Sales'];
