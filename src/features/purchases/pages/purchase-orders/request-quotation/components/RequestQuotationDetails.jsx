import React, { useEffect, useState } from 'react';
import { AccordionDetails, AccordionSummary, Box, Button, Grid } from '@mui/material';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useFieldArray, useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useSelector } from 'react-redux';
import { Add } from '@mui/icons-material';
import SupliersTable from './SupliersTable';
import AddSupliersItem from './AddSupliersItem';
import AddProductMaterialRequest from './AddProductMaterialRequest';
import ProductMaterialTable from './ProductMaterialTable';
import { getToday } from 'src/constants/helper';
import moment from 'moment';
import { CreateRequestquotation, GetSingleMaterialRequest, UpdateRequestQuotation, ViewSingleDraftRequestQuotation } from '../config/RequestQuotationApi';
import { handleClearAdded, handleCreateRFQFromMR, handleRequestQuotationActivityLogs } from '../config/RequestQuotationSlice';
import { toast } from 'react-toastify';
import RequestQoutationLogs from './LogsComponent';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import TermsAndConditionsDropdown from 'src/components/ui/TermsAndConditionsDropdown';
import { GetFilterProduct } from 'src/features/Inventory/pages/services/stock-entry/config/StockApi.js';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const RequestQuotationDetails = ({ isViewOnly }) => {
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { suppliersAdded, productsMaterialAdded, singleRequestQuotation, activityLogs } = useSelector(state => state.RequestQuotationSlice)
  const { userData } = useSelector((state) => state.AuthSlice);
  const { productList } = useSelector((state) => state.StockSlice);  
  const { state } = useLocation();
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [openSuppliesModal, setOpenSuppliesModal] = useState(false);
  const [openProductMaterialModal, setOpenProductMaterialModal] = useState(false);

  const [originalData, setOriginalData] = useState([])

  const { id } = useParams();

  const { handleSubmit, control, formState: { errors }, setValue, reset, watch, register } = useForm({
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
      term_conditions: '',
      vendors: [
        {
          vendor_id: ""
        }
      ],
      items: [
        // {
        //   id: "",
        //   product_id: "",
        //   reference_section: "",
        //   material_request_id: "",
        //   material_request_item_id: "",
        //   required_by: "",
        //   quantity: 1,
        //   target_warehouse_id: "",
        //   unit_of_measure_id: "",
        //   price: 0
        // }
      ]
    },
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'items',
  });

  useEffect(() => {
  return () => {
    reset({
      ...watch(),
      items: [],
    });
    dispatch(handleClearAdded());
  };
}, []);

  useEffect(() => {
    setOriginalData(productsMaterialAdded);

    if (id) {
      dispatch(ViewSingleDraftRequestQuotation(id))
        .unwrap()
        .then(({ data: { success, data } }) => {
          if (success) {
            const vendors = data?.vendors.map(vendor => ({ vendor_id: vendor.vendor_id, id: vendor?.id }));
            setValue("business_unit_id", data?.business_unit_information);
            setValue("date", data?.request_date);
            setValue("required_by", data?.required_by);
            setValue("term_conditions", data?.term_conditions);
            setValue("vendors", vendors);
            data?.items.map((item, index) => {
              setValue(`items[${index}].id`, item?.id)
              setValue(`items[${index}].required_by`, item.required_by);
              setValue(`items[${index}].quantity`, item.stock_quantity);
              setValue(`items[${index}].type`, item?.reference_section);
              setValue(`items[${index}].target_warehouse_id`, item.target_warehouse_information);
              setValue(`items[${index}].product_id`, item?.product_id);
              setValue(`items[${index}].material_request_id`, item?.material_request_id);
              setValue(`items[${index}].material_request_item_id`, item?.material_request_item_id)
              // setValue(`items[${index}].reference_section`, item?.reference_section);
              setValue(`items[${index}].price`, item?.price),
              setValue(`items[${index}].code`, item?.code || data?.code || ""),
              setValue(`items[${index}].reference_code`, item?.material_request_id ? item?.material_reqeust_information?.code : "");
              setValue(`items[${index}].reference_section`, item?.material_request_id
                  ? "Material Request Product"
                  : "Product");
              
              const matchedUOM = item?.unit_types.find(
                  (unit) => unit?.unit_type_id === item?.unit_of_measure_id
                );
                setValue(`items[${index}].unit_of_measure_id`, matchedUOM);
                setValue(`items[${index}].item_code`, 
                  {
                    buying_price: item?.buying_price || "",
                    id: item?.product_code || "",
                    product_code: item?.product_code || "",
                    product_id: item?.product_id || "",
                    product_name: item?.product_name || "",
                    unit_type: item?.unit_type || "",
                    unit_type_id: item?.unit_type_id || "",
                    unit_types : item?.unit_types || [],
                  }
                );
            })
          }
        })
    } else if (state?.material_id) {
      dispatch(GetSingleMaterialRequest(state?.material_id)).unwrap().then(({ data }) => {
        if (data?.success) {
          // dispatch(handleCreateRFQFromMR(data?.data));
          // setValue("business_unit_id", data?.data?.business_unit_information);
          // setValue("required_by", data?.data?.required_by || "")
          // data?.data?.map((item, index) => {
          //   setValue("required_by", item?.required_by || "")
          //   setValue(`items[${index}].id`, item?.id)
          //   setValue(`items[${index}].required_by`, item.required_by);
          //   setValue(`items[${index}].quantity`, item.stock_quantity);
          //   setValue(`items[${index}].type`, item?.reference_section);
          //   setValue(`items[${index}].target_warehouse_id`, item.target_warehouse_information);
          //   setValue(`items[${index}].product_id`, item?.product_id);
          //   setValue(`items[${index}].material_request_id`, item?.material_id || "");
          //   setValue(`items[${index}].material_request_item_id`, item?.id || "")
          //   setValue(`items[${index}].reference_section`, item?.reference_section);
          //   setValue(`items[${index}].price`, item?.price);
          //   const matchedUOM = item?.unit_types.find(
          //     (unit) => unit?.unit_type_id === item?.unit_of_measure_id
          //   );
          //   setValue(`items[${index}].unit_of_measure_id`, matchedUOM);
          //   setValue(`items[${index}].item_code`, 
          //     {
          //       buying_price: item?.buying_price || "",
          //       id: item?.product_code || "",
          //       product_code: item?.product_code || "",
          //       product_id: item?.product_id || "",
          //       product_name: item?.product_name || "",
          //       unit_type: item?.unit_type || "",
          //       unit_type_id: item?.unit_type_id || "",
          //       unit_types : item?.unit_types || [],
          //     }
          //   );
          // })
           data?.data.map((item, index) => {
              setValue(`items[${index}].id`, item?.id)
              setValue(`items[${index}].required_by`, item.required_by);
              setValue(`items[${index}].quantity`, item.stock_quantity);
              setValue(`items[${index}].type`, item?.reference_section);
              setValue(`items[${index}].target_warehouse_id`, item.target_warehouse_information);
              setValue(`items[${index}].product_id`, item?.product_id);
              setValue(`items[${index}].material_request_id`, item?.material_request_id);
              setValue(`items[${index}].material_request_item_id`, item?.material_request_item_id)
              setValue(`items[${index}].price`, item?.price),
              setValue(`items[${index}].code`, item?.code || ""),
              setValue(`items[${index}].reference_code`, item?.material_request_id ? item?.material_reqeust_information?.code : "");
              setValue(`items[${index}].reference_section`, item?.material_request_id
                  ? "Material Request Product"
                  : "Product");
              
              const matchedUOM = item?.unit_types.find(
                  (unit) => unit?.unit_type_id === item?.unit_of_measure_id
                );
                setValue(`items[${index}].unit_of_measure_id`, matchedUOM);
                setValue(`items[${index}].item_code`, 
                  {
                    buying_price: item?.buying_price || "",
                    id: item?.product_code || "",
                    product_code: item?.product_code || "",
                    product_id: item?.product_id || "",
                    product_name: item?.product_name || "",
                    unit_type: item?.unit_type || "",
                    unit_type_id: item?.unit_type_id || "",
                    unit_types : item?.unit_types || [],
                  }
                );
            })
        }
      })
      navigate(location.pathname, { replace: true });
    } else {

      reset();
      dispatch(handleClearAdded())
    }
  }, [id]);

  useEffect(() => {
    if (!id && productsMaterialAdded.length > 0) {
      productsMaterialAdded?.forEach((item) => {
      append({
        id: item?.id || "",
        product_id: item?.product_id || "",
        reference_code: item?.material_request_id ? item?.material_reqeust_information?.code : "",
        reference_section: item?.material_request_id
            ? "Material Request Product"
            : "Product",
        // reference_code: item?.reference_code || "",
        // reference_section: item?.reference_section || item?.type || "",
        material_request_id: item?.material_id || item?.material_request_id || "",
        material_request_item_id: item?.material_request_item_id || item?.id || "",
        required_by: item?.required_by || "",
        quantity: item?.stock_quantity || 0,
        target_warehouse_id: item?.target_warehouse_information || "",
        unit_of_measure_id: item?.unit_types.find(u => u.unit_type_id === item?.unit_of_measure_id) || null,
        price: item?.price || 0,
        code: item?.code || 0,
        
        item_code: {
          buying_price: item?.buying_price || "",
          id: item?.product_code || "",
          product_code: item?.product_code || "",
          product_id: item?.product_id || "",
          product_name: item?.product_name || "",
          unit_type: item?.unit_type || "",
          unit_type_id: item?.unit_type_id || "",
          unit_types : item?.unit_types || [],
        },
      });
      });
    }
  }, [productsMaterialAdded])

  useEffect(() => {
        dispatch(GetFilterProduct({ search: '' })).then((res) => {
          if(res?.payload?.data?.success) {
            
          }
        });
         if (userData?.id) {
              dispatch(GetReportBUApi(userData?.id))
                .unwrap()
                .then(({ data: { data } }) => {
                  var buId = data?.length > 0 ? data[0]?.id : '';
                  setValue('business_unit_id', buId && data[0]);
                
                });
             
            }
  }, []);

  //  useEffect(() => {
  //     if (!id) {
  //       const items = watch("items");
  //       if (watch("required_by")) {
  //         items.forEach((_, index) => {
  //           setValue(`items.${index}.required_by`, watch("required_by"))
  //         })
  //       }
  //     }
  //   }, [fields, watch("items"), watch("required_by"), ])

  const handleAddNewItems = () => {
     setIsDraft(true)
    const requiredBy = watch("required_by");
    // const targetWarehouse = watch("set_target_warehouse");
    append({
      id: Date.now(),
      product_id: "",
      reference_section: 'Product',
      reference_code: "",
      material_request_id: "",
      material_request_item_id: "",
      required_by: requiredBy || '',
      quantity: 1,
      target_warehouse_id: '',
      unit_of_measure_id: "",
      price: "",
      isNew: true,
    });
  };

  const handleAddUpdate = (data) => {
    const businessUnitId = watch("business_unit_id"); // Get business unit ID
    if (!businessUnitId) {
      toast.warn("Please, select a business unit first.");
      return;
    }
    if (suppliersAdded.length === 0) {
      toast.warning("Please , Add  at least one of vendors")
      return;
    }

    if (watch('items').length === 0) {
      toast.warning("Add  at least one of items")
      return;
    }

    const checkForErrors = () => {
    // Validate inner table fields
    const items = watch('items'); // Get the items array from the form
    for (let i = 0; i < items.length; i++) {
      const { quantity, unit_of_measure_id, required_by, target_warehouse_id, price } = items[i];
      const missingField =
      !target_warehouse_id ? 'Target Warehouse' :
        !unit_of_measure_id ? 'Unit of Measure' :
          !required_by ? 'Required By Date' :
            !quantity ? 'Quantity' :
              !price ? 'Rate' :
                null;

      if (missingField) {
        toast.warn(`Item ${i + 1}: ${missingField} is required.`);
        return true;
      }
    }

    return false;
  };

    // Check for errors and return if any are found
    if (checkForErrors()) {
      return;
    }

    const obj = {
      id,
      body: {
        id: id || "",
        create_date: moment(new Date()).format('DD-MM-YYYY'),
        create_time: moment(new Date()).format('HH:mm:ss'),
        request_date: moment(watch(`date`)).format('DD-MM-YYYY') || '',
        business_unit_id: watch("business_unit_id")?.id,
        required_by: watch(`required_by`) ? moment(watch(`required_by`)).format('DD-MM-YYYY') : '',
        vendors: watch("vendors"),
        comment: data?.comment ?? "",
        term_conditions: watch('term_conditions') || "",
        status: isDraft ? "Draft" : "Approved",
        ...(id && { activity_log: activityLogs ?? "" }),
        items: watch("items").map((item, index) => {
         return({
          id: id && !item.isNew ? !productsMaterialAdded[index]?.new_item_added ? (item?.id || productsMaterialAdded[index]?.id): "" : "",
          product_id: item?.item_code?.product_id || "",
          // product_id: item?.product_id ? item?.product_id :
          //   (productsMaterialAdded[index]?.type === "Product"
          //     // ? productsMaterialAdded[index]?.id
          //     ? productsMaterialAdded[index]?.product_id
          //     : productsMaterialAdded[index]?.product_id),
          material_request_id: item?.material_request_id || productsMaterialAdded[index]?.material_id || productsMaterialAdded[index]?.material_request_id || "",
          material_request_item_id: item?.material_request_item_id ? item?.material_request_item_id : productsMaterialAdded[index]?.type === "Material Request Product" 
          ? (productsMaterialAdded[index]?.material_request_item_id || productsMaterialAdded[index]?.id) : "",
          // reference_section: item?.type || productsMaterialAdded[index].type,
          required_by: item?.required_by ? moment(item?.required_by).format("DD-MM-YYYY") ?? moment(watch(`items[${index}].required_by`)).format('DD-MM-YYYY') : "",
          target_warehouse_id: item?.target_warehouse_id?.id ?? watch(`items[${index}].target_warehouse_id`)?.id,
          unit_of_measure_id: item.unit_of_measure_id?.unit_type_id ?? watch(`items[${index}].unit_of_measure_id`)?.unit_type_id,
          price: Number(item?.price || 0),
          stock_quantity : Number(item?.quantity || 0),
          conversion: Number(item?.unit_of_measure_id?.number || 0),
          quantity: Number(item?.quantity || 0) * Number(item?.unit_of_measure_id?.number || 0) || 0,
        })})
      },

    };

    dispatch(id ? UpdateRequestQuotation(obj) : CreateRequestquotation(obj.body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(handleClearAdded())
          handleStatus(isDraft ? "Draft" : "Approved")
          if (isDraft) {
            navigate(`/buying/request-for-quotation/${data?.id}`);
            setIsDraft(false)
            setValue('comment', "");
            // dispatch(ViewSingleDraftRequestQuotation(data?.id)).unwrap().then(({ data }) => {
            //   if (data?.success) {
            //     setIsDraft(false)
            //   }
            // })
          } else {
            setValue('comment', "");
            navigate(`/buying/request-for-quotation-view/${data?.id}`);
            dispatch(ViewSingleDraftRequestQuotation(data?.id))
          }
        }
      })
  };

  console.log(watch(),"watch");  
  // console.log(productsMaterialAdded,"productsMaterialAdded");  
  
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
            label={t('business_unit')}
            list={logedinBusinessunitList}
            disabled={isViewOnly}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('business_unit_id') || ''}
            disableClearable={true}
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
          <CustomDatePicker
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
          <CustomDatePicker
            name="required_by"
            label={t('Required Date')}
            disabled={isViewOnly}
            selected={watch("required_by")}
            onChange={newValue => {
              setValue("required_by", newValue);
              // const items = watch("items");
              // items.forEach((_, index) => {
              //   setValue(`items.${index}.required_by`, newValue)
              // })
              if (newValue) {
                const items = watch("items");
                items.forEach((_, index) => {
                  setValue(`items.${index}.required_by`, watch(`items.${index}.required_by`) ? watch(`items.${index}.required_by`) : newValue)
                })
              }
              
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

          <SupliersTable isViewOnly={isViewOnly} setIsDraft={setIsDraft} setValue={setValue} tableData={suppliersAdded} />
          {!isViewOnly && <Box sx={{ mt: 2, ml: -1 }} >
            <MuiSubmitBtn
              text="Row"
              variant="text"
              type="button"
              width="7rem"
              height="2.3rem"
              startIcon={<Add />}
              onClick={() => setOpenSuppliesModal(true)}
            /></Box>}
          {/* {!isViewOnly && <Button onClick={() => setOpenSuppliesModal(true)} size="small" sx={{ mt: 1 }} variant="outlined" startIcon={<Add />} >
            Add Row
          </Button>} */}
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
          <ProductMaterialTable 
            isViewOnly={isViewOnly} 
            setIsDraft={setIsDraft} 
            remove={remove} 
            errors={errors} 
            setValue={setValue} 
            register={register} 
            control={control} 
            watch={watch} 
            // tableData={watch("business_unit_id") ? watch('items') : []}
            tableData={watch('items') || []}
            productList={productList}
          />
          {!isViewOnly && <Box sx={{ mt: 2, ml: -1 }} >
            <MuiSubmitBtn
              text="Row"
              variant="text"
              type="button"
              width="7rem"
              height="2.3rem"
              startIcon={<Add />}
              onClick={handleAddNewItems}
              // disabled={!watch("business_unit_id")}
            />
            <MuiSubmitBtn
              text="Add Material Request"
              variant="text"
              type="button"
              // width="7rem"
              height="2.3rem"
              startIcon={<Add />}
              onClick={() => {
                setOpenProductMaterialModal(true);
                setIsDraft(true);
              }}
              // disabled={!watch("business_unit_id")}
            />
            </Box>}
          {/* {!isViewOnly && <Button size="small" variant='outlined' sx={{ mt: 1 }} startIcon={<Add />} onClick={handleAddNewItems}>
            Add New
          </Button>} */}
        </Grid>
        <AddProductMaterialRequest
          watch={watch}
          setIsDraft={setIsDraft}
          setOpenProductMaterialModal={setOpenProductMaterialModal}
          setValue={setValue}
          open={openProductMaterialModal}
          title={"Add Items"}
        />

        {!isViewOnly && <Grid item xs={12} textAlign="right">
          <Button
            type="submit"
            sx={{ textTransform: 'capitalize' }}
            variant="contained"
          >
            {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
          </Button>
        </Grid>}
        <Grid item xs={12}>
          <TermsAndConditionsDropdown
            readOnly={isViewOnly}
            inputValue={watch('term_conditions')}
            handleChange={(val) => {
              setValue('term_conditions', val);
              // setIsDraft(true)
              // dispatch(handleCashInvoiceStatus(true));
            }}
          />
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
      <AddSupliersItem setIsDraft={setIsDraft} open={openSuppliesModal} isViewOnly={isViewOnly} close={() => setOpenSuppliesModal(false)} title="Vendors" />


    </>
  );
};

export default RequestQuotationDetails;
