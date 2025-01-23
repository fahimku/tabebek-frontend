import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "src/config/AxiosInstance";

export const GetPurchaseBillFromPurchaseOrder = createAsyncThunk(
  'purchaseBill/GetPurchaseBillFromPurchaseOrder',
  async (id) => {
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