import React, { useEffect, useState } from 'react';
import { AccordionDetails, AccordionSummary, FormControlLabel, Grid, MenuItem, Radio } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { AccordionStyle, HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import MuiRadioBtn from '../../../../../components/form/MuiRadioBtn';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import { AddPayersCompany, InsTpaList, TpaInsurances, UpdateInsuranceCompany } from '../config/InsuranceApi';
import { GetSingleCustomer, handleViewSingleInsurance } from '../config/InsuranceSlice';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import GoBack from '../../../../../components/ui/GoBack';
import MuiCheckBox from '../../../../../components/form/MuiCheckBox';
import MuiSelect from '../../../../../components/form/MuiSelect';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PayerLogsComponent from './PayerLogsComponent';

const CompanyDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const [customersInsurance, setCustomersInsurance] = useState([]);
  const [tpaInsurances, setTpaInsurances] = useState([]);

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      customer_id: id || '',
      tpa_id: '',
      company_type: '',
      provider_id: '',
      payer_id: '',
      free_folowup_days: '',
      pharmacy_discount: '',
      status: 'Approved',
      created_by_id: userData?.id,
      approved_by_id: userData?.id,
      business_unit_id: '', //
      comment: '', // as we do yesterday
      activity_log: '', //for theime blank
    },
  });
  const { viewSingleInsuranceCompany, searchCustomerList, tpaList, buPaymentTermsList } = useSelector(
    (state) => state.InsuranceSlice
  );
  // console.log(tpaList);

  const [companyOption, setCompanyOption] = useState(watch('Insurance'));
  const [customer, setCustomer] = useState('');

  //   useEffect(() => {
  //     dispatch(GetSearchCustomer());
  //     dispatch(GetTpa());
  //     dispatch(GetBUPaymentTerms());
  //     if (id || viewSingleInsuranceCompany?.id) {
  //       dispatch(ViewInsuranceCompany(id || viewSingleInsuranceCompany?.id))
  //         .unwrap()
  //         .then(({ data: { data } }) => {
  //           // console.log(data);
  //           setCustomer(data?.customer_id?.name);
  //           setCompanyOption(data?.company_type);
  //           dispatch(GetSingleCustomer(data?.customer_id));
  //           setValue('code', data?.customer_code);
  //           setValue('customer_id', data?.customer_id);
  //           setValue('company_type', data?.company_type);
  //           setValue('provider_id', data?.provider_id);
  //           setValue('payer_id', data?.payer_id);
  //           setValue('credit_limit', data?.credit_limit);
  //           setValue('pharmacy_discount', data?.pharmacy_discount);
  //           setValue('free_folowup_days', data?.free_folowup_days);
  //           setValue('contract_terms', data?.contract_terms);
  //           setValue('tpa_id', data?.tpa_id);
  //           setValue('payment_term_id', data?.payment_term_id);
  //           setValue('paid_by_cash', data?.paid_by_cash);
  //           setValue('patient_share', data?.patient_share);
  //           setValue('maximum_payable', data?.maximum_payable);
  //           setValue('expiry_limit', data?.expiry_limit);
  //           setValue('ins_provider_id', data?.ins_provider_id);
  //         });
  //     } else {
  //       // console.log("ppppppppppppppp");
  //       dispatch(RandomGeneratedCode('insurance'))
  //         .unwrap()
  //         .then(({ data: { data } }) => {
  //           // console.log(data?.customer_code);
  //           setValue('code', data?.customer_code);
  //         });
  //     }
  //   }, []);

  useEffect(() => {
    dispatch(InsTpaList())
      .unwrap()
      .then(({ data }) => {
        if (data?.data) {
          setCustomersInsurance(data?.data);
        }
      });
  }, []);

  const handleSubmitCompanyDetails = (data) => {
    const body = {
      customer_id: data?.customer_id?.id || '',
      tpa_id: data?.customer_id?.customer_type === 'TPA' ? data?.tpa_id?.ins_customer_id : '',
      // company_type:
      //   data?.customer_id?.customer_type === 'TPA' ? data?.tpa_id?.customer_type : data?.customer_id?.customer_type,
      company_type: data?.customer_id?.customer_type || '',
      provider_id: data?.provider_id || '',
      payer_id: data?.payer_id || '',
      free_folowup_days: data?.free_folowup_days || '',
      pharmacy_discount: data?.pharmacy_discount || '',
      status: 'Approved', // static approved
      message: id ? 'Insurance Created' : 'Insurance Updated',
      comment: data?.comment || '', // as we do yesterday
      activity_log: '',
      created_by_id: data?.created_by_id,
      approved_by_id: data?.approved_by_id,
      business_unit_id: data?.business_unit_id?.id || '', //
      comment: '', // as we do yesterday
      activity_log: '', //for theime blank//for theime blank
    };

    if (id || viewSingleInsuranceCompany?.id) {
      dispatch(UpdateInsuranceCompany(body)).then(() => {});
    } else {
      dispatch(AddPayersCompany(body))
        .unwrap()
        .then(({ success }) => {
          if (success) {
            navigate('/payers');
          }
        });
    }
  };

  return (
    <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleSubmitCompanyDetails)}>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="provider_id"
          label={t('Provider Id')}
          control={control}
          isRequired={true}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="payer_id"
          label={t('Payer Id')}
          control={control}
          isRequired={true}
          rules={{
            required: true,
          }}
          s
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="free_folowup_days"
          label={t('Free Folowup Days')}
          control={control}
          changehandler={(v) => {
            const re = /^[0-9\b]+$/;
            let value = v;
            if (!re.test(value)) {
              value = '';
            }
            setValue('free_folowup_days', value);
          }}
          isRequired={true}
          rules={{
            required: true,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4}>
        <MuiTextField
          name="pharmacy_discount"
          label={t('Pharmacy Discount')}
          control={control}
          isRequired={true}
          rules={{
            required: true,
          }}
          changehandler={(v) => {
            const re = /^[0-9\b]+$/;
            let value = v;
            if (!re.test(value)) {
              value = '';
            }
            setValue('pharmacy_discount', value);
          }}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          name="business_unit_id"
          label={t('Business Unit')}
          list={logedinBusinessunitList}
          getOptionLabel={(option) => option.name || ''}
          control={control}
          isRequired={true}
          rules={{
            required: true,
          }}
        />
      </Grid>

      <Grid item xs={12} md={4}>
        <MuiAutoComplete
          name="customer_id"
          label={t('Customer')}
          list={customersInsurance || []}
          getOptionLabel={(option) =>
            `${option?.customer_code ? option?.customer_code + ' - ' : ''}${option?.name || ''}` || ''
          }
          control={control}
          changehandler={(value) => {
            if (value?.customer_type === 'TPA')
              dispatch(TpaInsurances(value?.id))
                .unwrap()
                .then(({ data }) => {
                  if (data?.data) {
                    setTpaInsurances(data?.data);
                  }
                });
          }}
          isRequired={true}
          rules={{
            required: true,
          }}
        />
      </Grid>

      {watch('customer_id')?.customer_type === 'TPA' && (
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="tpa_id"
            label={t('TPA')}
            list={tpaInsurances || ''}
            getOptionLabel={(option) =>
              `${option?.insurance_information?.customer_code ? option?.insurance_information?.customer_code + ' - ' : ''}${option?.insurance_information?.name || ''}` ||
              ''
            }
            control={control}
            isRequired={watch('customer_id')?.customer_type === 'TPA'}
            rules={{
              required: watch('customer_id')?.customer_type === 'TPA',
            }}
          />
        </Grid>
      )}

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
              multiline={true}
              control={control}
              rules={{
                required: false,
              }}
            />
            <PayerLogsComponent logsArr={[]} />
          </AccordionDetails>
        </AccordionStyle>
      </Grid>

      <Grid item xs={12} align="right">
        <MuiSubmitBtn variant="contained" text={t('Save')} />
      </Grid>
    </Grid>
  );
};

export default CompanyDetails;
