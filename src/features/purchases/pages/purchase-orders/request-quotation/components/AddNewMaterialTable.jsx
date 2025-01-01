import { useEffect } from "react";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux"
import { GetMaterialRequestRequstQuotation } from "../config/RequestQuotationApi";
import { IconButton } from "@mui/material";
import { AddBox } from "@mui/icons-material";
import DataTable from "react-data-table-component";
import { customStyles } from "src/features/billing-new/invoices/invoice-table";

const AddNewMaterialTable = () => {

    const dispatch = useDispatch();

    const { materialList } = useSelector(state => state.RequestQuotationSlice);

    useEffect(() => {
        const body = {
            "start_point": 0,
            "limit": 10,
            "code": "",
            "target_warehouse_id": "",
            "business_unit_id": "",
            "required_by": "",
            "transaction_date": "",
            "user_id": ""
        }

        dispatch(GetMaterialRequestRequstQuotation(body));
    }, [])
    const tableColumns = [
        {
            name: "#",
            sortable: false,
            omit: false,
            selector: (_, index) => `${index + 1}` || ""
        },
        {
            name: "product Name",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.product_name}` || "-"
        },
        {
            name: "Unit Type",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.unit_type}` || "-"
        },
        {
            name: "Sfda Code",
            sortable: false,
            omit: false,
            selector: row => `${row?.sfda_code}` || "-"
        },
        {
            name: "Actions",
            button: true,
            cell: row => (
                <IconButton onClick={() => handleAddProductsMaterial(row)}>
                    <AddBox />
                </IconButton>
            )
        }
    ]

  return (
      <DataTable
          title={" "}
          data={materialList?.data}
          columns={tableColumns}
          customStyles={customStyles}
      />
  )
}

export default AddNewMaterialTable