import React, { useEffect, useState } from 'react';
import { AccordionDetails, AccordionSummary, Box, Button, Grid } from '@mui/material';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import { useForm, useFieldArray } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useSelector } from 'react-redux';
import { AddProductRequestForQoutationVendorQuotation, CreateVendorQoutation, GetAllVendors, UpdateVendorQoutation, ViewVendorQoutation } from '../config/VendorQoutationApi';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok';
import { getToday } from 'src/constants/helper';
import ProductMaterialRequestQoutationTable from './ProductMaterialRequestQoutationTable';
import { Add } from '@mui/icons-material';
import AddProductMaterialRequestQoutation from './AddProductMaterialRequestQoutation';
import { toast } from 'react-toastify';
import moment from 'moment';
import CalculationItems from './CalculationItems';
import { ClearItems, handleAddProductVendorQoutation, handleVendorQoutationActivityLogs } from '../config/VendorQoutationSlice';
import VendorQoutationLogs from './VendorQoutationLogs';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetWarehouseWithBusinessUnit } from 'src/features/Inventory/pages/warehouse/configs/InventoryWhereHouseApi'
import { GetFilterProduct } from 'src/features/Inventory/pages/services/stock-entry/config/StockApi.js';
import TermsAndConditionsDropdown from 'src/components/ui/TermsAndConditionsDropdown';
import { getDiscountAmount, getFixedAmount, getGrossAmount } from 'src/constants/helper';
import { fNumber } from 'src/utils/formatNumber';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { GetSingleMaterialRequest } from '../../request-quotation/config/RequestQuotationApi';

