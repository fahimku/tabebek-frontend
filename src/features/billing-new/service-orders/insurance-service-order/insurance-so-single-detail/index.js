import { Grid } from '@mui/material';
import React, { useRef, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleServiceOrderStatus, handleSOReset } from '../../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import InsuranceSOSideModal from '../insurance-service-order-side-modal';
import { toast } from 'react-toastify';
import moment from 'moment';
import { CreateInsSO, UpdateInsSO } from '../config/ServiceOrderInsuranceApi';
import { handleInsSOReset, handleInsSOSelectedItems, setInsSOLoading } from '../config/ServiceOrderInsuranceSlice';
import InsuranceSOCustomerDetail from '../insurance-service-order-detail/InsuranceSOCustomerDetail';
import InsuranceSOAssignedItemsTable from './InsuranceSOAssignedItemsTable';
import InsuranceSOFooterCalc from '../insurance-service-order-detail/InsuranceSOFooterCalc';
import InsuranceSOPractitioners from '../insurance-service-order-detail/InsuranceSOPractitioners';
import { LoadingButton } from '@mui/lab';

const InsuranceSOSingleDetail = ({ control, watch, handleInsSODraft, handleInsSOView }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { insStaffList, insSelectedItems, insSOFooterObj, insSOObj, soInsLoading, insSOLogsArr } = useSelector(
    (state) => state.ServiceOrderInsuranceSlice
  );
  const { soPatient, serviceOrderStatus } = useSelector((state) => state.ServiceOrderSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];
  var isDoc = insStaffList?.find((i) => i?.staff_id?.id);
  var isSaveDisable = !isDoc || !soPatient?.patient_id?.id || insSelectedItems?.length === 0;
  console.log({ insSelectedItems });

  const [show, setShow] = useState(false);

  const handleAddserviceBtn = () => {
    if (!soPatient?.patient_id?.id) return toast.warn('Please select patient first.');
    else if (!isDoc) return toast.warn('Please select doctor first.');
    else setShow(true);
  };

  const handleSelectedItems = () => {
    var staffIDs = insStaffList?.length > 0 && insStaffList?.map((i) => i?.staff_id?.id)?.toString();
    var billArr = [];
    var Apptdate = new Date(insSOObj?.appointment_information?.appointment_date) > new Date('2012-01-01');
    insSelectedItems?.map((i) => {
      var servicePkgObj = {
        id: insSOObj?.status === 'Amend' ? i?.service_package_id : i?.id,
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
        tax: i?.tax_information?.precentage || i?.tax || '',
        no_of_session: i?.no_of_session || '',
        quantity: i?.quantity,
        type: i?.type,
        approval: i?.approval_status || '',
        allow_bulk: i?.inventory_setting_information?.allow_bulk || false,
        ins_credit_vat_exempt: i?.vat_exemption,
        staff_id: staffIDs || '',
      };
      if (i?.type === 'Service' || i?.type === 'Consultation') {
        var bulkStatus = false;
        if (id && Apptdate) {
          if (i?.quantity === i?.appt_qty || i?.quantity <= 1) {
            bulkStatus = false;
          } else {
            bulkStatus = i?.inventory_setting_information?.allow_bulk || false;
          }
        } else {
          bulkStatus = i?.inventory_setting_information?.allow_bulk || false;
        }
        servicePkgObj.order_item_id = i?.order_item_id;
        servicePkgObj.service_order_id = i?.service_order_id;
        servicePkgObj.service_type = i?.service_type;
        servicePkgObj.allow_bulk = bulkStatus;
        servicePkgObj.appt_qty = i?.appt_qty || 0;
      }
      if (i?.type === 'Package') {
      }
      billArr.push(servicePkgObj);
    });
    var mainOrderTypeList = billArr?.map((sI) => sI?.service_type);
    const getUniqueOrderArr = [...new Set(mainOrderTypeList)];

    return { billArr, getUniqueOrderArr };
  };

  const handleInsSO = (type) => {
    var isBulkService = null;
    if (insSelectedItems?.length <= 0) return toast.warn('Please select atleast one Item.');
    // if (type === 'Approved' && insSOObj?.appt_class_id && !isCheckedApptQty) {
    //   isBulkService = insSelectedItems?.find(
    //     (i) => i?.inventory_setting_information?.allow_bulk || i?.services?.length > 0
    //   );
    // }

    if (isBulkService?.id) {
      // setBulkServiceModal(true);
      // setCheckedApptQty(true);
    } else {
      dispatch(setInsSOLoading(true));
      var staffArr = [];
      var { billArr, getUniqueOrderArr } = handleSelectedItems();

      insStaffList?.map((i) => {
        staffArr.push({
          staff_id: i?.staff_id?.id,
          specialty_id: i?.specialty_id?.id,
          sub_specialty_id: i?.sub_specialty_id?.id,
          type: i?.staff_type?.value || '',
        });
      });
      const body = {
        performa_invoice_id: insSOObj?.insurance_so_information?.id || '',
        patient_id: soPatient?.patient_id?.id || '',
        patient_type: 'Insurance',
        practitioners: staffArr,
        bill_type: 'Insurance',
        business_unit_id: logedInBUObj?.id || '',
        comment: watch('comment') || '',
        delivery_date: moment(watch('delivery_date')).format('DD-MM-YYYY'),
        create_date: moment(watch('create_date')).format('DD-MM-YYYY'),
        create_time: watch('create_time'),
        allow_bulk: logedInBUObj?.setting?.allow_bulk,
        gross_amt: insSOFooterObj?.gross_amount,
        discount_amt: insSOFooterObj?.discount_amount,
        before_vat_amt: insSOFooterObj?.net_before_vat,
        vat_amt: insSOFooterObj?.tax,
        vat_exempt_amt: insSOFooterObj?.citizen_vat_exemption,
        grand_total: insSOFooterObj?.net_amount,
        quantity: insSOFooterObj?.quantity,
        service_type: getUniqueOrderArr?.toString() || '',
        so_type: 'Cash Insurance',
        paid_status: 'Unpaid',
        pending_total: 0,
        paid_total: 0,
        so_section: staffArr?.length > 1 ? 'Group' : 'Single',
        so_information: {
          net_before_vat: insSOFooterObj?.net_before_vat,
          tax: insSOFooterObj?.tax,
          citizen_vat_exemption: insSOFooterObj?.citizen_vat_exemption,
          net_amount: insSOFooterObj?.net_amount,
          credit_applied: 0,
          receipt_amount: 0,
          pending_amount: 0,
          // ins obj
          insurance_credit_receivable: insSOFooterObj?.insurance_receivable,
          vat_on_insurance_credit_receivable: insSOFooterObj?.vat_on_insurance_receivable,
          net_insurance_credit_receivable: insSOFooterObj?.net_insurance_receivable,
          coInsurance: selectedPatientInsurance?.coinsurance_patient_share,
          coInsuranceMax: selectedPatientInsurance?.coinsurance_maximum,
          insurance_id: selectedPatientInsurance?.insurance_id,
          policy_id: selectedPatientInsurance?.policy_id,
          class_id: selectedPatientInsurance?.class_id,
          credit_by_id: '',
          credit_company_id: '',
          credit_id: '',
        },
        advance_use: 0,
        bill_services: billArr,
        status: type,
      };
      if (id) {
        const updateBody = {
          id: id || insSOObj?.id,
          obj: {
            ...body,
            status: type,
            cost_center_id: watch('cost_center_id') || '',
            warehouses_id: watch('warehouses_id') || '',
            appt_class_id: insSOObj?.appt_class_id || '',
            type: insSOObj?.type || '',
            activity_log: insSOLogsArr,
            ins_credit_customer_id: selectedPatientInsurance?.customer_id || '',
            cash_invoice_id: insSOObj?.cash_so_information?.id || '',
            customer_id: insSOObj?.cash_customer?.id || watch('cash_customer')?.id || '',
          },
        };
        dispatch(UpdateInsSO(updateBody))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (type === 'Draft') {
                handleInsSODraft(id);
              } else {
                dispatch(
                  handleInsSOSelectedItems({
                    check: 'empty',
                  })
                );
                dispatch(handleInsSOReset());
                dispatch(handleSOReset());
                handleInsSOView(id);
                navigate(`/billing/view-service-order/${id}`, {
                  state: {
                    isView: true,
                  },
                });
              }
            }
          });
      } else {
        const createBody = {
          ...body,
          is_so: true,
        };
        dispatch(CreateInsSO(createBody))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(handleInsSOReset());
              handleInsSODraft(data?.data);
              navigate(`/billing/update-service-order/${data?.data}`, {
                state: {
                  status: 'Draft',
                },
              });
            }
          });
      }
    }
  };

  const handleAdded = (value) => {
    dispatch(handleServiceOrderStatus(value));
  };

  return (
    <>
      <Grid item xs={12} lg={6}>
        <InsuranceSOCustomerDetail
          control={control}
          watch={watch}
          amendTo={insSOObj?.ahmed_to_information}
          amendFrom={insSOObj?.ahmed_from_information}
        />
      </Grid>
      <Grid item xs={12} lg={6}>
        <InsuranceSOPractitioners />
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
        <InsuranceSOAssignedItemsTable tableData={insSelectedItems} />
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
      <InsuranceSOFooterCalc insSOFooterObj={insSOFooterObj} />
      {!viewOnly && (
        <Grid item xs={12} align="right">
          {!serviceOrderStatus && approve_service_order?.add ? (
            <LoadingButton
              loading={soInsLoading}
              type="button"
              disabled={isSaveDisable}
              width="9rem"
              variant="contained"
              onClick={() => handleInsSO('Approved')}
            >
              Save as Approve
            </LoadingButton>
          ) : (
            (serviceOrderStatus || draft_service_order?.add) && (
              <LoadingButton
                loading={soInsLoading}
                type="button"
                disabled={isSaveDisable}
                width="9rem"
                variant="contained"
                onClick={() => handleInsSO('Draft')}
              >
                Save as Draft
              </LoadingButton>
            )
          )}
        </Grid>
      )}
      {show && <InsuranceSOSideModal open={show} close={() => setShow(false)} doctorList={insStaffList} />}
    </>
  );
};

export default InsuranceSOSingleDetail;
