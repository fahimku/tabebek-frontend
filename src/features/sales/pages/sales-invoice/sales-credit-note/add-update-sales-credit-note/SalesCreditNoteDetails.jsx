import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiTextField from 'src/components/form/MuiTextField';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok';
import { currentTime, getDateFormate, getToday } from 'src/constants/helper';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';
import { LoadingButton } from '@mui/lab';
import { GetBuUsers } from '../../config/SalesInvoiceApi';
import SalesCNSideModal from './sales-credit-note-side-modal';
import {
  handleListWithTax,
  handleSaleCNStatus,
  handleSalesCNTableData,
  setSaleCNLoading,
} from '../config/SalesCNSlice';
import SalesCNSelectedItemsTable from './sales-credit-note-selected-items-table';
import SalesCNFooter from './SalesCNFooter';
import {
  ApproveTaxCreditNote,
  DraftTaxCreditNote,
  GetBUTax,
  UpdateTaxCreditNote,
  ViewApprovedTaxCreditNote,
  ViewTaxCreditNote,
} from '../config/SalesCNApi';
import CNActivityLogs from 'src/features/billing-new/credit-notes/credit-note-detail/CNActivityLogs';

const SalesCreditNoteDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const location = useLocation();
  const { state } = location;
  const viewOnly = location.pathname.includes('view');
  const {
    control,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      business_unit_id: '',
      customer_id: '',
      show_time_date: false,
      invoice_time: currentTime(),
      invoice_date: getToday(),
      comment: '',
      supply_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { reportBUList } = useSelector((state) => state.ReportsSlice);
  const { selectedCNList, saleCNStatus, isSaleCNLoading, salesCNFooterObj, salesCNObj } = useSelector(
    (state) => state.SalesCNSlice
  );
  const { buUserList } = useSelector((state) => state.SalesInvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_invoice, approve_invoice } = roleHasPermissionList;
  const buID = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

  const [open, setOpen] = useState(false);

  const GetSingleDrftSaleCN = (id) => {
    reset();
    dispatch(
      handleSalesCNTableData({
        check: 'reset',
      })
    );
    dispatch(ViewTaxCreditNote(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          setValue('invoice_date', new Date(cdate) || getToday());
          setValue('invoice_time', ctime || currentTime());
          // setValue('patient_advance_amount', pInfo?.advance_amount);
          // setValue('due_amount', pInfo?.due_amount);
          setValue('business_unit_id', newObj?.business_unit_information || '');
          dispatch(GetBuUsers(newObj?.business_unit_information?.id));
          dispatch(GetBUTax())
            .unwrap()
            .then((response) => {
              if (response?.data?.success) {
                dispatch(
                  handleListWithTax({
                    taxList: response?.data?.data,
                    itemList: newObj?.items,
                  })
                );
                if (newObj?.actual_type === 'Credit') {
                  var customerObj = newObj?.cusotmers?.find((i) => i?.actual_type === newObj?.actual_type);
                  setValue('customer_id', customerObj);

                  dispatch(
                    handleSalesCNTableData({
                      check: 'calc',
                      billType: 'Credit',
                    })
                  );
                } else if (newObj?.actual_type === 'Insurance') {
                  var customerObj = newObj?.cusotmers?.find((i) => i?.actual_type === newObj?.actual_type);
                  setValue('customer_id', customerObj);

                  dispatch(
                    handleSalesCNTableData({
                      check: 'calc',
                      billType: 'Insurance',
                    })
                  );
                }
              }
            });

          dispatch(setSaleCNLoading(false));

          if (approve_invoice?.add) {
            dispatch(handleSaleCNStatus(false));
          } else {
            dispatch(handleSaleCNStatus(true));
          }
        } else {
          dispatch(setSaleCNLoading(false));
        }
      });
  };

  const GetViewApprovedSaleCN = (id) => {
    reset();
    dispatch(
      handleSalesCNTableData({
        check: 'reset',
      })
    );
    dispatch(ViewApprovedTaxCreditNote(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          const buInfo = JSON.parse(newObj?.invoice_information?.business_unit_info || null);
          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          setValue('invoice_date', new Date(cdate) || getToday());
          setValue('invoice_time', ctime || currentTime());
          // setValue('patient_advance_amount', pInfo?.advance_amount);
          // setValue('due_amount', pInfo?.due_amount);
          setValue('business_unit_id', buInfo || null);

          if (newObj?.actual_type === 'Credit') {
            var customerObj = newObj?.cusotmers?.find((i) => i?.actual_type === newObj?.actual_type);
            setValue('customer_id', customerObj);

            dispatch(
              handleSalesCNTableData({
                check: 'calc',
                billType: 'Credit',
              })
            );
          } else if (newObj?.actual_type === 'Insurance') {
            var customerObj = newObj?.cusotmers?.find((i) => i?.actual_type === newObj?.actual_type);
            setValue('customer_id', customerObj);

            dispatch(
              handleSalesCNTableData({
                check: 'calc',
                billType: 'Insurance',
              })
            );
          }

          dispatch(setSaleCNLoading(false));
        } else {
          dispatch(setSaleCNLoading(false));
        }
      });
  };

  useEffect(() => {
    if (id) {
      if (viewOnly) {
        GetViewApprovedSaleCN(id);
      } else {
        GetSingleDrftSaleCN(id);
      }
    } else {
      dispatch(
        handleSalesCNTableData({
          check: 'reset',
        })
      );
      if (userData?.id) {
        dispatch(GetReportBUApi(userData?.id))
          .unwrap()
          .then(({ data: { data } }) => {
            var buId = data?.length > 0 ? data[0]?.id : '';
            setValue('business_unit_id', buId && data[0]);
            dispatch(GetBuUsers(buId));
            dispatch(GetBUTax());
          });
      }
    }
  }, []);

  // const handleUseropen = () => {
  //   dispatch(GetBranchUsersMtReq(watch('business_unit_id')?.id || ''))
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data.success) {
  //         setUsersList(data?.data || []);
  //       }
  //     });
  // };

  const handleChangeUser = (newValue) => {
    setValue('customer_id', newValue);
    dispatch(handleSaleCNStatus(true));
    dispatch(
      handleSalesCNTableData({
        check: 'reset',
      })
    );
    // dispatch(
    //   GetStaffWarehouse({
    //     customer_id: newValue ? newValue?.id : '',
    //     business_unit_id: watch('business_unit_id') ? watch('business_unit_id')?.id : '',
    //   })
    // )
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data.success) {
    //       const Twh = warehouseList.find((v) => Number(v?.id) === Number(data?.data?.room_id));
    //       setValue('set_target_warehouse', Twh || '');
    //     }
    //   });
    // if (id) {
    //   dispatch(
    //     handleMtReqActivityLogs({
    //       check: 'addUpdate',
    //       id: `User`,
    //       newLog: newValue?.name || 'N/A',
    //       updatedBy: userData?.name,
    //       prevValue: singleMtReq?.user_information?.name || ' N/A',
    //     })
    //   );
    // }
  };

  const handleInvBUChange = (newValue) => {
    dispatch(handleSaleCNStatus(true));
    setValue('customer_id', null);
    setValue('business_unit_id', newValue);
    dispatch(
      handleSalesCNTableData({
        check: 'reset',
      })
    );
  };

  const handleAddItems = () => {
    if (!watch('business_unit_id')?.id) toast.warn('Please select Business Unit first.');
    else if (!watch('customer_id')?.customer_id) toast.warn('Please select customer first.');
    else setOpen(true);
    // dispatch(handleSalesCNTableData({ check: 'add', newobj: {} }));
  };

  const handleSelectedCNItems = () => {
    var cnServiceArr = [];
    selectedCNList?.map((i) => {
      if (i?.service_type === 'Service') {
        cnServiceArr.push({
          id: i?.id,
          order_item_id: i?.order_item_id || '',
          service_id: i?.service_id,
          approval_id: i?.approval_id || '',
          code: i?.nphies_code ? i?.nphies_code : i?.other_code,
          other_code: i?.other_code || '',
          english_description: i?.english_description,
          arabic_description: i?.arabic_description,
          service_type: i?.service_type,
          classification: i?.classification_information?.name || i?.classification,
          price: i?.price,
          quantity: i?.quantity,
          gross_amount: i?.gross_amount,
          discount: i?.discount || 0,
          discount_amount: i?.discount_amount || 0,
          discount_type: i?.discount_type,
          before_vat: i?.before_vat,
          patient_share: i?.before_vat,
          patient_vat_amount: i?.patient_vat_amount || 0,
          vat_exemption: i?.vat_exemption || 0,
          net_patient_share: i?.net_patient_share || 0,
          credit_insurance_share: i?.credit_insurance_share || 0,
          ins_credit_vat_amount: i?.ins_credit_vat_amount || 0,
          ins_credit_vat_exempt: i?.ins_credit_vat_exempt || 0,
          net_ins_credit_share: i?.net_ins_credit_share || 0,
          vat: i?.vat?.precentage,
          vat_amount: i?.vat_amount || 0,
          net_amount: i?.net_amount || 0,
          no_of_session: i?.no_of_session,
          service_duration: i?.service_duration,
          staff_id: i?.staff_id || '',
        });
      }
    });
    return { cnServiceArr };
  };

  const handleAddupdateSaleCN = (type) => {
    const { cnServiceArr } = handleSelectedCNItems();

    var insCreditObj = watch('customer_id');

    const body = {
      id,
      obj: {
        invoice_id: '',
        cash_invoice_id: '',
        credit_invoice_id: '',
        insurance_invoice_id: '',
        patient_type: '',
        invoice_date: getDateFormate(watch('invoice_date') || getToday()),
        invoice_time: watch('invoice_time'),
        business_unit_id: watch('business_unit_id')?.id || '',
        create_status: 'Direct Create', // Invoice Create, Direct Create
        items: cnServiceArr,
        ins_credit_customer_id: insCreditObj?.customer_id || '',
        invoice_information: {
          gross_amount: salesCNFooterObj?.gross_amount || 0,
          discount_amount: salesCNFooterObj?.discount_amount || 0,
          net_before_vat: salesCNFooterObj?.before_vat || 0,
          tax: salesCNFooterObj?.vat_amount || 0,
          net_amount: 0,
          citizen_vat_exemption: salesCNFooterObj?.citizen_vat_exemption || 0,
          credit_applied: 0,
          credit_by_id: null,
          paid_status: 'Unpaid',
          credit_id: '',
          insurance_id: '',
          policy_id: '',
          class_id: '',
          co_insurance: 0,
          vat_on_co_insurance: 0,
          coInsurance: 0, //patient share (%) applicable
          coInsuranceMax: 0, //patient share (amount) applicable
          insurance_credit_receivable: salesCNFooterObj?.insurance_credit_receivable || 0,
          vat_on_insurance_credit_receivable: salesCNFooterObj?.vat_on_insurance_credit_receivable || 0,
          citizen_vat_exemption_insurance_credit_receivable:
            salesCNFooterObj?.citizen_vat_exemption_insurance_credit_receivable || 0,
          net_insurance_credit_receivable: salesCNFooterObj?.net_insurance_credit_receivable || 0,
          refund_insurance_credit_receivable: salesCNFooterObj?.net_insurance_credit_receivable || 0,
          pending_insurance_credit_receivable: salesCNFooterObj?.net_insurance_credit_receivable || 0,
        },
        comment: watch('comment') || '',
        activity_log: '',
        section: 'Credit Note' || '',
        invoice_type: '',
      },
    };

    // console.log({ body, salesCNFooterObj });

    // return;

    dispatch(setSaleCNLoading(true));
    if (id) {
      var cuType = watch('customer_id')?.actual_type === 'Insurance' ? 'Insurance' : 'Credit';
      var insId = insCreditObj?.id || salesCNObj?.insurance_company_id;
      var creditId = insCreditObj?.id || salesCNObj?.credit_company_id;
      body.obj.status = type || '';
      body.obj.invoice_type = cuType;
      body.obj.patient_type = cuType;
      body.obj.invoice_information.credit_id = cuType === 'Credit' ? creditId : '';
      body.obj.invoice_information.insurance_id = cuType === 'Insurance' ? insId : '';
      if (type === 'Draft') {
        // console.log({ body, salesCNFooterObj });
        // return;
        dispatch(UpdateTaxCreditNote(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              GetSingleDrftSaleCN(id);
            } else {
              dispatch(setSaleCNLoading(false));
            }
          });
      }
      if (type === 'Approved') {
        body.obj.pair_to = '1';

        // approve
        // console.log({ body });
        // return;
        dispatch(ApproveTaxCreditNote(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              navigate('/billing/invoices');
            }
            dispatch(setSaleCNLoading(false));
          });
      }
    } else {
      var cuType = watch('customer_id')?.company_type === 'Insurance' ? 'Insurance' : 'Credit';
      body.obj.invoice_type = cuType;
      body.obj.patient_type = cuType;
      body.obj.invoice_information.credit_id = cuType === 'Credit' ? insCreditObj?.id : '';
      body.obj.invoice_information.insurance_id = cuType === 'Insurance' ? insCreditObj?.id : '';
      // console.log({ body });
      // return;

      dispatch(DraftTaxCreditNote(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            GetSingleDrftSaleCN(data?.data?.id);
            navigate(`/sales/sales-credit-note/update/${data?.data?.id}`);
          } else {
            dispatch(setSaleCNLoading(false));
          }
        });
    }
  };

  return (
    <>
      <Grid container spacing={2} noValidate>
        <Grid item xs={12} lg={6}>
          <Grid container spacing={2}>
            <Grid item xs={6} md={12}>
              <MuiAutoComplete
                name="business_unit_id"
                label={t('branch')}
                disabled={viewOnly}
                disableClearable={true}
                list={reportBUList || []}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                value={watch('business_unit_id') || ''}
                getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
                changehandler={(newValue) => handleInvBUChange(newValue)}
                isRequired={false}
                control={control}
                rules={{
                  required: false,
                }}
                placeholder={t('choose')}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="patient_advance_amount"
                label={t('advance_amt')}
                disabled={true}
                sx={{
                  '& .MuiOutlinedInput-input.Mui-disabled': {
                    color: 'green',
                    WebkitTextFillColor: 'green',
                  },
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="due_amount"
                label={t('Due Amount')}
                disabled={true}
                control={control}
                sx={{
                  '& .MuiOutlinedInput-input.Mui-disabled': {
                    color: 'red',
                    WebkitTextFillColor: 'red',
                  },
                }}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} lg={6}>
          <Grid container spacing={2}>
            <Grid item xs={6} md={6}>
              <MuiAutoComplete
                name="customer_id"
                label={t('Customer')}
                disabled={viewOnly}
                list={buUserList || []}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                value={watch('customer_id') || ''}
                getOptionLabel={(option) => option?.customer_information?.name || ''}
                changehandler={(newValue) => handleChangeUser(newValue)}
                isRequired={false}
                control={control}
                rules={{
                  required: false,
                }}
                placeholder={t('choose')}
              />
            </Grid>
            <Grid
              item
              xs={12}
              lg={6}
              sx={{
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <MuiTextField name="total_due" label={t('Total Due')} type="number" disabled={true} inputValue={`${0}`} />
            </Grid>
            <Grid item xs={12} marginBottom="6px">
              <MuiCheckBox
                name="show_time_date"
                // disabled={viewOnly}
                label={t('edit_date_and_time')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} lg={6}>
              <CustomDatePickerFrmHok
                name={'invoice_date'}
                control={control}
                label="Date"
                disabled={!watch('show_time_date')}
                errors={errors}
                selected={watch('invoice_date')}
                onChange={(newValue) => {
                  dispatch(handleSaleCNStatus(true));
                }}
                isRequired={true}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} lg={6}>
              <MuiTextField
                name="invoice_time"
                label={t('time')}
                required={false}
                type="time"
                disabled={!watch('show_time_date')}
                onChange={(newValue) => {
                  dispatch(handleSaleCNStatus(true));
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12}>
          <SalesCNSelectedItemsTable tableData={selectedCNList} watch={watch} />
        </Grid>
        {!viewOnly && (
          <Grid item xs={12}>
            <MuiSubmitBtn
              text="new"
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => handleAddItems()}
            />
          </Grid>
        )}
        <SalesCNFooter />
        {!viewOnly && (
          <Grid item xs={12} align="right">
            {!saleCNStatus && approve_invoice?.add ? (
              <LoadingButton
                loading={isSaleCNLoading}
                type="button"
                disabled={selectedCNList?.length === 0}
                width="9rem"
                variant="contained"
                onClick={() => handleAddupdateSaleCN('Approved')}
              >
                {t('save_as_approve')}
              </LoadingButton>
            ) : (
              (saleCNStatus || draft_invoice?.add) && (
                <LoadingButton
                  loading={isSaleCNLoading}
                  type="button"
                  disabled={selectedCNList?.length === 0}
                  width="9rem"
                  variant="contained"
                  onClick={() => handleAddupdateSaleCN('Draft')}
                >
                  {t('save_as_draft')}
                </LoadingButton>
              )
            )}
          </Grid>
        )}
        <Grid item xs={12}>
          <CNActivityLogs control={control} viewOnly={viewOnly} />
        </Grid>
      </Grid>
      <SalesCNSideModal open={open} close={() => setOpen(false)} watch={watch} />
    </>
  );
};

export default SalesCreditNoteDetails;