const VendorRequestDetails = ({ isViewOnly }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const { id } = useParams();
  const { state } = useLocation();

  const { allVendors, productMaterialRequestQoutationVendor, updatedItem, activityLogs } = useSelector(state => state.VendorQoutationSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { wareHouseBusinessUnit } = useSelector(state => state.InventoryWhereHouseSlice);
  const { productList } = useSelector((state) => state.StockSlice);  
  const { userData } = useSelector((state) => state.AuthSlice);

  const [isDraft, setIsDraft] = useState(false);
  const [openNewItemModal, setOpenNewItemModal] = useState(false);

  const { handleSubmit, control, setValue, watch, formState: { errors } } = useForm({
    defaultValues: {
      code: 'code',
      date: getToday(),
      vendor_id: '',
      business_unit_id: '',
      valid_till: '',
      quantity: "",
      gross_amount: "",
      discount_amount: "",
      net_before_vat: "",
      vat_amount: "",
      net_amount: "",
      comment: '',
      term_conditions: "",
      items: []
    },
  });

  const { fields, append, remove } = useFieldArray({
      control,
      name: 'items',
  });

  useEffect(() => {
    if (watch("business_unit_id")?.id) {
      const body = { search: '' }
      dispatch(GetAllVendors(body));
      dispatch(GetWarehouseWithBusinessUnit(watch("business_unit_id")?.id))       
    }
  }, [watch("business_unit_id")])

  useEffect(() => {
    dispatch(GetFilterProduct({ search: '' })).then((res) => {
      if(res?.payload?.data?.success) {
        
      }
    });
    if (id) {
      dispatch(ViewVendorQoutation(id)).unwrap().then(({ data }) => {
        if (data?.success) {
          setValue("business_unit_id", data?.data?.business_unit_information);
          setValue("vendor_id", data?.data?.vendor_information);
          setValue("date", data?.data?.create_date);
          setValue("valid_till", data?.data?.valid_till);
          setValue("discount_amount", data?.data?.discount_amount);
          setValue("quantity", data?.data?.quantity);
          setValue("gross_amount", data?.data?.gross_amount);
          setValue("net_before_vat", data?.data?.net_before_vat);
          setValue("vat_amount", data?.data?.vat_amount);
          setValue("net_amount", data?.data?.net_amount);
          setValue("term_conditions", data?.data?.term_conditions || "");
          data?.data?.items.map((item, index) => {
              setValue(`items[${index}].id`, item?.id)
              setValue(`items[${index}].item_id`, item?.id)
              setValue(`items[${index}].product_id`, item?.product_id);
              setValue(`items[${index}].product_name`, item?.product_name);
              setValue(`items[${index}].product_code`, item?.product_code);
              setValue(`items[${index}].code`, data?.data?.code);
              setValue(`items[${index}].reference_id`, item?.reference_id);
              setValue(`items[${index}].reference_item_id`, item?.reference_item_id);
              setValue(`items[${index}].reference_section`, item?.reference_section);
              setValue(`items[${index}].price`, item?.price);
              setValue(`items[${index}].quantity`, item?.stock_quantity);
              setValue(`items[${index}].gross_amount`, item?.gross_amount);
              setValue(`items[${index}].discount`, item?.discount);
              setValue(`items[${index}].discount_amount`, item?.discount_amount);
              setValue(`items[${index}].vat`, item?.vat);
              setValue(`items[${index}].discount_type`, item?.discount_type);
              setValue(`items[${index}].net_before_vat`, item?.net_before_vat);
              setValue(`items[${index}].vat_amount`, item?.vat_amount);
              setValue(`items[${index}].tax_id`, item?.tax_id);
              setValue(`items[${index}].net_amount`, item?.net_amount);
              setValue(`items[${index}].cost_center_id`, item?.cost_center_id);

              setValue(`items[${index}].target_warehouse_id`, item?.target_warehouse_information);
              setValue(`items[${index}].material_request_id`, item?.material_request_id || "");
              setValue(`items[${index}].material_request_item_id`, item?.material_request_item_id || "")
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
            if (data?.data?.length > 0) {
               data?.data.forEach((item) => {
              // Find the matching product
              const matchedProduct = productList.find(p => p.id === item.product_id);
              const vat = matchedProduct?.tax_information?.precentage || 0;
              const tax_id = matchedProduct?.tax_information?.id || "";

              const price = item?.price || 0;
              const quantity = item?.stock_quantity || 0;
              const gross_amount = getGrossAmount(quantity, price);

              const discount = item?.discount || 0;
              const discount_amount = item?.discount_amount || 0;
              const discount_type = item?.discount_type || '%';

              const net_before_vat =
                discount_type === '%'
                  ? discount === 0 || discount_amount === 0
                    ? gross_amount
                    : getFixedAmount(gross_amount - (gross_amount * discount) / 100)
                  : getFixedAmount(gross_amount - discount_amount);

              const vat_amount = getFixedAmount((net_before_vat * vat) / 100);
              const net_amount = getFixedAmount(net_before_vat + vat_amount);

              append({
                id: item?.id || "",
                item_id: item?.id || "",
                product_id: item?.product_id || "",
                product_name: item?.product_name || "",
                product_code: item?.product_code || "-",
                code: item?.code || "-",
                reference_id: item?.material_id ? item?.material_id : item?.quotation_request_id ? item?.quotation_request_id : "",
                reference_item_id: '',
                reference_code: item?.code || "",
                reference_section: item?.material_id
                  ? "Material Request Product"
                  : item?.quotation_request_id
                  ? "Request For Quotation"
                  : "Product",
                price,
                quantity,
                gross_amount,
                discount,
                discount_amount,
                vat,
                discount_type,
                vat_amount,
                tax_id,
                net_amount,
                cost_center_id: '',
                material_id: item?.material_id || "",
                material_request_id: item?.material_request_id || "",
                material_request_item_id: item?.material_request_item_id || "",
                net_before_vat,
                target_warehouse_id: item?.target_warehouse_information || "",
                unit_of_measure_id: item?.unit_types
                  ? item?.unit_types.find(u => u.unit_type_id === item?.unit_of_measure_id)
                  : "",
                item_code: {
                  buying_price: item?.buying_price || "",
                  id: item?.product_code || "",
                  product_code: item?.product_code || "",
                  product_id: item?.product_id || "",
                  product_name: item?.product_name || "",
                  unit_type: item?.unit_type || "",
                  unit_type_id: item?.unit_type_id || "",
                  unit_types: item?.unit_types || [],
                },
                isNew: true,
              });
                });
            }
          }
        })
        navigate(location.pathname, { replace: true });
    } 
    else if (state?.quotation_id) {
          dispatch(AddProductRequestForQoutationVendorQuotation(state?.quotation_id)).unwrap().then(({ data }) => {
          if (data?.success) {
            if (data?.data?.length > 0) {
               data?.data.forEach((item) => {
              // Find the matching product
              const matchedProduct = productList.find(p => p.id === item.product_id);
              const vat = matchedProduct?.tax_information?.precentage || 0;
              const tax_id = matchedProduct?.tax_information?.id || "";

              const price = item?.price || 0;
              const quantity = item?.stock_quantity || 0;
              const gross_amount = getGrossAmount(quantity, price);

              const discount = item?.discount || 0;
              const discount_amount = item?.discount_amount || 0;
              const discount_type = item?.discount_type || '%';

              const net_before_vat =
                discount_type === '%'
                  ? discount === 0 || discount_amount === 0
                    ? gross_amount
                    : getFixedAmount(gross_amount - (gross_amount * discount) / 100)
                  : getFixedAmount(gross_amount - discount_amount);

              const vat_amount = getFixedAmount((net_before_vat * vat) / 100);
              const net_amount = getFixedAmount(net_before_vat + vat_amount);

              append({
                id: item?.id || "",
                item_id: item?.id || "",
                product_id: item?.product_id || "",
                product_name: item?.product_name || "",
                product_code: item?.product_code || "-",
                code: item?.code || "-",
                reference_id: item?.material_id ? item?.material_id : item?.quotation_request_id ? item?.quotation_request_id : "",
                reference_item_id: '',
                reference_code: item?.code || "",
                reference_section: item?.material_id
                  ? "Material Request Product"
                  : item?.quotation_request_id
                  ? "Request For Quotation"
                  : "Product",
                price,
                quantity,
                gross_amount,
                discount,
                discount_amount,
                vat,
                discount_type,
                vat_amount,
                tax_id,
                net_amount,
                cost_center_id: '',
                material_id: item?.material_id || "",
                material_request_id: item?.material_request_id || "",
                material_request_item_id: item?.material_request_item_id || "",
                net_before_vat,
                target_warehouse_id: item?.target_warehouse_information || "",
                unit_of_measure_id: item?.unit_types
                  ? item?.unit_types.find(u => u.unit_type_id === item?.unit_of_measure_id)
                  : "",
                item_code: {
                  buying_price: item?.buying_price || "",
                  id: item?.product_code || "",
                  product_code: item?.product_code || "",
                  product_id: item?.product_id || "",
                  product_name: item?.product_name || "",
                  unit_type: item?.unit_type || "",
                  unit_type_id: item?.unit_type_id || "",
                  unit_types: item?.unit_types || [],
                },
                isNew: true,
              });
                });
            }
          }
        })
        navigate(location.pathname, { replace: true });
    } 
   
  }, [id])

  useEffect(() => {
    // if (!id && productMaterialRequestQoutationVendor.length > 0) {
    if (productMaterialRequestQoutationVendor.length > 0) {
      productMaterialRequestQoutationVendor.forEach((item) => {
        // Find the matching product
        const matchedProduct = productList.find(p => p.id === item.product_id);
        const vat = matchedProduct?.tax_information?.precentage || 0;
        const tax_id = matchedProduct?.tax_information?.id || "";

        const price = item?.price || 0;
        const quantity = item?.stock_quantity || 0;
        const gross_amount = getGrossAmount(quantity, price);

        const discount = item?.discount || 0;
        const discount_amount = item?.discount_amount || 0;
        const discount_type = item?.discount_type || '%';

        const net_before_vat =
          discount_type === '%'
            ? discount === 0 || discount_amount === 0
              ? gross_amount
              : getFixedAmount(gross_amount - (gross_amount * discount) / 100)
            : getFixedAmount(gross_amount - discount_amount);

        const vat_amount = getFixedAmount((net_before_vat * vat) / 100);
        const net_amount = getFixedAmount(net_before_vat + vat_amount);

        append({
          id: item?.id || "",
          item_id: item?.id || "",
          product_id: item?.product_id || "",
          product_name: item?.product_name || "",
          product_code: item?.product_code || "-",
          code: item?.code || "-",
          reference_id: item?.material_id ? item?.material_id : item?.quotation_request_id ? item?.quotation_request_id : "",
          reference_item_id: '',
          reference_code: item?.code || "",
          reference_section: item?.material_id
            ? "Material Request Product"
            : item?.quotation_request_id
            ? "Request For Quotation"
            : "Product",
          price,
          quantity,
          gross_amount,
          discount,
          discount_amount,
          vat,
          discount_type,
          vat_amount,
          tax_id,
          net_amount,
          cost_center_id: '',
          material_id: item?.material_id || "",
          material_request_id: item?.material_request_id || "",
          material_request_item_id: item?.material_request_item_id || "",
          net_before_vat,
          target_warehouse_id: item?.target_warehouse_information || "",
          unit_of_measure_id: item?.unit_types
            ? item?.unit_types.find(u => u.unit_type_id === item?.unit_of_measure_id)
            : "",
          item_code: {
            buying_price: item?.buying_price || "",
            id: item?.product_code || "",
            product_code: item?.product_code || "",
            product_id: item?.product_id || "",
            product_name: item?.product_name || "",
            unit_type: item?.unit_type || "",
            unit_type_id: item?.unit_type_id || "",
            unit_types: item?.unit_types || [],
          },
          isNew: true,
        });
      });
    }
  }, [productMaterialRequestQoutationVendor]);

  const handleAddUpdate = () => {
    const items = watch('items') || [];
    if (!watch('valid_till')) {
      toast.warning("Please, add valid till date");
      return;
    }

    if (items.length === 0) {
      toast.warning("Please, add some item first");
      return;
    }

    const checkForErrors = () => {
      // Validate inner table fields
      const items = watch('items'); // Get the items array from the form
      for (let i = 0; i < items.length; i++) {
        const { quantity, unit_of_measure_id, item_code ,target_warehouse_id, price } = items[i];
        const missingField =
        !target_warehouse_id ? 'Target Warehouse' :
          !item_code ? 'Item Code' :
            !unit_of_measure_id ? 'Unit of Measure' :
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

    const formattedItems = items.map((item) => {
      const uom = item.unit_of_measure_id;
      return {
        id: id && !item.isNew ? item?.id : "",
        product_id: item?.product_id || item?.item_code?.product_id || "",
        reference_id: item?.reference_id || "",
        material_request_id: item?.material_request_id || "",
        material_request_item_id: item?.material_request_item_id || "",
        reference_item_id: item?.reference_item_id || item?.material_request_item_id || "",
        reference_section: item?.reference_section || "Product",
        unit_of_measure_id: uom?.unit_type_id || "",
        target_warehouse_id: item?.target_warehouse_id?.id || "",
        price: Number(item?.price || 0),
        stock_quantity: Number(item?.quantity || 0),
        conversion: Number(uom?.number || 1),
        quantity: Number(item?.quantity || 0) * Number(uom?.number || 1),
        gross_amount: Number(item?.gross_amount || 0),
        discount: Number(item?.discount || 0),
        discount_amount: Number(item?.discount_amount || 0),
        discount_type: item?.discount_type || "%",
        net_before_vat: Number(item?.net_before_vat || 0),
        vat: Number(item?.vat || 0),
        vat_amount: Number(item?.vat_amount || 0),
        tax_id: item?.tax_id || "",
        net_amount: Number(item?.net_amount || 0),
        cost_center_id: item?.cost_center_id || "",
      };
    });

    const obj = {
      id: id || "",
      create_date: watch("date") ? moment(watch("date")).format("DD-MM-YYYY") : "",
      create_time: moment(new Date()).format("HH:mm"),
      valid_till: watch("valid_till") ? moment(watch("valid_till")).format("DD-MM-YYYY") : "",
      business_unit_id: watch("business_unit_id")?.id,
      vendor_id: watch("vendor_id")?.id || "",
      quantity: watch("quantity") || 0,
      gross_amount: watch("gross_amount") || 0,
      discount_amount: watch("discount_amount") || 0,
      net_before_vat: watch("net_before_vat") || 0,
      vat_amount: watch("vat_amount") || 0,
      net_amount: watch("net_amount") || 0,
      comment: watch("comment") || "",
      term_conditions: watch("term_conditions") || "",
      status: isDraft ? "Draft" : "Approved",
      ...(id && { activity_log: activityLogs ?? "" }),
      items: formattedItems,
    };

    dispatch(id ? UpdateVendorQoutation(obj) : CreateVendorQoutation(obj)).unwrap().then(({ data }) => {
      if (data?.success) {
        dispatch(ClearItems());
        if (isDraft) {
          navigate(`/buying/vendor-quotations/${data?.id}`);
          setIsDraft(false);
          setValue('comment', "");
          // dispatch(ViewVendorQoutation(data?.id)).unwrap().then(({ data }) => {
          //   if (data?.success) {
          //     setIsDraft(false);
          //     setValue('comment', "");
          //   }
          // });
        } else {
          setValue('comment', "");
          navigate(`/buying/vendor-quotations-view/${data?.id}`);
          dispatch(ViewVendorQoutation(data?.id));
        }
      }
    });
  };

  const handleAddNewItem = () => {
    if (!watch("business_unit_id")) {
      toast.warning("Please , select a Business unit first")
    } else if (!watch("vendor_id")) {
      toast.warning("Please , select the vendor first ")
    } else {
      setOpenNewItemModal(true)
    }
  }

  const handleAddRow = () => {
     setIsDraft(true)
     append({
      id: Date.now(),
      item_id: "",
      product_id: "",
      product_name: "",
      code: "",
      reference_id: '',
      reference_item_id: '',
      reference_section: 'Product',
      unit_of_measure_id: "",
      target_warehouse_id: '',
      price: "",
      quantity: 1,
      gross_amount: "",
      discount: 0,
      discount_amount: 0,
      vat:  0,
      discount_type: '%',
      net_before_vat: "",
      vat_amount: "",
      tax_id: "",
      net_amount: "",
      cost_center_id: '',
      material_request_id: "",
      material_request_item_id: "",
      isNew: true,
    });
  };

  console.log(watch(),"watch");
  console.log(productMaterialRequestQoutationVendor,"productMaterialRequestQoutationVendor");
  
  return (
    <>
      <Grid
        container
        spacing={2}
        marginBottom
        component={'form'}
        noValidate
        onSubmit={handleSubmit((data) => handleAddUpdate())}
      >
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="business_unit_id"
            label={t('Business Unit')}
            list={logedinBusinessunitList}
            disabled={isViewOnly}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('business_unit_id') || ''}
            changehandler={(newValue) => {
              setValue('business_unit_id', newValue)
              setIsDraft(true);
              if (id) {
                dispatch(handleVendorQoutationActivityLogs({
                  check: "addUpdate",
                  id: "Businees Unit",
                  newLog: newValue?.name,
                  updatedBy: userData?.name,
                  prevValue: updatedItem?.business_unit_information?.name
                }))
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
          <MuiAutoComplete
            size="small"
            name="vendor_id"
            label={t("Vendors")}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            disableClearable={true}

            list={allVendors || []}
            disabled={!watch("business_unit_id")?.id || isViewOnly}
            value={watch("vendor_id")?.id || ""}
            changehandler={newValue => {
              setValue("vendor_id", newValue);
              setIsDraft(true);
              if (id) {
                dispatch(
                  handleVendorQoutationActivityLogs({
                    check: "addUpdate",
                    id: "Vendors",
                    newLog: newValue?.name,
                    updatedBy: userData?.name,
                    prevValue: updatedItem?.vendor_information?.name,
                  })
                )
              }
            }}
            getOptionLabel={option => option?.name || ""}
            isRequired={true}
            control={control}
            rules={{
              required: true
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          {/* <CustomDatePicker
            name="date"
            label={t('Date')}
            inputFormat="dd-MM-yyyy"
            control={control}
            disabled={isViewOnly}

            onChange={newValue => {
              setValue("date", newValue);
              setIsDraft(true);
              if (id) {
                dispatch(
                  handleVendorQoutationActivityLogs({
                    check: "addUpdate",
                    id: "Date",
                    newLog: moment(newValue).format("DD-MM-YYYY"),
                    updatedBy: userData?.name,
                    prevValue: updatedItem?.create_date
                  })
                )
              }
            }}
            isRequired={true}
            rules={{
              required: true,
            }}
          /> */}
          <CustomDatePicker
              name="date"
              label={t("Date")}
              inputFormat="dd-MM-yyyy"
              selected={watch("date") || ""}
              disabled={isViewOnly}
              onChange={newValue => {
                  setValue("date", newValue);
                  setIsDraft(true)
                  if (id) {
                    dispatch(
                      handleVendorQoutationActivityLogs({
                        check: "addUpdate",
                        id: "Date",
                        newLog: moment(newValue).format("DD-MM-YYYY"),
                        updatedBy: userData?.name,
                        prevValue: updatedItem?.create_date
                      })
                    )
                  }
                  
              }}
              control={control}
              isRequired={false}
              rules={{
                  required: false
              }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          {/* <CustomDatePickerFrmHok
            name="valid_till"
            label={t('Valid Till')}
            errors={errors}
            disabled={isViewOnly}
            inputFormat="dd-MM-yyyy"
            onChange={newValue => {
              setValue("valid_till", newValue);
              setIsDraft(true);
              if (id) {
                dispatch(
                  handleVendorQoutationActivityLogs({
                    check: "addUpdate",
                    id: "Valid Till",
                    newLog: moment(newValue).format("DD-MM-YYYY"),
                    updatedBy: userData?.name,
                    prevValue: updatedItem?.valid_till
                  })
                )
              }
            }}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          /> */}
          <CustomDatePicker
              name="valid_till"
              label={t("Valid Till")}
              inputFormat="dd-MM-yyyy"
              selected={watch("valid_till") || ""}
              disabled={isViewOnly}
              onChange={newValue => {
                  setValue("valid_till", newValue);
                  setIsDraft(true)
                  if (id) {
                    dispatch(
                      handleVendorQoutationActivityLogs({
                        check: "addUpdate",
                        id: "Valid Till",
                        newLog: moment(newValue).format("DD-MM-YYYY"),
                        updatedBy: userData?.name,
                        prevValue: updatedItem?.valid_till
                      })
                    )
                  }
              }}
              control={control}
              isRequired={true}
              rules={{
                  required: true
              }}
          />
        </Grid>

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
          <ProductMaterialRequestQoutationTable 
            setIsDraft={setIsDraft} 
            isViewOnly={isViewOnly} 
            wareHouseBusinessUnit={wareHouseBusinessUnit || []}
            control={control}
            productList={productList}
            tableData={watch('items') || []}
            remove={remove}
            setValue={setValue}
            watch={watch} 
          />
          {!isViewOnly && <Box sx={{ mt: 2, ml: -1 }} >
            <MuiSubmitBtn
              disabled={!watch("business_unit_id")}
              text="Row"
              variant="text"
              type="button"
              width="7rem"
              marginLeft={0}
              height="2.3rem"
              startIcon={<Add />}
              onClick={handleAddRow}
            />
            <MuiSubmitBtn
              text="Item"
              variant="text"
              type="button"
              width="7rem"
              marginLeft={0}
              height="2.3rem"
              startIcon={<Add />}
              onClick={handleAddNewItem}
            />
          </Box>}

        </Grid>

        <CalculationItems watch={watch} setValue={setValue} isViewOnly={isViewOnly} />
        <AddProductMaterialRequestQoutation open={openNewItemModal} setIsDraft={setIsDraft} watch={watch} setOpenNewItemModal={setOpenNewItemModal} title="Add New Items" />

        <Grid item xs={12} textAlign="right">
          {!isViewOnly && <Button
            type="submit"
            sx={{ textTransform: 'capitalize' }}
            variant="contained"
          >
            {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
          </Button>}
        </Grid>
        <Grid item xs={12}>
            <TermsAndConditionsDropdown
              readOnly={isViewOnly}
              inputValue={watch('term_conditions')}
              handleChange={(val) => {
                setValue('term_conditions', val);
                setIsDraft(true)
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
                  setIsDraft(true);
                  if (id) {
                    dispatch(
                      handleVendorQoutationActivityLogs({
                        check: "addUpdate",
                        id: "Comment",
                        newLogs: newValue,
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
              {id && updatedItem?.log && updatedItem?.log?.length > 0 && <Box mt={2} >
                <VendorQoutationLogs logsData={updatedItem?.log} />
              </Box>}
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
    </>
  );
};

export default VendorRequestDetails;
