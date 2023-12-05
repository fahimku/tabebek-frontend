import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// services Main

export const GetProducts = createAsyncThunk('products/GetProducts', async (body) => {
  let result = await apiInstance
    .post(`purchase-product-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddProducts = createAsyncThunk('products/AddProducts', async (body) => {
  const {
    product_sku,
    product_name,
    service_type,
    other_name,
    generic_name,
    sfda_code,
    category_id,
    unit_type_id,
    valuation_method,
    barcode,
    tax_id,
    mininum_item_level,
    inventory_item,
    selling_product,
    selling_price,
    seles_account,
    cogs_account,
    buying_product,
    buying_price,
    purchase_account,
    selling_include_vat,
    buying_include_vat,
    product_image,
    barcode_image,
    product_type,
    description,
    pos_product,
    product_variation,
    product_recipe,
  } = body;
  const formData = new FormData();

  formData.append('product_sku', product_sku);
  formData.append('product_name', product_name);
  formData.append('service_type', service_type);
  formData.append('other_name', other_name);
  formData.append('generic_name', generic_name);
  formData.append('sfda_code', sfda_code);
  formData.append('category_id', category_id);
  formData.append('unit_type_id', unit_type_id);
  formData.append('valuation_method', valuation_method);
  formData.append('barcode', barcode);
  formData.append('tax_id', tax_id);
  formData.append('mininum_item_level', mininum_item_level);
  formData.append('inventory_item', inventory_item);
  formData.append('selling_product', selling_product);
  formData.append('selling_price', selling_price);
  formData.append('seles_account', seles_account);
  formData.append('cogs_account', cogs_account);
  formData.append('buying_product', buying_product);
  formData.append('buying_price', buying_price);
  formData.append('purchase_account', purchase_account);
  formData.append('selling_include_vat', selling_include_vat);
  formData.append('buying_include_vat', buying_include_vat);
  formData.append('product_image', product_image);
  formData.append('barcode_image', barcode_image);
  formData.append('product_type', product_type);
  formData.append('description', description);
  formData.append('pos_product', pos_product);
  formData.append('product_variation', product_variation);
  formData.append('product_recipe', product_recipe);

  let result = await apiInstance
    .post(`purchase-product-add`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateProducts = createAsyncThunk('products/UpdateProducts', async (body) => {
  let result = await apiInstance
    .post(`purchase-product-update/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleProduct = createAsyncThunk('products/GetSingleProduct', async (id) => {
  let result = await apiInstance
    .get(`purchase-product-view/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteProduct = createAsyncThunk('products/DeleteProduct', async (body) => {
  let result = await apiInstance
    .get(`purchase-product-delete/${body?.type}/${body?.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const RestoreProduct = createAsyncThunk('products/RestoreProduct', async (id) => {
  let result = await apiInstance
    .get(`purchase-product-restore/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetParentCategories = createAsyncThunk('products/GetParentCategories', async () => {
  let result = await apiInstance
    .get(`pharmacy-inventory-parent-category`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetCategories = createAsyncThunk('products/GetCategories', async () => {
  let result = await AsyncInstance.get(`pharmacy-inventory-category-list`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSubCategories = createAsyncThunk('products/GetSubCategories', async (id) => {
  let result = await AsyncInstance.get(`pharmacy-inventory-sub-category/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetUnitTypesList = createAsyncThunk('products/GetUnitTypesList', async () => {
  let result = await AsyncInstance.get(`pharmacy-inventory-unit-type-list`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetTaxes = createAsyncThunk('products/GetTaxes', async () => {
  let result = await AsyncInstance.get(`business-unit-tax`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
