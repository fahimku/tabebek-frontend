import { Delete } from "@mui/icons-material";
import { IconButton, TableCell, TextField } from "@mui/material";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux"
import { useParams } from "react-router-dom";
import MuiAutoComplete from "src/components/form/MuiAutoComplete";
import MuiTextField from "src/components/form/MuiTextField";
import CustomDatePicker from "src/components/form/ReactDatePicker";
import { CustomTableCell } from "src/components/ui/DataTablePagination";
import { customStyles } from "src/features/billing-new/invoices/invoice-table";
import { GetBranchWarehouse } from "src/features/sales/pages/customers/config/CustomerApi";
import { StyledDataTable } from "src/services/shared/sharedStyle";

const AddItemsMaterialRequest = ({ control, register, items, setValue, watch, tableData }) => {
    const dispatch = useDispatch();
    const { branchWarehouseList } = useSelector(state => state.CustomerSlice);
    const { id } = useParams()
    console.log(items)
    const tableColumns = [
        {
            name: "NO.",
            sortable: false,
            omit: false,
            selector:(row, index) => `${index +1 }` || "-",
            maxWidth:"2rem",
        },
        {
            name: "Item",
            sortable: false,
            omit: false,
            selector: (row) => ( `${row?.product_sku} - ${row?.product_name}` || "-")
                

        },
        {
            name: "Req. By",   
            sortable: false,
            omit: false,
            cell: (row,index) => (
                <TableCell
                    style={{
                        width: '12.5rem',
                        padding: '.25em',
                        zIndex:50,
                    }}
                >
                    <CustomDatePicker control={control} name={`items[${index}].required_by`} selected={watch(`items[${index}].required_by`)} onChange={(newValue) => setValue(`items[${index}].required_by`,newValue)} sx={{width:"100%"}} />
                </TableCell>
            ),
        },
        {
            name: "Qty.",
            sortable: false,
            omit: false,
            cell: (row,index) => (
                 <TableCell
                    style={{
                    width: '10rem',
                    padding: '.25em',
                    }}
                >
                    <TextField
                        {...register(`items[${index}].quantity`)}
                        variant="outlined"
                        fullWidth
                        size="small"
                        type="text"
                        sx={{
                            fieldset: {
                                border: 'none',
                            },
                        }}
                        InputLabelProps={{
                            shrink: true,
                        }}
                        value={row.quantity}
                    />
                </TableCell>
            ),
            
        },
        {
            name: "Tar. Warehouse",
            sortable: false,
            omit: false,
            cell: (row, index) => (
                <TableCell
                    style={{
                        width: '20rem',
                        padding: '.25em',

                    }}
                >
                    <MuiAutoComplete
                        name={`items[${index}].target_warehouse`}
                        list={branchWarehouseList}
                        getOptionLabel={(option) => option?.name || ''}
                        isRequired={false}
                        value={watch("set_target_warehouse")}
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </TableCell>
            ),
        },
        {
            name: "UOM",
            sortable: false,
            omit: false,
            cell: (row,index) => (
                <TableCell
                    style={{
                        width: '20rem',
                        padding: '.25em',

                    }}
                >
                    <MuiAutoComplete
                        name={`items[${index}].UOM`}
                        list={row?.product_variation}
                        getOptionLabel={(option) => option.unit_of_information?.unit_type || ""}
                        isRequired={false}
                        control={control}
                        rules={{
                            required: false,
                        }}
                    />
                </TableCell>
            ),
            minWidth:"12rem"
        },
        {
            name: "Rate",
            sortable: false,
            omit: false,
            cell: (row,index) => (
                <TableCell
                    style={{
                        width: '5rem',
                        padding: '.25em',
                    }}
                >
                    <TextField
                        {...register(`items[${index}].rate`)}
                        variant="outlined"
                        fullWidth
                        size="small"
                        type="text"
                        sx={{
                            fieldset: {
                                border: 'none',
                            },
                        }}
                        InputLabelProps={{
                            shrink: true,
                        }}
                        value={watch(`items[${index}].rate`)}
                    />
                </TableCell>
            ),
        },
        {
            name: "Actions",
            sortable: false,
            omit: false,
            cell: row => <IconButton disabled={tableData.length < 2}><Delete /></IconButton>,
            button:true,
        }
        
    ]
  return (
      <StyledDataTable
          data={tableData}
          columns={tableColumns}
          customStyles={customStyles}
      />
  )
}

export default AddItemsMaterialRequest


