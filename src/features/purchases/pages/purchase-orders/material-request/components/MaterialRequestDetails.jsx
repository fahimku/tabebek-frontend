import React, { useEffect, useRef, useState } from 'react';
import { AccordionDetails, AccordionSummary, Button, Grid } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useFieldArray, useForm } from 'react-hook-form';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import DragableTable from './DragableTable';
import LogsComponent from 'src/features/accounts/pages/journal-entry/pages/LogsComponent';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { useSelector } from 'react-redux';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import { AddMaterialRequest, GetBranchWarehouse, GetSingleMaterialRequest, GetSingleProduct, SearchProduct, UpdateMaterialRequest } from 'src/features/sales/pages/customers/config/CustomerApi';
import { Add, SettingsSystemDaydreamSharp } from '@mui/icons-material';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import AddNewRowMaterialRequest from './AddNewRowMaterialRequest';
import AddItemsMaterialRequest from './AddItemsMaterialRequest';
import moment from 'moment';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const MaterialRequestDetails = () => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef();
  const { id } = useParams();

  const [loading, setLoading] = useState(false);
  const [openModal, setOpenModal] = useState(false)
  const [items, setItems] = useState([]);
  const {
      reportBUList,
  } = useSelector((state) => state.ReportsSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { branchWarehouseList, rowsListAdded, singleMaterialItem , rowsList } = useSelector(state => state.CustomerSlice);


  const handleBranchWarehouse = ()=>{
    dispatch(GetBranchWarehouse(watch("business_unit_id")?.id));
  }

  useEffect(() => {
    dispatch(GetBranchWarehouse(watch("business_unit_id")?.id));
    // if (!rowsListAdded || rowsListAdded.length < 1) {
    //   dispatch(GetSingleProduct(rowsList[0]?.id));
    // }
  },[])
  console.log(singleMaterialItem);
  // const formikTable = useFormik({
  //   initialValues: {
  //     rows: [
  //       {
  //         code: null,
  //         uom: null,
  //         target_warehouse: null,
  //         required_by: '',
  //         quantity: '',
  //         rate: '',
  //       },
  //     ],
  //   },
  //   validationSchema: Yup.object({
  //     rows: Yup.array().of(
  //       Yup.object().shape({
  //         code: Yup.object().required('field is required'),
  //         target_warehouse: Yup.object().required('field is required'),
  //         uom: Yup.object().required('field is required'),
  //         required_by: Yup.string().required('field is required'),
  //         rate: Yup.string().required('field is required'),
  //         quantity: Yup.number()
  //           .typeError('number must be a number')
  //           .positive('number must be positive')
  //           .required('field is required'),
  //       })
  //     ),
  //   }),
  //   onSubmit: (values) => {},
  // });

  const { handleSubmit, control, setValue, watch, register } = useForm({
    defaultValues: {
      code: 'code',
      transaction_date: '',
      purpose: '',
      required_by: '',
      business_unit_id: '',
      scan_barcode: '',
      set_target_warehouse: '',
      comment: '',
      items: [
        {
          id: "",
          item_code: "",
          required_by: "",
          quantity: 1,
          target_warehouse: "",
          UOM: "",
          rate:""
       }
     ]
    },
  });

  const { append, remove, fields } = useFieldArray({
    control,
    name:"items"
  })
  

    useEffect(() => {
      if (id) {
        dispatch(GetSingleMaterialRequest(id)).unwrap().then(({ data }) => {
          if (data?.success) {
            setValue("transaction_date", data?.data?.transaction_date);
            setValue("purpose", data?.data?.purpose);
            setValue("required_by", data?.data?.required_by);
            setValue("scan_barcode", data?.data?.scan_barcode);
            setValue("set_target_warehouse", data?.data?.target_warehouse_information);
            if (data?.data?.items) {
              setItems(data?.data?.items)
              data?.data?.items.forEach((item, index) => {
                setValue(`items[${index}].quantity`, item.quantity);
                setValue(`items[${index}].required_by`, item.required_by);
                setValue(`items[${index}].target_warehouse`, item.target_warehouse_information);
                setValue(`items[${index}].UOM`, item.reference_information.product_variation[0]);
              });
            }
          }
        })
        
      } 
    }, []);

  const handleTransactionDate = newValue =>{
    setValue("transaction_date", newValue)
  }

  const handleRequired = newValue =>{
    setValue("required_by", newValue)
  }

  useEffect(() => {
     if (userData?.id) {
    
       dispatch(GetReportBUApi(userData?.id))
         .unwrap()
         .then(({ data: { data } }) => {
           var buId = data?.length > 0 ? data[0]?.id : '';
           setValue('business_unit_id', buId && data[0]);
         })
        }
  },[])

  const handleAddUpdate = (data) => {
    // if (!formikTable.isValid) {
    //   return;
    // }

    

    const obj = {
      body: {
        id:id || "",
        transaction_date: moment(watch('transaction_date')).format('DD-MM-YYYY'),
        purpose: watch('purpose'),
        required_by: moment(watch('required_by')).format('DD-MM-YYYY'),
        business_unit_id: watch('business_unit_id')?.id,
        scan_barcode: watch('scan_barcode'),
        target_warehouse_id: watch("set_target_warehouse")?.id,
        comment: watch("comment"),
        status:"Approved",
        items: watch("items").map((item, index) => ({
          id:  "",
          reference_id: 27,
          reference_section: "Product",
          required_by: moment(watch(`items[${index}].required_by`)).format('DD-MM-YYYY'),
          quantity: item.quantity,
          target_warehouse_id:  watch("set_target_warehouse")?.id,
          unit_of_measure_id: id ? 5 :item.UOM.of_unit_id?.unit_type ,
          price:600,
        })),
        activity_log:""
      },
    };
        if (id) {
          dispatch(UpdateMaterialRequest(obj.body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                navigate('/buying/material-request');
              }
            });
        } else {
          dispatch(AddMaterialRequest(obj?.body))
            .unwrap()
            .then(({ data }) => {
              console.log(data);
              if (data?.success) {
                navigate('/buying/material-request');
              }
            });
        }
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        marginBottom
        component={'form'}
        noValidate
        onSubmit={handleSubmit((data) => handleAddUpdate(data))}
      >
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="business_unit_id"
            label={t('branch')}
            disableClearable={true}
            list={reportBUList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
            changehandler={(newValue) => {
              setValue("business_unit_id", newValue);
            }}
            control={control}
            rules={{
              required: false,
            }}
            placeholder={t('choose')}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <CustomDatePicker
            name="transaction_date"
            label={t('Transaction Date')}
            selected={watch("transaction_date")}
            onChange={newValue => handleTransactionDate(newValue)}
            required
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="purpose"
            label={t('Purpose')}
            list={['purchase', 'Material Transfer', 'Material Issue', 'Manufacture', 'Customer Provided']}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option || ''}
            value={watch('purpose') || ''}
            changehandler={(newValue) => setValue('purpose', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <CustomDatePicker
            name="required_by"
            label={t('Required By')}
            selected={watch("required_by")}
            onChange={newValue => handleRequired(newValue)}
            required
          />
        </Grid>
        
          
        

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
        </Grid>

        <Grid item xs={6} md={3}>
          <MuiTextField
            name="scan_barcode"
            label={t('Scan Barcode')}
            isRequired={true}
            control={control}
            changehandler={() => setIsDraft(true)}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          {/* <MuiTextField
            name="set_target_warehouse"
            label={t('Set Target Warehouse')}
            isRequired={true}
            changehandler={() => setIsDraft(true)}
            control={control}
            rules={{
              required: true,
            }}
          /> */}
          <MuiAutoComplete
            name={"set_target_warehouse"}
            label={t('Set Target Warehouse')}
            list={branchWarehouseList}
            getOptionLabel={(option) => option?.name || ''}
            onOpen={()=> handleBranchWarehouse()}
            isRequired={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        {/* <Grid item xs={12}>
          <DragableTable formik={formikTable} setIsDraft={setIsDraft} />
        </Grid> */}
          <Grid item xs={12} >
          <AddItemsMaterialRequest control={control} items={items} tableData={ rowsListAdded} register={register} setValue={setValue} watch={watch} />
          </Grid>
        
        <Grid item xs={12} >
          <Button type="button"
            variant="outlined"
            color="primary"
            onClick={() => {
              const body = {
                search: '',
                start_point: 0,
                limit:10
              }
              setOpenModal(true);
              dispatch(SearchProduct(body))
            }}
            size="small"
            startIcon={<Add sx={{ fontSize: '1.25rem' }} />} >
             Add Item
          </Button>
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
                // disabled={viewOnly}
                multiline={true}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <LogsComponent />
            </AccordionDetails>
          </AccordionStyle>
        </Grid>

        <Grid item xs={12} textAlign="right">
          <Button
            type="submit"
            // onClick={() => {
            //   formikTable.handleSubmit();
            // }}
            sx={{ textTransform: 'capitalize' }}
            variant="contained"
          >
            {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
          </Button>
        </Grid>
      </Grid>
      <AddNewRowMaterialRequest openModal={openModal} setOpenModal={setOpenModal} />
    </>
  );
};

export default MaterialRequestDetails;
