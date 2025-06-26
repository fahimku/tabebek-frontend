import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "src/config/AxiosInstance";

export const GetPurchaseReceiptFromPurchaseOrder = createAsyncThunk('purchaseReceipt/GetPurchaseReceiptFromPurchaseOrder', async (id) => {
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

export const ViewPurchaseReceiptFromPurchaseOrder = createAsyncThunk('purchaseReceipt/ViewPurchaseReceiptFromPurchaseOrder', async (id) => {
    let result = await apiInstance
      .get(`create-po-rec/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const AddPurchaseReceiptOrder = createAsyncThunk('purchaseReceipt/AddPurchaseReceiptOrder', async (body) => {
  let result = await apiInstance
    .post(`draft-purchase-receipt`,body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetAllPurchaseReceipt = createAsyncThunk('purchaseReceipt/GetAllPurchaseReceipt', async (body) => {
  let result = await apiInstance
    .post(`purchase-receipts`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const ViewPurchaseReceipt = createAsyncThunk('purchaseReceipt/ViewPurchaseReceipt', async (id) => {
  let result = await apiInstance
    .get(`view-purchase-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const UpdatePurchaseReceipt = createAsyncThunk('purchaseReceipt/UpdatePurchaseReceipt', async ({id,...body}) => {
  let result = await apiInstance
    .post(`update-purchase-receipt/${id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const ApprovePurchaseReceipt = createAsyncThunk('purchaseReceipt/ApprovePurchaseReceipt', async ({id,...body}) => {
  let result = await apiInstance
    .post(`approve-purchase-receipt/${id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const DeletePurchaseReceipt = createAsyncThunk('purchaseReceipt/DeletePurchaseReceipt', async ({id,...body}) => {
  let result = await apiInstance
    .post(`delete-purchase-receipt/${id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetItemPurchaseReceipt = createAsyncThunk('purchaseReceipt/GetItemPurchaseReceipt',async (body) => {
    let result = await apiInstance
      .post('search-receipt-purchase-order', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const ViewApprovePurchaseReceipt = createAsyncThunk('purchaseReceipt/ViewApprovePurchaseReceipt', async (id) => {
  let result = await apiInstance
    .get(`view-approve-purchase-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetItemPurchaseBill = createAsyncThunk('purchaseReceipt/GetItemPurchaseBill',async (body) => {
    let result = await apiInstance
      .post('unreceive-purchase-bill', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const ViewPurchaseBillFromPurchaseOrder = createAsyncThunk('purchaseReceipt/ViewPurchaseBillFromPurchaseOrder', async (id) => {
    let result = await apiInstance
      .get(`view-unreceive-purchase-bill/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);