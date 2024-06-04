import React, { useEffect, useState } from 'react';
import { Box, Grid } from '@mui/material';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { HeadTitle, TitleWrapper, Wrapper } from '../../../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import InsuranceServicesModal from './InsuranceServicesModal';
import {
  AssignInsuranceCreditorServices,
  GetInsuranceActiveServices,
  GetInsuranceArchivedServices,
} from '../config/InsuranceApi';
import InsuranceServiceActiveTable from './utils/InsuranceServiceActiveTable';
import InsuranceServiceArchivedTable from './utils/InsuranceServiceArchivedTable';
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
    // const body = {
    //   insurance_credit_id: id || viewSingleInsuranceCompany?.id,
    //   services: insuranceActiveServicesList,
    //   archived_services: insuranceArchivedServicesList,
    // };
    // dispatch(InsuranceServiceActiveTable(formik.values));
  };

  const formik = useFormik({
    initialValues: {
      rows: [],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          code: Yup.string().required('Code is required'),
          nafis_code: Yup.string().required('Nafis Code is required'),
          other_code: Yup.string().required('Other Code is required'),
          english_description: Yup.string().required('Description (English) is required'),
          arabic_description: Yup.string().required('Arabic Description is required'),
          // service_type: Yup.string().required('Service Type is required ji'),
          service_type: Yup.string(),
          classification_id: Yup.object().required('Classification is required'),
          price: Yup.number().required('Price is required'),
          discount: Yup.number()
            .required('Discount Percentage is required')
            .test('maxDiscount', 'Discount cannot be greater than Max Discount', function (value) {
              const maxDiscount = Number(this.parent.max_discount.toString()) || 0; // Accessing max_discount from the parent object
              return value <= maxDiscount;
            }),

          discount_amount: Yup.number()
            .required('Discount Amount is required')
            .test('maxDiscountAmount', 'Discount Amount cannot be greater than Max Discount Amount', function (value) {
              const maxDiscountAmount = Number(this.parent.max_discount_amount.toString()) || 0; // Accessing max_discount_amount from the parent object
              return value <= maxDiscountAmount;
            }),
          service_duration: Yup.string().required('Service Duration is required'),
          net_amount: Yup.string().required('Net Amount is required'),
          approval_status: Yup.string().required('Approval Status  is required'),
          status: Yup.string().required('status is required'),
          max_discount: Yup.string().required('max_discount is required'),
          max_discount_amount: Yup.string().required('max_discount_amount is required'),
        })
      ),
    }),
    onSubmit: (values) => {
      dispatch(AssignInsuranceCreditorServices({ insurance_credit_id: id, services: values.rows }));
    },
  });

  return (
    <>
      {/* <TitleWrapper>
        <HeadTitle>{t('')}</HeadTitle>
        <Wrapper> */}

      {/* for the time we comment this more button icon for future use */}
      {/* <MuiIcon statusImage={<MoreIcon onClick={(e) => setInsuranceMenu(e.currentTarget)} />} /> */}

      {/* <DropDown control={insuranceMenu} setcontrol={setInsuranceMenu}>
            <MenuItem onClick={() => setShow1(true)}>import</MenuItem>
            <MenuItem onClick={() => dispatch(ExportInsuranceCreditorServices(id))}>export</MenuItem>
          </DropDown> */}
      {/* for the time we comment this more button icon for future use */}
      {/* </Wrapper>
      </TitleWrapper> */}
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
      <Grid container spacing={2}>
        <Grid item xs={12} width={'100%'} display={'flex'}>
          <TabContext value={insuranceType}>
            <TabList
              sx={{ borderBottom: 1, borderColor: 'divider', width: 'calc(100% - 10rem)' }}
              onChange={(_, value) => setInsuranceType(value)}
              aria-label="lab API tabs example"
            >
              <Tab
                label={
                  <span>
                    {' '}
                    {t('active')}
                    {` (${
                      formik?.values?.rows && formik?.values?.rows?.length > 0
                        ? formik?.values?.rows.filter((v) => v.status === 'Active').length
                        : 0
                    })`}
                  </span>
                }
                value="Active"
              />

              <Tab
                label={
                  <span>
                    {t('archived')}
                    {` (${
                      formik?.values?.rows && formik?.values?.rows?.length > 0
                        ? formik?.values?.rows.filter((v) => v.status !== 'Active').length
                        : 0
                    })`}
                  </span>
                }
                value="Archived"
              />
            </TabList>
          </TabContext>
          <Box ml={'auto'} mt={2}>
            <MuiSubmitBtn text={t('select_services')} onClick={() => setOpenselectService(true)} />
          </Box>
        </Grid>

        {/* <ToggleButton value="active">
          {t('active')}
          <sub>{`(${
            formik?.values?.rows && formik?.values?.rows?.length > 0
              ? formik?.values?.rows.filter((v) => v.status === 'Active').length
              : 0
          })`}</sub>
        </ToggleButton>
        <ToggleButton value="archived">
          {t('archived')}
          <sub>{`(${
            formik?.values?.rows && formik?.values?.rows?.length > 0
              ? formik?.values?.rows.filter((v) => v.status !== 'Active').length
              : 0
          })`}</sub>
        </ToggleButton> */}

        <Grid item xs={12}>
          {insuranceType === 'Active' ? (
            <InsuranceServiceActiveTable type={insuranceType} formik={formik} />
          ) : (
            <InsuranceServiceArchivedTable type={insuranceType} formik={formik} />
          )}
        </Grid>
      </Grid>

      <Box textAlign="right">
        <MuiSubmitBtn onClick={() => formik.handleSubmit()} text={t('save')} />
      </Box>
      {openselectService && (
        <InsuranceServicesModal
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
