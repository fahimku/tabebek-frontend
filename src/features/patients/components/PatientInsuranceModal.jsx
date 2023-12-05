import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import MuiAutoComplete from '../../../components/form/MuiAutoComplete';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import MuiDialog from '../../../components/form/MuiDialog';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../components/form/MuiTextField';
import { getDateFormate, getToday } from '../../../constants/helper';
import { GetCreditorCompanies, GetInsuranceCompanies } from '../../insurance/pages/policies/config/PolicyApi';
import { PatientCreditCompany, PolicyWithInsuranceId, SinglePatientInsurance } from '../config/PatientApi';
import { handlePatientInsuranceObj, handleSelectedClass } from '../config/PatientSlice';
import match from 'autosuggest-highlight/match';
import parse from 'autosuggest-highlight/parse';

const PatientInsuranceModal = ({ open, close, type }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { insuranceCompaniesList, creditorCompaniesList } = useSelector((state) => state.PolicySlice);
  const { selectedPolicyList, selectedClassList, patientCreditCompanyObj, isCash } = useSelector(
    (state) => state.PatientSlice
  );
  // console.log(patientCreditCompanyObj);

  const [selectedCredit, setSelectedCredit] = useState(null);
  const [selectedCreditInput, setSelectedCreditInput] = useState('');

  const [patient_share, setPatient_share] = useState('');
  const [maximum_payable, setMaximum_payable] = useState('');
  const [expiry_date, setExpiry_date] = useState(getToday());

  const [selectedInsurance, setSelectedInsurance] = useState(null);
  const [selectedInsuranceInput, setSelectedInsuranceInput] = useState('');

  const [selectedPolicy, setSelectedPolicy] = useState(null);
  const [selectedPolicyInput, setSelectedPolicyInput] = useState('');

  const [selectedClass, setSelectedClass] = useState(null);
  const [selectedClassInput, setSelectedClassInput] = useState('');

  const [memberId, setMemberId] = useState('');
  console.log(memberId);

  useEffect(() => {
    if (id) {
      dispatch(SinglePatientInsurance(id))
        .unwrap()
        .then(({ data: { data } }) => {
          setSelectedCredit(data?.credit_company_id);
          setSelectedInsurance(data?.insurance_company_id);
          setSelectedPolicy(data?.policy_id);
          setSelectedClass(data?.class_id);
          setMemberId(data?.member_id);
          dispatch(
            PatientCreditCompany({
              patientId: id,
              crId: data?.credit_company_id?.id,
            })
          )
            .unwrap()
            .then(({ data: { data } }) => {
              setPatient_share(data?.patient_share);
              setMaximum_payable(data?.maximum_payable);
              setExpiry_date(data?.expiry_date);
            });
        });
    }
  }, []);

  const handleInsuranceCompany = (newValue) => {
    setSelectedInsurance(newValue);
    setSelectedPolicy(null);
    setSelectedClass(null);
    dispatch(PolicyWithInsuranceId(newValue?.id));
  };

  const handlePolicy = (newValue) => {
    setSelectedPolicy(newValue);
    setSelectedClass(null);
    dispatch(handleSelectedClass(newValue?.class_list));
  };

  const handleClass = (newValue) => {
    setSelectedClass(newValue);
  };

  const handleSave = () => {
    const body =
      type === 'Insurance'
        ? {
            selectedInsurance,
            selectedPolicy,
            selectedClass,
            memberId,
          }
        : {
            selectedCredit: {
              id: selectedCredit?.id,
              code: selectedCredit?.code,
              name: selectedCredit?.name,
              patient_share: patient_share || 0,
              maximum_payable: maximum_payable || '',
              expiry_date: expiry_date || getDateFormate(getToday()),
            },
          };
    console.log(memberId);

    if (memberId !== '' && memberId !== undefined) {
      dispatch(
        handlePatientInsuranceObj({
          check: 'add',
          body,
        })
      );
      close();
    } else {
      toast.warn('please add member id.');
    }
  };

  const handleOpenInsurance = () => {
    if (insuranceCompaniesList?.length === 0) {
      dispatch(GetInsuranceCompanies());
    }
  };

  const handleOpenCredit = () => {
    if (insuranceCompaniesList?.length === 0) {
      dispatch(GetCreditorCompanies());
    }
  };

  return (
    <MuiDialog open={open} close={close} title={t(type)} size="md" height="20rem">
      <Grid container spacing={2} marginTop>
        {type === 'Credit' ? (
          <>
            <Grid item xs={12} md={4}>
              <MuiAutoComplete
                label="credit company"
                list={creditorCompaniesList}
                getOptionLabel={(option) => option?.name}
                value={selectedCredit}
                changehandler={(newValue) => {
                  setSelectedCredit(newValue);
                  dispatch(
                    PatientCreditCompany({
                      patientId: id,
                      crId: newValue?.id,
                    })
                  )
                    .unwrap()
                    .then(({ data: { data } }) => {
                      setPatient_share(data?.patient_share);
                      setMaximum_payable(data?.maximum_payable);
                      setExpiry_date(data?.expiry_date);
                    });
                }}
                inputValue={selectedCreditInput}
                onInputChange={(newValue) => setSelectedCreditInput(newValue)}
                onOpen={() => handleOpenCredit()}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                label={t('patient share(%)')}
                type="number"
                inputValue={patient_share}
                changehandler={(newValue) => {
                  if (newValue <= 100 && newValue >= 0) {
                    setPatient_share(newValue);
                  } else {
                    toast.warn('please add correct %');
                  }
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                label={t('max payable')}
                type="number"
                inputValue={maximum_payable}
                changehandler={(newValue) => setMaximum_payable(newValue)}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiDatePicker
                label={t('expiry date')}
                inputFormat="dd-MM-yyyy"
                ispast={true}
                value={expiry_date}
                handleChange={(newValue) => setExpiry_date(newValue)}
              />
            </Grid>
          </>
        ) : (
          <>
            <Grid item xs={12} md={4}>
              <MuiAutoComplete
                label="insurance company"
                list={insuranceCompaniesList || []}
                renderOption={null}
                getOptionLabel={(option) => option?.name}
                value={selectedInsurance}
                changehandler={(newValue) => handleInsuranceCompany(newValue)}
                onOpen={() => handleOpenInsurance()}
                inputValue={selectedInsuranceInput}
                onInputChange={(newValue) => setSelectedInsuranceInput(newValue)}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiAutoComplete
                label="policy name"
                list={selectedPolicyList || []}
                isOptionEqualToValue={(option, value) =>
                  `${option?.policy_holder_name}(${option?.policy_number})` ===
                  `${value?.policy_holder_name}(${value?.policy_number})`
                }
                getOptionLabel={(option) => `${option?.policy_holder_name}(${option?.policy_number})` || ''}
                renderOption={(props, option, { inputValue }) => {
                  const matches = match(`${option?.policy_holder_name}(${option?.policy_number})`, inputValue, {
                    insideWords: true,
                  });
                  const parts = parse(`${option?.policy_holder_name}(${option?.policy_number})`, matches);

                  return (
                    <li {...props} key={option?.id}>
                      <div>
                        {parts.map((part, index) => (
                          <span
                            key={index}
                            style={{
                              fontWeight: part.highlight ? 700 : 400,
                            }}
                          >
                            {part.text}
                          </span>
                        ))}
                      </div>
                    </li>
                  );
                }}
                value={selectedPolicy}
                changehandler={(newValue) => handlePolicy(newValue)}
                inputValue={selectedPolicyInput}
                onInputChange={(newValue) => setSelectedPolicyInput(newValue)}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                label={t('policy number')}
                disabled={true}
                inputValue={selectedPolicy?.policy_number || ''}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiAutoComplete
                label="class"
                list={selectedClassList || []}
                getOptionLabel={(option) => option?.class}
                value={selectedClass}
                changehandler={(newValue) => handleClass(newValue)}
                inputValue={selectedClassInput}
                onInputChange={(newValue) => setSelectedClassInput(newValue)}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                label={t('approval limit')}
                disabled={true}
                inputValue={selectedClass?.approval_limit || ''}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                label={t('co-insurance(%)')}
                disabled={true}
                inputValue={selectedClass?.coinsurance || ''}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                label={t('co-insurance(max)')}
                disabled={true}
                inputValue={selectedClass?.coinsurance_maximum || ''}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField label={t('start_date')} disabled={true} inputValue={selectedPolicy?.start_date || ''} />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField label={t('expiry_date')} disabled={true} inputValue={selectedPolicy?.expiry_date || ''} />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField label={t('deductable')} disabled={true} inputValue={selectedPolicy?.deductible_by || ''} />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                label={t('co-insurance')}
                disabled={true}
                inputValue={
                  selectedClass?.coinsurance_by ? selectedClass?.coinsurance_by : selectedPolicy?.coinsurance_by
                }
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                label={t('Member Id')}
                inputValue={memberId}
                changehandler={(newValue) => setMemberId(newValue)}
              />
            </Grid>
          </>
        )}
        <Grid item xs={12} align="right">
          <MuiSubmitBtn type="button" text="Save" onClick={() => handleSave()} />
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default PatientInsuranceModal;
