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
import { getToday } from 'src/constants/helper';
import { useSelector } from 'react-redux';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { Add } from '@mui/icons-material';
import ProductMaterialRequestVendorQoutationTable from './ProductMaterialRequestVendorQoutationTable';
import AddProductMaterialRequestVendoeQoutation from './AddProductMaterialRequestVendoeQoutation';
import { toast } from 'react-toastify';
import { AddPurchaseOrder, AddVendorQoutationItemPurchaseOrder, GetAllVendors, UpdatePurchaseOrder, ViewPurchaseOrder } from '../config/PurchaseOrderApi';
import CalculationPurchaseOrderItems from './CalculationPurchaseOrderItems';
import moment from 'moment';
import { handlePurchaseOrderActivityLogs } from '../config/PurchaseOrderSlice';
import PurchaseOrderslogs from './PurchaseOrderslogs';
import { handleVendorQoutationActivityLogs } from '../../vendor-quotation/config/VendorQoutationSlice';
import TermsAndConditionsDropdown from 'src/components/ui/TermsAndConditionsDropdown';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetWarehouseWithBusinessUnit } from 'src/features/Inventory/pages/warehouse/configs/InventoryWhereHouseApi'
import { GetFilterProduct } from 'src/features/Inventory/pages/services/stock-entry/config/StockApi.js';
import { getDiscountAmount, getFixedAmount, getGrossAmount } from 'src/constants/helper';
import { GetSingleMaterialRequest } from '../../request-quotation/config/RequestQuotationApi';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const PurchaseOrderDetails = ({ isViewOnly }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();

  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);
  const { allVendors, productMaterialRequestvendorQoutationData, updateItemData, activityLogs } = useSelector(state => state.PurchaseOrderSlice)
  const [isDraft, setIsDraft] = useState(false);
  const [openNewItemModal, setOpenNewItemModal] = useState(false);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { wareHouseBusinessUnit } = useSelector(state => state.InventoryWhereHouseSlice);
  const { productList } = useSelector((state) => state.StockSlice);  
  const navigate = useNavigate();
  const { id } = useParams();

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      code: 'code',
      date: getToday(),
      vendor_id: '',
      business_unit_id: '',
      required_by: '',
      quantity: "",
      gross_amount: "",
      discount_amount: "",
      net_before_vat: "",
      vat_amount: "",
      net_amount: "",
      advance_amount: 0,
      receipt_amount: 0,
      paid_amount: 0,
      paid_status: "Unpaid",
      pending_amount: 0,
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
      dispatch(GetFilterProduct({ search: '' }))     
    }
  }, [watch("business_unit_id")])


  useEffect(() => {
    if (id) {
      dispatch(ViewPurchaseOrder(id)).unwrap().then(({ data }) => {
        if (data?.success) {
          setValue("business_unit_id", data?.data?.business_unit_information);
          setValue("vendor_id", data?.data?.vendor_information);
          setValue("date", data?.data?.create_date);
          setValue("required_by", data?.data?.required_by || "");
          setValue("discount_amount", data?.data?.discount_amount);
          setValue("quantity", data?.data?.quantity);
          setValue("gross_amount", data?.data?.gross_amount);
          setValue("net_before_vat", data?.data?.net_before_vat);
          setValue("vat_amount", data?.data?.vat_amount);
          setValue("net_amount", data?.data?.net_amount);
          setValue("advance_amount", data?.data?.advance_amount);
          setValue("receipt_amount", data?.data?.receipt_amount);
          setValue("paid_amount", data?.data?.paid_amount);
          setValue("paid_status", data?.data?.paid_status);
          setValue("pending_amount", data?.data?.pending_amount);
          setValue("term_conditions", data?.data?.term_conditions || "");
          data?.data?.items.map((item, index) => {
              setValue(`items[${index}].id`, item?.id)
              setValue(`items[${index}].item_id`, item?.id)
              setValue(`items[${index}].product_id`, item?.product_id);
              setValue(`items[${index}].product_name`, item?.product_name);
              setValue(`items[${index}].product_code`, item?.product_code);
              setValue(`items[${index}].code`, data?.data?.code);
              setValue(`items[${index}].reference_code`, data?.data?.code);
              setValue(`items[${index}].reference_id`, item?.reference_id);
              setValue(`items[${index}].reference_item_id`, item?.reference_item_id);
              setValue(`items[${index}].reference_section`, item?.reference_section);
              setValue(`items[${index}].price`, item?.price);
              setValue(`items[${index}].quantity`, item?.stock_quantity || 0);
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
                      product_code: item?.product_code || "",
                      code: item?.code || "",
                      reference_id: item?.reference_id || "",
                      reference_item_id: '',
                      reference_code: item?.reference_code || "",
                      reference_section: item?.material_id
                        ? "Material Request Product"
                        : item?.reference_id
                        ? "Vendor Quotation"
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
                      material_id: item?.material_id,
                      material_request_id: item?.material_request_id,
                      material_request_item_id: item?.material_request_item_id,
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
        } else if (state?.vendor_id) {
            dispatch(AddVendorQoutationItemPurchaseOrder(state?.vendor_id)).unwrap().then(({ data }) => {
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
                      product_code: item?.product_code || "",
                      code: item?.vendor_quotation_code || "",
                      reference_id: item?.reference_id || "",
                      reference_item_id: '',
                      reference_code: item?.vendor_quotation_code || "",
                      reference_section: item?.reference_section,
                      // reference_section: item?.material_id
                      //   ? "Material Request Product"
                      //   : item?.reference_id
                      //   ? "Vendor Quotation"
                      //   : "Product",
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
                      material_id: item?.material_id,
                      material_request_id: item?.material_request_id,
                      material_request_item_id: item?.material_request_item_id,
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
    if (productMaterialRequestvendorQoutationData.length > 0) {
      productMaterialRequestvendorQoutationData.forEach((item) => {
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
          product_code: item?.product_code || "",
          code: item?.code || item?.vendor_quotation_code || "",
          reference_id: item?.row_added_id || "",
          reference_item_id: '',
          reference_code: item?.reference_code || "",
          reference_section: item?.material_id
            ? "Material Request Product"
            : item?.reference_id
            ? "Vendor Quotation"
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
          material_id: item?.material_id,
          material_request_id: item?.material_request_id,
          material_request_item_id: item?.material_request_item_id,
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
  }, [productMaterialRequestvendorQoutationData]);

  const handleAddUpdate = () => {
    // if (productMaterialRequestvendorQoutationData?.length === 0) {
    //   toast.warning("Please , add some items first")
    //   return;
    // }
    // const obj = {
    //   id: id ?? "",
    //   create_date: moment(watch("date")).format("DD-MM-YYYY") || "",
    //   create_time: moment(new Date()).format("HH:mm") || "",
    //   required_by: moment(watch("required_by")).format("DD-MM-YYYY") || "",
    //   business_unit_id: watch("business_unit_id")?.id || "",
    //   vendor_id: watch("vendor_id")?.id || "",
    //   quantity: watch("quantity") || "",
    //   gross_amount: watch("gross_amount") || "",
    //   discount_amount: watch("discount_amount") || "",
    //   net_before_vat: watch("net_before_vat") || "",
    //   vat_amount: watch("vat_amount") || "",
    //   net_amount: watch("net_amount") || "",
    //   advance_amount: watch("advance_amount") || 0,
    //   receipt_amount: watch("receipt_amount") || 0,
    //   paid_amount: watch("paid_amount") || 0,
    //   paid_status: "Unpaid",
    //   pending_amount: watch("net_amount") || 0,
    //   comment: watch("comment") || "",
    //   term_conditions: watch("term_conditions") || "",
    //   status: id ? (isDraft ? "Draft" : "Approved") : "Draft",
    //   ...(id && { activity_log: activityLogs ?? "" }),
    //   ...(!id && updateItemData?.id && { parent_order_id: updateItemData?.id ?? "" }),
    //   ...(!id && updateItemData?.id && { master_order_id: updateItemData?.amend_from_information?.master_order_id || updateItemData?.id }),
    //   items: id ? productMaterialRequestvendorQoutationData : productMaterialRequestvendorQoutationData?.map(item => ({
    //     ...item,
    //     id: ""
    //   })),
    // }

    const items = watch('items') || [];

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
      id: id ?? "",
      create_date: watch("date") ? moment(watch("date")).format("DD-MM-YYYY") : "",
      create_time: moment(new Date()).format('HH:mm:ss'),
      required_by: watch("required_by") ? moment(watch("required_by")).format("DD-MM-YYYY") : "",
      business_unit_id: watch("business_unit_id")?.id || "",
      vendor_id: watch("vendor_id")?.id || "",
      quantity: watch("quantity") || "",
      gross_amount: watch("gross_amount") || "",
      discount_amount: watch("discount_amount") || "",
      net_before_vat: watch("net_before_vat") || "",
      vat_amount: watch("vat_amount") || "",
      net_amount: watch("net_amount") || "",
      advance_amount: watch("advance_amount") || 0,
      receipt_amount: watch("receipt_amount") || 0,
      paid_amount: watch("paid_amount") || 0,
      paid_status: "Unpaid",
      pending_amount: watch("net_amount") || 0,
      comment: watch("comment") || "",
      term_conditions: watch("term_conditions") || "",
      status: id ? (isDraft ? "Draft" : "Approved") : "Draft",
      ...(id && { activity_log: activityLogs ?? "" }),
      ...(!id && updateItemData?.id && { parent_order_id: updateItemData?.id ?? "" }),
      ...(!id && updateItemData?.id && { master_order_id: updateItemData?.amend_from_information?.master_order_id || updateItemData?.id }),
      items: formattedItems,
    }


    dispatch(id ? UpdatePurchaseOrder(obj) : AddPurchaseOrder(obj)).unwrap().then(({ data }) => {
      if (data?.success) {
        if (isDraft) {
          navigate(`/buying/purchase-orders/${data?.id}`);
          setValue('comment', "");
          setIsDraft(false)
          // dispatch(ViewPurchaseOrder(data?.id)).unwrap().then(({ data }) => {
          //   if (data?.success) {
          //     setIsDraft(false)
          //   }
          // })

        } else {
          setValue('comment', "");
          navigate(`/buying/purchase-orders-view/${data?.id}`);
          dispatch(ViewPurchaseOrder(data?.id))
        }
      }
    })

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
      product_id: "",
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
      isNew: true,
    });
  };

  console.log(watch(),"watch");
  console.log(productMaterialRequestvendorQoutationData,"productMaterialRequestvendorQoutationData");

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
        <Grid item xs={12} sm={6} md={3}>
          <MuiAutoComplete
            name="business_unit_id"
            label={t('Business Unit')}
            list={logedinBusinessunitList}
            disabled={isViewOnly}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('business_unit_id') || ''}
            changehandler={(newValue) => {
              setValue("business_unit_id", newValue)
              setIsDraft(true);
              if (id) {
                dispatch(handlePurchaseOrderActivityLogs({
                  check: "addUpdate",
                  id: "Businees Unit",
                  newLog: newValue?.name,
                  updatedBy: userData?.name,
                  prevValue: updateItemData?.business_unit_information?.name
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
        <Grid item xs={12} sm={6} md={3}>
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
                    prevValue: updateItemData?.vendor_information?.name,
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
        <Grid item xs={12} sm={6} md={3}>
          <CustomDatePicker
            name="date"
            label={t('Date')}
            inputFormat="dd-MM-yyyy"
            selected={watch("date") || ""}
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
                    prevValue: updateItemData?.create_date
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
        <Grid item xs={12} sm={6} md={3}>
          <CustomDatePicker
            name="required_by"
            label={t('Required Date')}
            inputFormat="dd-MM-yyyy"
            disabled={isViewOnly}
            selected={watch("required_by") || ""}
            onChange={newValue => {
              setValue("required_by", newValue);
              setIsDraft(true);
              if (id) {
                dispatch(
                  handleVendorQoutationActivityLogs({
                    check: "addUpdate",
                    id: "Date",
                    newLog: moment(newValue).format("DD-MM-YYYY"),
                    updatedBy: userData?.name,
                    prevValue: updateItemData?.required_by
                  })
                )
              }
            }}
            control={control}
            isRequired={false}
            rules={{
              required: false,
            }}
          />
        </Grid>

        {updateItemData?.amend_from_information?.parent_order_id && (
          <Grid item xs={12} sm={6} md={3}>
            <MuiTextField
              type="text"
              label="Amended From"
              disabled={true}
              inputValue={`Order-${updateItemData?.amend_from_information?.parent_order_id}`}
            />
          </Grid>
        )}

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
          <ProductMaterialRequestVendorQoutationTable 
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
          {!isViewOnly && 
          <Box sx={{ mt: 2, ml: -1 }} >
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
            
          </Box>
          }
        </Grid>
        <CalculationPurchaseOrderItems watch={watch} setValue={setValue} tableData={watch('items') || []} isViewOnly={isViewOnly} />
        <AddProductMaterialRequestVendoeQoutation open={openNewItemModal} setOpenNewItemModal={setOpenNewItemModal} title="Add New Item" watch={watch} setIsDraft={setIsDraft} />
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

              {id && updateItemData?.log && updateItemData?.log?.length > 0 && <Box mt={2} >
                <PurchaseOrderslogs logsData={updateItemData?.log} />
              </Box>}
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
    </>
  );
};

export default PurchaseOrderDetails;
