import React, { useEffect,  useState } from 'react';
import { AccordionDetails, AccordionSummary, Box, Button, Grid } from '@mui/material';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useFieldArray, useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useSelector } from 'react-redux';
import { Add } from '@mui/icons-material';
import SupliersTable from './SupliersTable';
import AddSupliersItem from './AddSupliersItem';
import AddProductMaterialRequest from './AddProductMaterialRequest';
import ProductMaterialTable from './ProductMaterialTable';
import {  getToday } from 'src/constants/helper';
import moment from 'moment';
import { CreateRequestquotation, UpdateRequestQuotation, ViewSingleDraftRequestQuotation } from '../config/RequestQuotationApi';
import { handleClearAdded, handleRequestQuotationActivityLogs } from '../config/RequestQuotationSlice';
import { toast } from 'react-toastify';
import RequestQoutationLogs from './LogsComponent';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';



const RequestQuotationDetails = ({isViewOnly}) => {


  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

  const { suppliersAdded, productsMaterialAdded, singleRequestQuotation, activityLogs } = useSelector(state => state.RequestQuotationSlice)
  const { userData } = useSelector((state) => state.AuthSlice); 


  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [openSuppliesModal, setOpenSuppliesModal] = useState(false);
  const [openProductMaterialModal, setOpenProductMaterialModal] = useState(false);

  const [originalData, setOriginalData] = useState([])

  const { id } = useParams();

  

 
  console.log(productsMaterialAdded);

  const { handleSubmit, control, formState : {errors}, setValue, reset, watch, register } = useForm({
    defaultValues: {
      code: 'code',
      date: getToday(),
      required_by: '',
      business_unit_id: '',
      set_target_warehouse: '',
      email_template_id: '',
      send_document_print: '',
      is_attached_files: '',
      terms_and_conditions: '',
      printing_head: '',
      latter_head: '',
      terms: '',
      incoterm: '',
      comment: '',
      vendors: [
        {
          vendor_id:""
        }
      ],
      items: [
        {
          id: "",
          product_id: "",
          reference_section:"", 
          material_request_id: "",
          material_request_item_id:"",
          reference_section: "",
          required_by: "",
          quantity: 0,
          target_warehouse_id: "",
          unit_of_measure_id: "",
          price:0
        }
      ]
    },
  });
  const { remove } = useFieldArray({
      control,
      name: 'items',
    });

  useEffect(() => {
    setOriginalData(productsMaterialAdded);
    
      if (id) {
        dispatch(ViewSingleDraftRequestQuotation(id))
          .unwrap()
          .then(({ data : {success, data} }) => {
            if (success) {
              console.log(data);
              const vendors = data?.vendors.map(vendor => ({ vendor_id: vendor.vendor_id, id:vendor?.id }));
              setValue("business_unit_id", data?.business_unit_information);
              setValue("date", data?.request_date);
              setValue("required_by", data?.required_by);
              setValue("vendors", vendors);
              data?.items.map((item, index) => {
                console.log(item.material_request_id)
                setValue(`items[${index}].id`,item?.id)
                setValue(`items[${index}].required_by`,item.required_by);
                setValue(`items[${index}].quantity`, item.quantity);
                setValue(`items[${index}].type`, item?.reference_section);
                setValue(`items[${index}].target_warehouse_id`, item.target_warehouse_information);
                setValue(`items[${index}].unit_of_measure_id`, item.unit_of_measure_infromation);
                setValue(`items[${index}].product_id`, item?.product_id);
                setValue(`items[${index}].material_request_id`, item?.material_request_id);
                setValue(`items[${index}].material_request_item_id`, item?.material_request_item_id)
                setValue(`items[${index}].reference_section`, item?.reference_section);
                setValue(`items[${index}].price`, item?.price);
              })
            }
          })
      } else {

        reset();
        dispatch(handleClearAdded())
      }
  }, []);
  

  useEffect(() => {
    productsMaterialAdded?.map((item, index) => {
      if (item?.type !== "Product") {
        setValue(`items[${index}].target_warehouse_id`, item?.type !== "Product" && item?.target_warehouse_information);
        setValue(`items[${index}].unit_of_measure_id`, item?.type !== "Product" && item?.unit_of_measure_infromation);
        setValue(`items[${index}].required_by`, item?.type !== "Product" && item?.required_by ? item.required_by : "");
        setValue(`items[${index}].price`, item?.type !== "Product" && item?.price !== null ? item.price : 0);
      }
    })
  },[productsMaterialAdded?.length])

 
  
  const handleAddNewItems = () => {
    const businessUnitId = watch("business_unit_id"); // Get business unit ID
    const items = watch("items") || []; // Watch items array
    const allFieldsFilled = items.every((item,index) => {
      return (
        productsMaterialAdded[index]?.quantity > 0 &&
        item.target_warehouse_id &&
        item.unit_of_measure_id
      );
    });
    console.log(items)
    if (!businessUnitId) {
      toast.warn("Please, select a business unit first.");
      return;
    }

    if (items.length > 0 && !allFieldsFilled && productsMaterialAdded?.length > 0) {
      toast.warn("Please, fill all fields in the items.");
      return;
    }

    setOpenProductMaterialModal(true); 
  };
  const handleAddUpdate = (data) => {
    if (suppliersAdded.length === 0) {
      toast.warning("Please , Add  at least one of vendors")
      return;
    }
    if (productsMaterialAdded.length === 0) {
      toast.warning("Please , Add  at least one of items")
      return;
    }


    const businessUnitId = watch("business_unit_id"); // Get business unit ID
    const items = watch("items") || []; // Watch items array
    const allFieldsFilled = items.every((item, index) => {
      return (
        productsMaterialAdded[index]?.quantity > 0 &&
        item.target_warehouse_id &&
        item.unit_of_measure_id
      );
    });
    console.log(items)
    if (!businessUnitId) {
      toast.warn("Please, select a business unit first.");
      return;
    }

    if (items.length > 0 && !allFieldsFilled && productsMaterialAdded?.length > 0) {
      toast.warn("Please, fill all fields in the items.");
      return;
    }


    const obj = {
      id,
      body: {
        id: id || "",
        create_date: moment(new Date()).format('DD-MM-YYYY'),
        create_time: moment(new Date()).format('HH:mm'),
        request_date: moment(watch(`date`)).format('DD-MM-YYYY') || '',
        business_unit_id: watch("business_unit_id")?.id,
        required_by: moment(watch(`required_by`)).format('DD-MM-YYYY') || '',
        vendors: watch("vendors"),
        comment: data?.comment ?? "",
        status: isDraft ? "Draft" : "Approved",
        ...(id && { activity_log: activityLogs ?? "" }),
        items: watch("items").map((item, index) => ({
          id: id ? item?.id ?? "" : "",
          product_id: item?.product_id ? item?.product_id :
            (productsMaterialAdded[index]?.type === "Product"
              ? productsMaterialAdded[index]?.id
              : productsMaterialAdded[index]?.reference_information?.id),
          material_request_id: item?.material_request_id || productsMaterialAdded[index].material_id || "",
          material_request_item_id: item?.material_request_item_id ? item?.material_request_item_id : productsMaterialAdded[index]?.type === "Material Request Product" ? productsMaterialAdded[index]?.id : "",
          reference_section:item?.type || productsMaterialAdded[index].type, 
          required_by: moment(item?.required_by).format("DD-MM-YYYY") ?? moment(watch(`items[${index}].required_by`)).format('DD-MM-YYYY'),
          quantity: productsMaterialAdded[index].quantity || "",
          target_warehouse_id: item?.target_warehouse_id?.id ?? watch(`items[${index}].target_warehouse_id`)?.id,
          unit_of_measure_id: item.unit_of_measure_id?.unit_of_id ?? item?.unit_of_measure_id?.id ?? watch(`items[${index}].unit_of_measure_id`)?.unit_of_id ?? watch(`items[${index}].unit_of_measure_id`)?.id ,
          price: productsMaterialAdded[index].price || ""
        }))
      },
    };
    dispatch(id ? UpdateRequestQuotation(obj) : CreateRequestquotation(obj.body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(handleClearAdded())
          handleStatus(isDraft ? "Draft" : "Approved")
          navigate("/buying/request-for-quotation")
        }
      })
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
            label={t('Branch')}
            list={logedinBusinessunitList}
            disabled={isViewOnly}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('business_unit_id') || ''}
            changehandler={(newValue) => {
              setValue('business_unit_id', newValue)
              setIsDraft(true)
              if (id) {
                dispatch(
                  handleRequestQuotationActivityLogs({
                    check: "addUpdate",
                    id: `Businees unit`,
                    newLog: newValue?.name,
                    updatedBy: userData?.name,
                    prevValue: singleRequestQuotation?.business_unit_information?.name
                  })
                )
              }
            }}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <CustomDatePickerFrmHok
            name="date"
            label={t('Date')}
            control={control}
            disabled={isViewOnly}
            selected={watch("date")}
            errors={errors}
            onChange={newValue => {
              setValue("date", newValue);
              setIsDraft(true);
              if (id) {
                dispatch(
                  handleRequestQuotationActivityLogs({
                    check: "addUpdate",
                    id: `Request Date`,
                    newLog: newValue,
                    updatedBy: userData?.name,
                    prevValue: singleRequestQuotation?.request_date
                  })
                )
              }
            }}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        
        <Grid item xs={6} md={3}>
          <CustomDatePickerFrmHok
            name="required_by"
            label={t('Required By')}
            disabled={isViewOnly}
            selected={watch("required_by")}
            onChange={newValue => {
              setValue("required_by", newValue);
              setIsDraft(true);
              if (id) {
                dispatch(
                  handleRequestQuotationActivityLogs({
                    check: "addUpdate",
                    id: `Required By`,
                    newLog: newValue,
                    updatedBy: userData?.name,
                    prevValue: singleRequestQuotation?.required_by,
                  })
                )
              }
            }}
            control={control}
            errors={errors}
            isRequired={false}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Vendors')}</HeadTitle>
          </TitleWrapper>

          <SupliersTable isViewOnly={isViewOnly} setIsDraft={setIsDraft}  setValue={setValue} tableData={suppliersAdded} />
          <Button disabled={isViewOnly} onClick={()=>setOpenSuppliesModal(true)} size="small" sx={{mt:1}} variant="outlined" startIcon={<Add />} >
            Add Row
          </Button>
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
          <ProductMaterialTable isViewOnly={isViewOnly} setIsDraft={setIsDraft} remove={remove} errors={errors} setValue={setValue} register={register} control={control} watch={watch} />
            
          <Button disabled={isViewOnly} size="small" variant='outlined' sx={{ mt: 1 }} startIcon={<Add />} onClick={handleAddNewItems}>
              Add New
          </Button>
        </Grid>
        <AddProductMaterialRequest
          watch={watch}
          setIsDraft={setIsDraft}
          setOpenProductMaterialModal={setOpenProductMaterialModal}
          setValue={setValue}
          open={openProductMaterialModal}
          title={"Add Items"}
        />

        <Grid item xs={12} textAlign="right">
          <Button
            disabled={isViewOnly}
            type="submit"
            sx={{ textTransform: 'capitalize' }}
            variant="contained"
          >
            {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
          </Button>
        </Grid>
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Comments & Logs</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              {!isViewOnly && <MuiTextField
                name="comment"
                label={t('Comment')}
                rows={3}
                multiline={true}
                changehandler={newValue => {
                  setIsDraft(true)
                  if (id) {
                    dispatch(
                      handleRequestQuotationActivityLogs({
                        check: "addUpdate",
                        id: `Comment`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: ""
                      })
                    )
                  }
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />}
              {id && singleRequestQuotation?.log && singleRequestQuotation?.log?.length > 0 && <Box mt={2}>
                <RequestQoutationLogs logsData={singleRequestQuotation?.log} />
              </Box>}
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
      <AddSupliersItem setIsDraft={setIsDraft} open={openSuppliesModal} close={() => setOpenSuppliesModal(false)} title="Vendors" />
      
      
    </>
  );
};

export default RequestQuotationDetails;
