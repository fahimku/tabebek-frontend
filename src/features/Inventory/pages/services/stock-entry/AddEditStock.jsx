import { useEffect, useState } from 'react';
import { t } from 'i18next';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation, useParams } from 'react-router-dom';
import { Grid, TextField, Box, Autocomplete, FormControlLabel, Checkbox, Stack, IconButton } from '@mui/material';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';
import CircularProgress from '@mui/material/CircularProgress';
import EntryTable from './pages/EntryTable';
// other imports
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { getSingleStock, getBranchWarehouse, getApprovedSingleStock } from './config/StockApi';
import GoBack from 'src/components/ui/GoBack';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import PrintComponent from 'src/components/ui/PrintComponent';
import ApprovedPrint from './stock-entry-table/ApprovedPrint';
import { currentTime } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';

export default function AddEditStock({ isAdd }) {
  const dispatch = useDispatch();
  const { id } = useParams();
  const location = useLocation();
  const { state } = useLocation();
  const { isClone, row } = location.state || {}; // Destructure the state
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { branchWarehouseList } = useSelector((state) => state.StockSlice);

  const [isDraft, setIsDraft] = useState(false);
  const [openPrint, setOpenPrint] = useState(false);
  const [editStockData, setEditStockData] = useState(null);

  const validationSchema = Yup.object({
    create_date: Yup.date(),
    // create_time: Yup.string().matches(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format (HH:mm)'),
    create_time: Yup.string(),
    business_unit_id: Yup.object(),
    // default_target_warehouse: Yup.object().required('Target Warehouse is required'),
    // reference_number: Yup.string().required('Reference Number is required'),
    // remark: Yup.string(),
    // comment: Yup.string(),
    // hasDateAccess: Yup.boolean(),
  });

  const formik = useFormik({
    initialValues: {
      create_date: new Date(),
      create_time: currentTime(),
      business_unit_id: null,
      stock_entry_type: 'Material Receipt',
      default_target_warehouse: null,
      // reference_number: '',
      // remark: '',
      // comment: '',
      // hasDateAccess: false,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      // console.log(values, 'values');
    },
  });

  useEffect(() => {
    if (state?.status === 'Approved') {
      dispatch(getApprovedSingleStock(id || row?.id))
        .unwrap()
        .then(({ data: { data, success } }) => {
          if (success) {
            formik.setFieldValue('create_date', data?.posting_date || new Date());
            formik.setFieldValue('create_time', data?.posting_time || '');
            formik.setFieldValue('reference_number', data?.reference_number || '');
            formik.setFieldValue('remark', data?.remark || '');
            formik.setFieldValue('hasDateAccess', data?.hasDateAccess || false);
            setEditStockData(data);
            // setEditStockData({
            //   ...data,
            //   general_ledger: data?.general_ledger?.length > 0 ? data?.general_ledger[0] : null,
            //   stock_ledger: data?.stock_ledger?.length > 0 ? data?.stock_ledger[0] : null,
            // });
            formik.setFieldValue('business_unit_id', data?.business_unit_information || null);
            formik.setFieldValue('stock_entry_type', data?.stock_type || '');
            formik.setFieldValue('default_target_warehouse', data?.target_warehouse_information || null);
            formik.setFieldValue('target_warehouse_id', data?.target_warehouse_id || null);
          }
        });
    } else {
      if (!isAdd || isClone) {
        dispatch(getSingleStock({ id: id || row.id }))
          .unwrap()
          .then(({ data: { data, success } }) => {
            if (success) {
              const pData = data;
              formik.setFieldValue('create_date', data?.posting_date || new Date());
              formik.setFieldValue('create_time', data?.posting_time || '');
              formik.setFieldValue('reference_number', data?.reference_number || '');
              formik.setFieldValue('remark', data?.remark || '');
              formik.setFieldValue('hasDateAccess', data?.hasDateAccess || false);
              setEditStockData(data);
              formik.setFieldValue('business_unit_id', data?.business_unit_information || null);
              formik.setFieldValue('stock_entry_type', data?.stock_type || '');
              formik.setFieldValue('target_warehouse_id', data?.target_warehouse_id || null);

              dispatch(getBranchWarehouse(data?.business_unit_id))
                .unwrap()
                .then(({ data: { data, success } }) => {
                  if (success) {
                    const findOne = data?.find((item) => item?.id === pData?.target_warehouse_information?.id);
                    console.log({ findOne, data });
                    formik.setFieldValue('default_target_warehouse', findOne || null);
                  }
                });
            }
          });
      }
    }
  }, [state?.status, id, row?.id, isAdd, isClone, dispatch]);

  useEffect(() => {
    if (isAdd) {
      formik.setFieldValue(
        'business_unit_id',
        (logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]) || null
      );
      if (logedinBusinessunitList && logedinBusinessunitList.length > 0) {
        dispatch(getBranchWarehouse(logedinBusinessunitList[0]?.id))
          .unwrap()
          .then(({ data: { data, success } }) => {
            if (success) {
            }
          });
      }
    }
  }, [logedinBusinessunitList]);
  console.log(editStockData,"editStockData");
  
  return (
    <>
      <TitleWrapper>
        <GoBack to="/services/stock-entry" />
        <HeadTitle>{t(id ? 'update_stock_entry' : 'add_stock_entry')}</HeadTitle>
        <Stack direction="row" justifyContent="center" spacing={1.5}>
          <IconButton
            onClick={() => setOpenPrint(true)}
            disabled={!editStockData}
            sx={{
              ':hover': {
                color: (t) => t.palette.primary.main,
              },
            }}
          >
            <LocalPrintshopTwoToneIcon />
          </IconButton>
        </Stack>
        {editStockData && openPrint && (
          <PrintComponent
            text={'Stock Entry Print'}
            onPrintOpen={() => {
              setOpenPrint(false);
            }}
            child={<ApprovedPrint invoice={editStockData} userName={userData?.name} />}
          />
        )}
      </TitleWrapper>

      <Box sx={boxWrapper}>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            formik.handleSubmit(e);
          }}
        >
          <Grid container spacing={2} marginTop>
            <Grid item xs={12} md={6}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    disabled={!isClone && editStockData && editStockData?.status === 'Approved'}
                    id="business_unit_id"
                    name="business_unit_id"
                    size={'small'}
                    disableClearable={true}
                    options={logedinBusinessunitList}
                    getOptionLabel={(option) => option.name}
                    value={formik.values.business_unit_id}
                    onChange={(_, newValue) => {
                      formik.setFieldValue('business_unit_id', newValue);
                      formik.setFieldValue('default_target_warehouse', null);
                      dispatch(getBranchWarehouse(newValue?.id))
                        .unwrap()
                        .then(({ data: { data, success } }) => {
                          if (success) {
                          }
                        });
                      setIsDraft(true);
                    }}
                    renderInput={(params) => (
                      <TextField
                        focused
                        {...params}
                        disabled={!isClone && editStockData && editStockData?.status === 'Approved'}
                        label="Business Unit"
                        placeholder="Choose"
                        variant="outlined"
                        InputLabelProps={{
                          shrink: true,
                        }}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    id="stock_entry_type"
                    name="stock_entry_type"
                    size={'small'}
                    disableClearable={true}
                    options={['Material Issue', 'Material Receipt', 'Material Transfer']}
                    getOptionLabel={(option) => option}
                    getOptionDisabled={(option) => option === 'Material Issue' || option === 'Material Transfer'}
                    value={formik.values.stock_entry_type}
                    onChange={(_, newValue) => {
                      formik.setFieldValue('stock_entry_type', newValue);
                      setIsDraft(true);
                    }}
                    disabled
                    renderInput={(params) => (
                      <TextField
                        focused
                        {...params}
                        label="Stock Entry Type"
                        variant="outlined"
                        InputLabelProps={{
                          shrink: true,
                        }}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} marginBottom="-4px" marginTop="-4px">
                  <FormControlLabel
                    name="isAdmin"
                    label="Edit date and time?"
                    disabled={!isClone && editStockData && editStockData?.status === 'Approved'}
                    control={<Checkbox size="sm" checked={formik.values.hasDateAccess} />}
                    onChange={() => {
                      formik.setFieldValue('hasDateAccess', !formik.values.hasDateAccess);
                      setIsDraft(true);
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <CustomDatePicker
                    label={t('Posting Date')}
                    isClearable={false}
                    // disabled={
                    //   !formik.values.hasDateAccess ||
                    //   (!isClone && editStockData && editStockData?.status === 'Approved')
                    // }
                    name="create_date"
                    selected={formik.values.create_date}
                    onChange={(newValue) => {
                      formik.setFieldValue('create_date', newValue);
                      setIsDraft(true);
                    }}
                    disabled={!isClone && editStockData && editStockData?.status === 'Approved'}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <TextField
                    focused
                    label="Posting Time"
                    type="time"
                    // disabled={
                    //   !formik.values.hasDateAccess ||
                    //   (!isClone && editStockData && editStockData?.status === 'Approved')
                    // }
                    variant="outlined"
                    fullWidth
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    name="create_time"
                    value={formik.values.create_time}
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    disabled={!isClone && editStockData && editStockData?.status === 'Approved'}
                  />
                </Grid>
              </Grid>
            </Grid>
            <Grid item xs={12} md={6}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    id="default_target_warehouse"
                    name="default_target_warehouse"
                    size={'small'}
                    disableClearable={true}
                    options={branchWarehouseList || []}
                    getOptionLabel={(option) => option.name}
                    value={formik.values.default_target_warehouse}
                    onChange={(_, newValue) => {
                      formik.setFieldValue('default_target_warehouse', newValue);
                      setIsDraft(true);
                    }}
                    disabled={!isClone && editStockData && editStockData?.status === 'Approved'}
                    renderInput={(params) => (
                      <TextField
                        focused
                        {...params}
                        label="Default Target Warehouse"
                        placeholder="Choose"
                        variant="outlined"
                        InputLabelProps={{
                          shrink: true,
                        }}
                        
                        // required
                        // error={
                        //   formik.touched.default_target_warehouse && Boolean(formik.errors.default_target_warehouse)
                        // }
                      />
                    )}
                  />
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </form>
        {isClone ? (
          editStockData ? (
            <EntryTable
              isAdd={isAdd}
              formikMain={formik}
              isDraft={isDraft}
              setIsDraft={setIsDraft}
              editStockData={editStockData}
            />
          ) : (
            <Box sx={{ display: 'flex', height: '200px' }}>
              <CircularProgress sx={{ m: 'auto' }} />
            </Box>
          )
        ) : formik.values.business_unit_id ? (
          <EntryTable
            isAdd={isAdd}
            formikMain={formik}
            isDraft={isDraft}
            setIsDraft={setIsDraft}
            editStockData={editStockData}
          />
        ) : (
          <Box sx={{ display: 'flex', height: '200px' }}>
            <CircularProgress sx={{ m: 'auto' }} />
          </Box>
        )}
      </Box>
    </>
  );
}
