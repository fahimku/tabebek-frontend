import React, { useEffect, useState } from 'react';
import { Autocomplete, Box, Grid, TextField } from '@mui/material';

import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useFormik } from 'formik';

import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import CreditServicesModal from './CreditServicesModal';
import { AssignInsuranceCreditorServices, GetInsuranceActiveServices } from '../config/CreditApi';
import InsuranceServiceActiveTable from './utils/InsuranceServiceActiveTable';
import InsuranceServiceArchivedTable from './utils/InsuranceServiceArchivedTable';
import ImportModal from '../../../../../components/ui/ImportModal';
import AddIcon from '@mui/icons-material/Add';

const InsuranceServices = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { creditActiveServicesList, creditArchivedServicesList, viewSingleCustomer } = useSelector(
    (state) => state.CreditSlice
  );

  const [insuranceType, setInsuranceType] = useState('Active');
  const [openselectService, setOpenselectService] = useState(false);
  const [show1, setShow1] = useState(false);

  useEffect(() => {
    if (id || viewSingleCustomer?.id) {
      dispatch(GetInsuranceActiveServices(id || viewSingleCustomer?.id));
    }
  }, []);

  const formik = useFormik({
    initialValues: {
      rows: [],
    },

    onSubmit: (values) => {
      dispatch(
        AssignInsuranceCreditorServices({
          insurance_credit_id: id,
          services: [...creditArchivedServicesList, ...creditActiveServicesList].map((value) => {
            return {
              id: value?.id,
              other_code: value?.other_code,
              english_description: value?.english_description,
              arabic_description: value?.arabic_description,
              nphies_code: value?.nphies_code || "",
              price: value?.price,
              discount_type: value?.discount_type,
              discount: value?.discount,
              discount_amount: value?.discount_amount,
              net_amount: value?.net_amount,
              service_duration: value?.service_duration,
              approval_status: value?.approval_status,
              status: value?.status,
              lab_investigation: value?.lab_investigation?.length 
              ? value?.lab_investigation?.map((investigation) => ({
                  id: investigation.id,
                  lab_test_id: investigation.lab_test_id,
                  investigation_id: investigation.investigation_id,
                  price: investigation.price,
                  discount_type: investigation.discount_type,
                  discount: investigation.discount,
                  discount_amount: investigation.discount_amount,
                  net_amount: investigation.net_amount
                }))
              : undefined
            };
          }),
        })
      );
    },
  });

  const options = [
    {
      label: `${t('Active')} (${(creditActiveServicesList && creditActiveServicesList.length) || 0})`,
      value: 'Active',
    },
    {
      label: `${t('Archived')} (${(creditArchivedServicesList && creditArchivedServicesList.length) || 0})`,
      value: 'Archived',
    },
  ];

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={6} md={3}>
          <Autocomplete
            options={options}
            disableClearable
            size="small"
            fullWidth
            sx={{ mt: 2 }}
            getOptionLabel={(option) => option.label}
            value={options.find((option) => option.value === insuranceType)}
            onChange={(_, { value }) => setInsuranceType(value)}
            renderInput={(params) => <TextField size="small" focused {...params} label="" variant="outlined" />}
          />
        </Grid>

        <Grid item xs={12}>
          {insuranceType === 'Active' ? (
            <InsuranceServiceActiveTable type={insuranceType} formik={formik} />
          ) : (
            <InsuranceServiceArchivedTable type={insuranceType} formik={formik} />
          )}
        </Grid>
      </Grid>

      <Box display={'flex'} mt={1} justifyContent={insuranceType === 'Active' ? 'space-between' : 'flex-end'}>
        {insuranceType === 'Active' && (
          <MuiSubmitBtn
            variant="outlined"
            textSize="1rem"
            marginLeft="0px"
            width="8rem"
            type="button"
            startIcon={<AddIcon />}
            text={t('Item')}
            onClick={() => setOpenselectService(true)}
          />
        )}
        <MuiSubmitBtn onClick={() => formik.handleSubmit()} variant="contained" text={t('save')} />
      </Box>
      {openselectService && (
        <CreditServicesModal
          type="service"
          title="select services"
          open={openselectService}
          close={() => setOpenselectService(false)}
          formik={formik}
        />
      )}
      <ImportModal
        open={show1}
        close={() => setShow1(false)}
        name="insurance_creditor_service"
        type="insurance_creditor_service"
        insuranceCompanyId={id}
      />
    </>
  );
};

export default InsuranceServices;
