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
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

import {
  AddCreditCompany,
  AddInsuranceCompany,
  AddPayersCompany,
  CreditCusList,
  GetBUPaymentTerms,
  GetSearchCustomer,
  GetTpa,
  InsTpaList,
  TpaInsurances,
  UpdateCreditCompany,
  UpdateInsuranceCompany,
  ViewCreditCompany,
  ViewInsuranceCompany,
} from '../config/CreditApi';
import { GetSingleCustomer, handleViewSingleInsurance } from '../config/CreditSlice';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import GoBack from '../../../../../components/ui/GoBack';
import MuiCheckBox from '../../../../../components/form/MuiCheckBox';
import MuiSelect from '../../../../../components/form/MuiSelect';
// import PayerLogsComponent from '../new/PayerLogsComponent';

const CompanyDetails = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { userData } = useSelector((state) => state.AuthSlice);
  const [tpaInsurances, setTpaInsurances] = useState([]);
  const [customersInsurance, setCustomersInsurance] = useState([]);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      pharmacy_discount: '',
      tpa_id: '',
      paid_by_cash: false,
      company_type: 'Creditor',
      status: 'Approved',
      created_by_id: userData?.id,
      approved_by_id: userData?.id,
      business_unit_id: logedinBusinessunitList[0]?.id,
      comment: '',
      activity_log: '', //for theime blank
    },
  });
  const { viewSingleCredit, searchCustomerList, tpaList, buPaymentTermsList } = useSelector(
    (state) => state.CreditSlice
  );
  // console.log(tpaList);

  useEffect(() => {
    if (id) {
      dispatch(ViewCreditCompany(id || viewSingleCredit?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          if (data?.tpa_information) {
            dispatch(TpaInsurances(data?.insurance_information?.id))
              .unwrap()
              .then(({ data }) => {
                if (data?.data) {
                  setTpaInsurances(data?.data);
                }
              });
          }

          setValue('customer_id', data?.credit_information);
          // setValue('company_type', data?.company_type);
          setValue('pharmacy_discount', data?.pharmacy_discount);
          setValue('paid_by_cash', data?.paid_by_cash);
        });
    }
  }, [id]);

  const handleSubmitCompanyDetails = (data) => {
    const body = {
      id: id || viewSingleCredit?.id,
      insuranceObj: {
        customer_id: data?.customer_id?.id || '',
        pharmacy_discount: data?.pharmacy_discount || '',
        paid_by_cash: data?.paid_by_cash || false,
        tpa_id: data?.tpa_id,
        company_type: data?.company_type || '',
        status: data?.status, // static approved
        message: id ? 'Credit Updated' : 'Credit Created',
        comment: data?.comment || '', // as we do yesterday

        created_by_id: data?.created_by_id,
        approved_by_id: data?.approved_by_id,
        business_unit_id: data?.business_unit_id || '', //
        activity_log: data?.activity_log || '', //
      },
    };
    if (id || viewSingleCredit?.id) {
      dispatch(UpdateCreditCompany(body)).then(() => {
        dispatch(handleViewSingleInsurance({}));
      });
    } else {
      dispatch(AddCreditCompany(body.insuranceObj))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            dispatch(handleViewSingleInsurance({}));
            navigate(`/credit-edit/${data?.id}`, { replace: true });
          }
        });
    }
  };

  useEffect(() => {
    dispatch(CreditCusList())
      .unwrap()
      .then(({ data }) => {
        if (data?.data) {
          setCustomersInsurance(data?.data);
        }
      });
  }, []);

  return (
    <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleSubmitCompanyDetails)}>
      <Grid item xs={12} md={6}>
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

      <Grid item xs={12} md={6}>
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
      <Grid item xs={12} sm={6}>
        <MuiCheckBox
          name="paid_by_cash"
          label={t('Paid By Cash')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>

      <Grid item xs={12} align="right">
        <MuiSubmitBtn variant="contained" text={t('Save')} />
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
              multiline={true}
              control={control}
              rules={{
                required: false,
              }}
            />
            {/* <PayerLogsComponent logsArr={[]} /> */}
          </AccordionDetails>
        </AccordionStyle>
      </Grid>
    </Grid>
  );
};

export default CompanyDetails;
