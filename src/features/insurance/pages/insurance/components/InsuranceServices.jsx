import React, { useEffect, useState } from 'react';
import { Box, Grid, MenuItem, ToggleButton } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from '../../../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import MuiToggle from '../../../../../components/ui/MuiToggle';
import InsuranceServicesModal from './InsuranceServicesModal';
import {
  AddUpdateInsuranceServices,
  ExportInsuranceCreditorServices,
  GetInsuranceActiveServices,
  GetInsuranceArchivedServices,
} from '../config/InsuranceApi';
import InsuranceServiceActiveTable from './utils/InsuranceServiceActiveTable';
import InsuranceServiceArchivedTable from './utils/InsuranceServiceArchivedTable';
import DropDown from '../../../../../components/ui/DropDown';
import { ExportFile } from '../../../../../services/shared/SharedApi';
import ImportModal from '../../../../../components/ui/ImportModal';

const InsuranceServices = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { insuranceActiveServicesList, insuranceArchivedServicesList, viewSingleInsuranceCompany } = useSelector(
    (state) => state.InsuranceSlice
  );

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(200);
  const [insuranceMenu, setInsuranceMenu] = useState(null);
  const [insuranceType, setInsuranceType] = useState('Active');
  const [openselectService, setOpenselectService] = useState(false);
  const [show1, setShow1] = useState(false);

  const body1 = {
    start_point: page1,
    limit: rowsPerPage1,
    insurance_credit_id: id || viewSingleInsuranceCompany?.id,
    type: 'Active',
  };
  const body2 = {
    start_point: page1,
    limit: rowsPerPage1,
    insurance_credit_id: id || viewSingleInsuranceCompany?.id,
    type: 'Archived',
  };

  useEffect(() => {
    if (id || viewSingleInsuranceCompany?.id) {
      dispatch(GetInsuranceActiveServices(id || viewSingleInsuranceCompany?.id));
      dispatch(GetInsuranceArchivedServices(body2));
    }
  }, []);

  // const handleFilter = (data) => {
  //   body.organization_name = data.organization_name;
  //   body.name = data.name;
  //   dispatch(GetInsuranceActiveServices(body)).then(() => {
  //     reset();
  //   });
  // };

  const handleInsuranceAddSerices = () => {
    const body = {
      insurance_credit_id: id || viewSingleInsuranceCompany?.id,
      services: insuranceActiveServicesList,
      archived_services: insuranceArchivedServicesList,
    };
    dispatch(AddUpdateInsuranceServices(body));
  };

  const formik = useFormik({
    initialValues: {
      rows: [],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          unit_of: Yup.object().required('field is required'),
          of_unit: Yup.object().nullable(),
          barcode: Yup.string().required('field is required'),
          unit_purchase_price: Yup.string().required('field is required'),
          unit_selling_price: Yup.string().required('field is required'),
          selling_price_includes_vat: Yup.string().required('field is required'),
          number: Yup.number()
            .typeError('number must be a number')
            .positive('number must be positive')
            .required('field is required'),
          purchase_price_includes_vat: Yup.boolean(),
          selling_price_includes_vat: Yup.boolean(),
        })
      ),
    }),
    onSubmit: (values) => {},
  });

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('')}</HeadTitle>
        <Wrapper>
          <MuiSubmitBtn text={t('select_services')} onClick={() => setOpenselectService(true)} />
          <MuiIcon statusImage={<MoreIcon onClick={(e) => setInsuranceMenu(e.currentTarget)} />} />

          <DropDown control={insuranceMenu} setcontrol={setInsuranceMenu}>
            <MenuItem onClick={() => setShow1(true)}>import</MenuItem>
            <MenuItem onClick={() => dispatch(ExportInsuranceCreditorServices(id))}>export</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>
      {/* <Grid
        container
        spacing={2}
        marginTop
        marginBottom
        component="form"
        noValidate
        onSubmit={handleSubmit(handleFilter)}
      >
         <Grid item xs={6} md={4}>
          <MuiTextField
            name="search"
            label={t("search")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={4}>
          <MuiTextField
            name="search"
            label={t("corporate_type")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={2}>
          <MuiSubmitBtn text={t("filter")} />
        </Grid> 
      </Grid>*/}
      <Box marginY={3}>
        <MuiToggle>
          <ToggleButton value="active" onClick={() => setInsuranceType('Active')}>
            {t('active')}
            <sub>{`(${insuranceActiveServicesList?.length})`}</sub>
          </ToggleButton>
          <ToggleButton value="archived" onClick={() => setInsuranceType('Archived')}>
            {t('archived')}
            <sub>{`(${insuranceArchivedServicesList?.length})`}</sub>
          </ToggleButton>
        </MuiToggle>
        {insuranceType === 'Active' ? (
          <InsuranceServiceActiveTable type={insuranceType} />
        ) : (
          <InsuranceServiceArchivedTable type={insuranceType} />
        )}
      </Box>
      <Box textAlign="right">
        <MuiSubmitBtn onClick={() => handleInsuranceAddSerices()} text={t('save')} />
      </Box>
      <InsuranceServicesModal
        type="service"
        title="select services"
        open={openselectService}
        close={() => setOpenselectService(false)}
      />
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
