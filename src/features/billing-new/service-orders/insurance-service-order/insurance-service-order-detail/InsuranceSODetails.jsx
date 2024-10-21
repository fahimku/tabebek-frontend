import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import SOPatientDetail from '../../components/SOPatientDetail';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleServiceOrderStatus, handleSOPatient } from '../../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { GetInsServiceOrder, InsSoView } from '../config/ServiceOrderInsuranceApi';
import {
  handleInsSOItemsWithDocs,
  handleInsuranceProvisionalDiagnosis,
  setInsSOLoading,
} from '../config/ServiceOrderInsuranceSlice';
import { GetSOStaff, SOStaffSp } from '../../config/ServiceOrderApi';
import { SinglePatientInsurance } from 'src/features/patients/config/PatientApi';
import { currentTime } from 'src/constants/helper';
import InsuranceSOSingleDetail from '../insurance-so-single-detail';
import InsuranceSOMultiDetail from '../insurance-so-multi-detail';
import ServiceOrderActivityLogs from '../../components/ServiceOrderActivityLogs';
import { toast } from 'react-toastify';
import InsuranceSOCustomerDetail from './InsuranceSOCustomerDetail';
import InsuranceSOCheifComplaint from './InsuranceSOCheifComplaint';
import InsuranceProvisionalDiagnosis from './InsuranceProvisionalDiagnosis';
import { provider_types } from 'src/services/shared/SharedObjects';

const InsuranceSODetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { insSOObj } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { approve_service_order } = roleHasPermissionList;

  const [aprStatus, setAprlStatus] = useState(false);

  const { control, reset, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      create_date: new Date(),
      delivery_date: new Date(),
      create_time: currentTime(),
      warehouses_id: '',
      comment: '',
      receipt_amount: 0,
      order_type: '',
      cheifComplaint: '',
    },
  });

  const handleIsMultipleData = () => {};

  const handleIsSingleData = (newObj) => {
    dispatch(GetSOStaff())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          var doctorList = [];

          newObj?.practitioners?.map((docItem) => {
            const findDoc = data?.data?.find((i) => i?.id === docItem?.staff_id);
            const dType = provider_types?.find((i) => i?.value === docItem?.type);
            dispatch(
              SOStaffSp({
                date: '',
                practitioner_id: findDoc?.id,
                allow_multiple_appointments: findDoc?.allow_multiple_appointments || '',
              })
            )
              .unwrap()
              .then(({ data }) => {
                if (data?.success && data?.data?.length > 0) {
                  const findSp = data?.data?.find((i) => i?.id === docItem?.specialty_id);
                  const findSubSp = findSp?.sub_specialities?.find((i) => i?.id === docItem?.sub_specialty_id);
                  var billArr = [];
                  newObj?.bill_services?.forEach((i) => {
                    if (i?.type === 'Service') {
                      if (i?.approval) setAprlStatus(true);
                      billArr.push({
                        ...i,
                        approval_status: i?.approval,
                        discount: i?.implement_discount,
                        discount_amount: i?.implement_discount_amount,
                      });
                    } else {
                      var pArr = [];
                      i?.services?.map((pItem) => {
                        pArr.push({
                          ...pItem,
                          discount: pItem?.implement_discount,
                          discount_amount: pItem?.implement_discount_amount,
                        });
                      });
                      if (i?.approval_status) setAprlStatus(true);
                      billArr.push({
                        ...i,
                        diagnosis: i?.services?.length > 0 ? i?.services[0]?.diagnosis : [],
                        services: pArr,
                      });
                    }
                  });
                  var obj = {
                    staff_id: findDoc || '',
                    staff_type: dType || '',
                    specialty_id: findSp,
                    sub_specialty_id: findSubSp,
                    spList: data?.data,
                    srAndPkgList: billArr,
                  };
                  doctorList = [...doctorList, obj];

                  dispatch(
                    handleInsSOItemsWithDocs({
                      check: 'REPLACE_ARR',
                      value: doctorList,
                      fValue: null,
                    })
                  );

                  dispatch(
                    handleInsSOItemsWithDocs({
                      check: 'INS_MULTI_CALC',
                      c_id: newObj?.patient_information?.country_id,
                      coInsMax: newObj?.insurance_customer_information?.coinsurance_maximum,
                      coInsPatientShare: newObj?.insurance_customer_information?.coinsurance_patient_share,
                    })
                  );
                  dispatch(setInsSOLoading(false));

                  if (approve_service_order?.add && !state?.isAmendSO) {
                    dispatch(handleServiceOrderStatus(false));
                  } else {
                    dispatch(handleServiceOrderStatus(true));
                  }
                } else {
                  dispatch(setInsSOLoading(false));
                  toast.error('Something went wrong.');
                }
              });
          });
        } else {
          dispatch(setInsSOLoading(false));
          toast.error('Something went wrong.');
        }
      });
  };

  const handleInsSODraft = (dId) => {
    dispatch(GetInsServiceOrder(dId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;

          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          setValue('create_date', new Date(cdate) || new Date());
          setValue('create_time', ctime || currentTime());
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('warehouses_id', '');
          dispatch(SinglePatientInsurance(newObj?.patient_id));
          dispatch(handleInsuranceProvisionalDiagnosis({ check: 'list', value: newObj?.diagnosis }));
          setValue('cheifComplaint', newObj?.chief_complaints[0]?.chief_complaint || '');

          dispatch(
            handleSOPatient({
              check: 'REPLACE_OBJ',
              value: {
                patient_id:
                  {
                    ...newObj?.patient_information,
                    id: newObj?.patient_id,
                    bill_type: newObj?.bill_type,
                  } || '',
                is_group: newObj?.so_section === 'Group',
                is_multiple: newObj?.so_section === 'Multiple',
              },
            })
          );

          if (newObj?.so_section === 'Multiple') {
            handleIsMultipleData(newObj);
          } else {
            handleIsSingleData(newObj);
          }
        } else {
          dispatch(setInsSOLoading(false));
          toast.error('Something went wrong.');
        }
      });
  };

  const handleInsSOView = (stId) => {
    dispatch(InsSoView(stId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          // dispatch(handlePrintObjectServiceOrderView(newObj));
          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          setValue('create_date', new Date(cdate) || new Date());
          setValue('create_time', ctime || currentTime());
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('warehouses_id', '');
          dispatch(SinglePatientInsurance(newObj?.patient_id));
          dispatch(handleInsuranceProvisionalDiagnosis({ check: 'list', value: newObj?.diagnosis }));
          setValue('cheifComplaint', newObj?.chief_complaints[0]?.chief_complaint || '');
          dispatch(
            handleSOPatient({
              check: 'REPLACE_OBJ',
              value: {
                patient_id:
                  {
                    ...newObj?.patient_information,
                    id: newObj?.patient_id,
                    bill_type: newObj?.bill_type,
                  } || '',
                is_group: newObj?.so_section === 'Group',
                is_multiple: newObj?.so_section === 'Multiple',
              },
            })
          );
          if (newObj?.so_section === 'Multiple') {
          } else {
            var doctorList = [];
            newObj?.practitioners?.map((docItem) => {
              var obj = {
                staff_id: docItem?.staff_information || '',
                staff_type: docItem?.type || '',
                specialty_id: {
                  ...docItem?.speciality_information,
                  speciality_name: docItem?.speciality_information?.name,
                },
                sub_specialty_id: docItem?.sub_speciality_information,
                spList: [],
                srAndPkgList: newObj?.bill_services,
              };
              doctorList.push(obj);
            });

            var fValue = {
              gross_amount: newObj?.gross_amt,
              discount_amount: newObj?.discount_amt,
              net_before_vat: newObj?.before_vat_amt,
              tax: newObj?.vat_amt,
              // ..................
              citizen_vat_exemption: newObj?.vat_exempt_amt,
              net_amount: newObj?.grand_total,
              quantity: newObj?.quantity,
              receipt_amount: newObj?.cash_so_information?.receipt_amount,
              co_insurance_with_vat: newObj?.cash_so_information?.co_insurance_with_vat,
              co_insurance: newObj?.cash_so_information?.co_insurance,
              vat_on_co_insurance: newObj?.cash_so_information?.vat_on_co_insurance,
              //...................
              care_points: 0,
              availabe_credit: 0,
              use_credit: 0,
              insurance_receivable: newObj?.insurance_so_information?.insurance_receivable,
              vat_on_insurance_receivable: newObj?.insurance_so_information?.vat_on_insurance_receivable,
              net_insurance_receivable: newObj?.insurance_so_information?.net_insurance_receivable,
            };
            dispatch(
              handleInsSOItemsWithDocs({
                check: 'REPLACE_ARR',
                value: doctorList,
                fValue,
              })
            );
          }
        }
        dispatch(setInsSOLoading(false));
      });
  };

  useEffect(() => {
    reset();
    setValue('comment', '');
    if (state?.fromStatus) {
      handleInsSOView(id);
    }
    if (state?.isAmendSO) {
      handleInsSODraft(id || insSOObj?.id);
    }
    if (fetchRef.current) return;
    fetchRef.current = true;
    if ((id || insSOObj?.id) && state?.status === 'Draft') {
      handleInsSODraft(id || insSOObj?.id);
    } else if (id) {
      handleInsSOView(id);
    }
    setValue('order_type', 'Sales');
  }, [state, id, insSOObj?.id]);

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <SOPatientDetail setValue={setValue} viewOnly={viewOnly} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <InsuranceSOCustomerDetail
            control={control}
            watch={watch}
            setValue={setValue}
            amendTo={insSOObj?.ahmed_to_information}
            amendFrom={insSOObj?.ahmed_from_information}
          />
        </Grid>
        <Grid item xs={12} lg={6}>
          <InsuranceProvisionalDiagnosis control={control} watch={watch} setValue={setValue} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <InsuranceSOCheifComplaint control={control} watch={watch} setValue={setValue} />
        </Grid>
        {soPatient?.is_multiple ? (
          <InsuranceSOMultiDetail
            control={control}
            watch={watch}
            handleInsSODraft={handleInsSODraft}
            handleInsSOView={handleInsSOView}
          />
        ) : soPatient?.is_group ? (
          <InsuranceSOSingleDetail
            watch={watch}
            handleInsSODraft={handleInsSODraft}
            handleInsSOView={handleInsSOView}
          />
        ) : (
          <InsuranceSOMultiDetail
            watch={watch}
            handleInsSODraft={handleInsSODraft}
            handleInsSOView={handleInsSOView}
            aprStatus={aprStatus}
          />
        )}
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Comments & Logs</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              {!viewOnly && (
                <MuiTextField
                  name="comment"
                  label={t('Comment')}
                  rows={3}
                  multiline={true}
                  changehandler={() => {
                    dispatch(handleServiceOrderStatus(true));
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              )}
              <ServiceOrderActivityLogs logsData={insSOObj?.service_order_log} />
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
    </>
  );
};

export default InsuranceSODetails;
