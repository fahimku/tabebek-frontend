import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "src/config/AxiosInstance";

export const GetPurchaseBillFromPurchaseOrder = createAsyncThunk('purchaseBill/GetPurchaseBillFromPurchaseOrder', async (id) => {
    let result = await apiInstance
      .get(`create-po-inv/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const AddPurchaseBillOrder = createAsyncThunk('purchaseBill/AddPurchaseBillOrder', async (body) => {
  let result = await apiInstance
    .post(`draft-purchase-bill`,body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetAllPurchaseBill = createAsyncThunk('purchaseBill/GetAllPurchaseBill', async (body) => {
  let result = await apiInstance
    .post(`purchase-bills`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const ViewPurchaseBill = createAsyncThunk('purchaseBill/ViewPurchaseBill', async (id) => {
  let result = await apiInstance
    .get(`view-purchase-bill/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const UpdatePurchaseBill = createAsyncThunk('purchaseBill/UpdatePurchaseBill', async ({id,...body}) => {
  let result = await apiInstance
    .post(`update-purchase-bill/${id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const ApprovePurchaseBill = createAsyncThunk('purchaseBill/ApprovePurchaseBill', async ({id,...body}) => {
  let result = await apiInstance
    .post(`approve-purchase-bill/${id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const DeletePurchaseBill = createAsyncThunk('purchaseBill/DeletePurchaseBill', async ({id,...body}) => {
  let result = await apiInstance
    .post(`delete-purchase-bill/${id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetItemPurchaseBillOrder = createAsyncThunk('purchaseBill/GetItemPurchaseBillOrder',async (body) => {
    let result = await apiInstance
      .post('search-bill-purchase-order', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const GetItemPurchaseReceipt = createAsyncThunk('purchaseBill/GetItemPurchaseReceipt',async (body) => {
    let result = await apiInstance
      .post('unbill-purchase-receipt', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const GetPurchaseReceiptFromPurchaseOrder = createAsyncThunk('purchaseBill/GetPurchaseReceiptFromPurchaseOrder', async (id) => {
    let result = await apiInstance
      .get(`view-unbill-purchase-receipt/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const ViewApprovePurchaseBill = createAsyncThunk('purchaseBill/ViewApprovePurchaseBill', async (id) => {
  let result = await apiInstance
    .get(`view-approve-purchase-bill/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});