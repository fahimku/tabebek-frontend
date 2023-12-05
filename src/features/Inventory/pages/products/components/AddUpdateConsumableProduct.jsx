import React, { useEffect, useState } from 'react';
import { Avatar, Box, Button, Grid, IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import { useNavigate, useParams } from 'react-router-dom';
import GoBack from '../../../../../components/ui/GoBack';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSelect from 'src/components/form/MuiSelect';
import { AddProducts, GetCategories, GetSingleProduct, GetTaxes, GetUnitTypesList } from '../config/ProductsApi';
import { blobToDataURL, randomFixedInteger } from 'src/constants/helper';
import BarCode from './utils/BarCode';
import UnitConversionTable from './utils/UnitConversionTable';
import { logoDiv } from 'src/features/comapny-profile/profile.style';
import SyncIcon from '@mui/icons-material/Sync';
import MuiCheckBox from 'src/components/form/MuiCheckBox';

const AddUpdateConsumableProduct = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { categoriesList, unitTypeList, taxList } = useSelector((state) => state.ProductsSlice);
  const { handleSubmit, control, reset, setValue, watch, getValues } = useForm({
    defaultValues: {
      product_sku: '',
      product_name: '',
      service_type: '',
      other_name: '',
      generic_name: '',
      sfda_code: '',
      category_id: '',
      unit_type_id: '',
      valuation_method: '',
      barcode: null,
      tax_id: '',
      mininum_item_level: '',
      inventory_item: false,
      selling_product: false,
      selling_price: '',
      seles_account: '',
      cogs_account: '',
      buying_product: false,
      buying_price: '',
      purchase_account: '',
      selling_include_vat: false,
      buying_include_vat: false,
      product_image: null,
      barcode_image: null,
      description: '',
      pos_product: false,
      product_variation: [],
      product_recipe: [],
    },
  });
  // console.log(unitTypeList);
  const [loading, setLoading] = useState(false);
  const [logoShow, setLogoShow] = useState(null);
  const [logoObj, setLogoObj] = useState(null);
  const [barCodeValue, setBarCodeValue] = useState(null);
  const [buyingAccount, setBuyingAccount] = useState('COGS');
  const [list, setList] = useState([
    {
      unit_of_id: null,
      number: null,
      of_unit_id: watch('unit_type_id'),
      unit_purchase_price: null,
      purchase_price_include_vat: false,
      unit_selling_price: null,
      selling_price_include_vat: false,
      barcode: '',
    },
  ]);

  useEffect(() => {
    if (id) {
      dispatch(GetSingleProduct(id))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('product_sku', data?.product_sku);
          setValue('product_name', data?.product_name);
          setValue('service_type', data?.service_type);
          setValue('other_name', data?.other_name);
          setValue('generic_name', data?.generic_name);
          setValue('sfda_code', data?.sfda_code);
          setValue('category_id', data?.category_id);
          setValue('unit_type_id', data?.unit_type_id);
          setValue('valuation_method', data?.valuation_method);
          setValue('barcode', data?.barcode);
          setValue('tax_id', data?.tax_id);
          setValue('mininum_item_level', data?.mininum_item_level);
          setValue('inventory_item', data?.inventory_item);
          setValue('selling_product', data?.selling_product);
          setValue('selling_price', data?.selling_price);
          setValue('seles_account', data?.seles_account);
          setValue('cogs_account', data?.cogs_account);
          setValue('buying_product', data?.buying_product);
          setValue('buying_price', data?.buying_price);
          setValue('purchase_account', data?.purchase_account);
          setValue('selling_include_vat', data?.selling_include_vat);
          setValue('buying_include_vat', data?.buying_include_vat);
          setValue('product_image', data?.product_image);
          setValue('barcode_image', data?.barcode_image);
          setValue('description', data?.description);
          setValue('pos_product', data?.pos_product);
          // setValue('product_variation', data?.product_variation);
          // setValue('product_recipe', data?.product_recipe);
        });
    }
  }, []);

  const handleOpenCategory = () => {
    if (categoriesList?.length === 0) {
      setLoading(true);
      dispatch(GetCategories())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setLoading(false);
          }
        });
    }
  };

  const handleOpenUnitType = () => {
    if (unitTypeList?.length === 0) {
      setLoading(true);
      dispatch(GetUnitTypesList())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setLoading(false);
          }
        });
    }
  };

  const handleOpenTax = () => {
    if (taxList?.length === 0) {
      setLoading(true);
      dispatch(GetTaxes())
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setLoading(false);
          }
        });
    }
  };

  const handleAddUpdateProduct = async (data) => {
    const listWithData = [];
    const svg = document.getElementById('barcodeId')?.children[0].outerHTML;
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    const response = await fetch(url);
    const blobImage = await response.blob();
    const fileObj = new File([blobImage], 'file', { type: 'image/svg' });
    // let result = await blobToDataURL(blobImage)
    //   .then((response) => {
    //     return response;
    //   })
    //   .catch((error) => {
    //     return error.response;
    //   });

    // let result = fetch(url).then(async (response) => {
    //   const contentType = response.headers.get('content-type');
    //   const blob = await response.blob();
    //   const fileObj = new File([blob], fileName, { contentType });
    //   return fileObj;
    // });
    console.log(fileObj);

    list?.map((_, index) => {
      listWithData.push({
        unit_of_id: watch(`unitof_${index}`),
        number: watch(`number${index}`),
        of_unit_id: watch(`ofUnitId`),
        unit_purchase_price: watch(`unitPurchasePrice_${index}`),
        purchase_price_include_vat: watch(`purchasePriceIncludeVat_${index}`),
        unit_selling_price: watch(`unitSellingPrice_${index}`),
        selling_price_include_vat: watch(`sellingPriceIncludeVat_${index}`),
        barcode: watch(`barcode_${index}`),
      });
    });

    const body = {
      product_sku: data?.product_sku,
      product_name: data?.product_name,
      service_type: data?.service_type,
      other_name: data?.other_name,
      generic_name: data?.generic_name,
      sfda_code: data?.sfda_code,
      category_id: data?.category_id,
      unit_type_id: data?.unit_type_id,
      valuation_method: data?.valuation_method,
      barcode: barCodeValue,
      barcode_image: '',
      tax_id: getValues().tax_id === 'Select' ? 1 : getValues().tax_id,
      mininum_item_level: data?.mininum_item_level,
      inventory_item: data?.inventory_item,
      selling_product: data?.selling_product,
      selling_price: data?.selling_price,
      seles_account: data?.seles_account,
      cogs_account: data?.cogs_account,
      buying_product: data?.buying_product,
      buying_price: data?.buying_price,
      purchase_account: data?.purchase_account,
      selling_include_vat: data?.selling_include_vat,
      buying_include_vat: data?.buying_include_vat,
      product_image: data?.product_image,
      description: data?.description,
      pos_product: data?.pos_product,
      product_variation: listWithData,
      product_recipe: data?.product_recipe,
      inventory_item: data?.inventory_item,
      selling_product: data?.selling_product,
      selling_price: data?.selling_price,
      selling_include_vat: data?.selling_include_vat,
      pos_product: data?.pos_product,
      buying_product: data?.buying_product,
      buying_price: data?.buying_price,
      buying_include_vat: data?.buying_include_vat,
      purchase_account: data?.purchase_account,
      product_type: 'Product',
    };

    console.log(body);

    dispatch(AddProducts(body));
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleAddUpdateProduct(data))}
      >
        <Grid item xs={12} md={6}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>
                  <GoBack to="/products" />
                  {id ? t('update Consumable product') : t('add Consumable product')}
                </HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                name="product_sku"
                label={t('product sku')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              >
                <IconButton
                  onClick={() => {
                    setValue('product_sku', randomFixedInteger(12));
                  }}
                >
                  <SyncIcon />
                </IconButton>
              </MuiTextField>
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                name="product_name"
                label={t('product name')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                name="other_name"
                label={t('other name')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                name="generic_name"
                label={t('generic name')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                name="sfda_code"
                label={t('sfda code')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiSelect
                name="category_id"
                label={t('product category')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
                onOpen={() => handleOpenCategory()}
              >
                {loading ? (
                  <MenuItem value="">loading...</MenuItem>
                ) : (
                  categoriesList?.map((item) => <MenuItem value={item?.id}>{item?.category_name}</MenuItem>)
                )}
                {/* {categoriesList?.map((item) => (
                  <MenuItem value={item?.id}>{item?.category_name}</MenuItem>
                ))} */}
              </MuiSelect>
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiSelect
                name="unit_type_id"
                label={t('unit type')}
                isRequired={true}
                changeHandler={(newValue) => console.log(newValue)}
                control={control}
                rules={{
                  required: true,
                }}
                onOpen={() => handleOpenUnitType()}
              >
                {loading ? (
                  <MenuItem value="">loading...</MenuItem>
                ) : (
                  unitTypeList?.map((item) => <MenuItem value={item?.id}>{item?.unit_type}</MenuItem>)
                )}
                {/* {unitTypeList?.map((item) => (
                  <MenuItem value={item?.id}>{item?.unit_type}</MenuItem>
                ))} */}
              </MuiSelect>
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                name="valuation_method"
                label={t('valuation method')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiSelect
                name="tax_id"
                label={t('tax')}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
                }}
                onOpen={() => handleOpenTax()}
              >
                {loading ? (
                  <MenuItem value="">loading...</MenuItem>
                ) : (
                  taxList?.map((item) => (
                    <MenuItem value={item?.id}>
                      {`${item?.description}`}-<Box>{`${Math.floor(item?.precentage)}%`}</Box>
                    </MenuItem>
                  ))
                )}
              </MuiSelect>
            </Grid>
            <Grid item xs={12}>
              <MuiTextField
                name="description"
                label={t('Description')}
                multiline={true}
                rows={3}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} md={3}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('product image')}</HeadTitle>
              </TitleWrapper>
            </Grid>
          </Grid>
          <Box sx={logoDiv}>
            <Avatar
              src={logoShow}
              sx={{
                borderRadius: '0',
                width: '100%',
                height: '160px',
                margin: 'auto',
              }}
            />
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'flex-end',
                alignItems: 'center',
              }}
            >
              <Button
                variant="contained"
                component="label"
                sx={{
                  marginTop: '10px',
                  textTransform: 'capitalize',
                }}
                onChange={(e) => {
                  const [file] = e.target.files;
                  setLogoShow(URL.createObjectURL(file));
                  setLogoObj(e.target.files[0]);
                }}
              >
                browse logo
                <input type="file" hidden />
              </Button>
            </Box>
          </Box>
        </Grid>
        <Grid item xs={12} md={3}>
          <BarCode barCodeValue={barCodeValue} setBarCodeValue={setBarCodeValue} />
        </Grid>
        <UnitConversionTable
          list={list}
          setList={setList}
          tableSelectUnit={unitTypeList?.filter((item) => item?.id === watch('unit_type_id'))}
          unitType={unitTypeList?.filter((item) => item?.id !== watch('unit_type_id'))}
          control={control}
          setValue={setValue}
        />
        <Grid item xs={12}>
          <MuiCheckBox
            name={`inventory_item`}
            label="Inventory Item"
            changehandler={(e) => {
              if (e.target.checked) {
                setValue('selling_product', e.target.checked);
                setValue('buying_product', e.target.checked);
                setBuyingAccount('COGS');
              } else {
                setBuyingAccount('Purchase');
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiCheckBox
            name={`selling_product`}
            label="Selling The Product"
            changehandler={(e) => {
              if (watch('inventory_item')) {
                setValue('selling_product', true);
                setValue('buying_product', true);
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
          {(watch('inventory_item') || watch('selling_product')) && (
            <>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  margin: '1rem 0',
                }}
              >
                <Box
                  sx={{
                    width: '48%',
                  }}
                >
                  <MuiTextField
                    name={`selling_price`}
                    label="Selling Price"
                    type="number"
                    isRequired={true}
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </Box>
                <Box
                  sx={{
                    width: '48%',
                  }}
                >
                  <MuiSelect
                    name={`seles_account`}
                    label="Sales Account"
                    isRequired={true}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  >
                    {['Account 1', 'Account 2']?.map((item) => (
                      <MenuItem value={item}>{item}</MenuItem>
                    ))}
                  </MuiSelect>
                </Box>
              </Box>
              <Box
                sx={{
                  width: '50%',
                }}
              >
                <MuiCheckBox
                  name={`selling_include_vat`}
                  label="Selling Price Include VAT"
                  // changehandler={(e) => {
                  //   if (watch('inventory_item')) {
                  //     setValue('selling_product', true);
                  //     setValue('buying_product', true);
                  //   }
                  // }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Box>
              <Box
                sx={{
                  width: '100%',
                }}
              >
                <MuiCheckBox
                  name={`pos_product`}
                  label="POS Product"
                  // changehandler={(e) => {
                  //   if (watch('inventory_item')) {
                  //     setValue('selling_product', true);
                  //     setValue('buying_product', true);
                  //   }
                  // }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Box>
            </>
          )}
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiCheckBox
            name={`buying_product`}
            label="Buying The Product"
            changehandler={(e) => {
              if (watch('inventory_item')) {
                setValue('selling_product', true);
                setValue('buying_product', true);
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
          {(watch('inventory_item') || watch('buying_product')) && (
            <>
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  margin: '1rem 0',
                }}
              >
                <Box
                  sx={{
                    width: '48%',
                  }}
                >
                  <MuiTextField
                    name={`buying_price`}
                    label="Buying Price"
                    type="number"
                    isRequired={true}
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </Box>
                <Box
                  sx={{
                    width: '48%',
                  }}
                >
                  <MuiSelect
                    name={`purchase_account`}
                    label={`${buyingAccount}_Account`}
                    isRequired={true}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  >
                    {['Account 1', 'Account 2']?.map((item) => (
                      <MenuItem value={item}>{item}</MenuItem>
                    ))}
                  </MuiSelect>
                </Box>
              </Box>
              <Box
                sx={{
                  width: '50%',
                }}
              >
                <MuiCheckBox
                  name={`buying_include_vat`}
                  label="Buying Price Include VAT"
                  // changehandler={(e) => {
                  //   if (watch('inventory_item')) {
                  //     setValue('selling_product', true);
                  //     setValue('buying_product', true);
                  //   }
                  // }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Box>
            </>
          )}
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn variant="contained" text={id ? 'update' : 'add'} />
        </Grid>
      </Grid>
    </>
  );
};

export default AddUpdateConsumableProduct;
