import { Delete } from "@mui/icons-material";
import { IconButton, TableCell, TextField } from "@mui/material";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux"
import { useParams } from "react-router-dom";
import MuiAutoComplete from "src/components/form/MuiAutoComplete";
import CustomDatePicker from "src/components/form/ReactDatePicker";
import { customStyles } from "src/features/billing-new/invoices/invoice-table";
import { StyledDataTable } from "src/services/shared/sharedStyle";
// import { deleteRow } from "../config/MaterialRequestSlice";

const AddItemsMaterialRequest = ({ control, register, setValue, watch, tableData, remove, setIsDraft }) => {
    const dispatch = useDispatch();
    const { branchWarehouseList } = useSelector(state => state.MaterialRequestSlice);
    const { id } = useParams()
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
                    <CustomDatePicker
                        isTable={true}
                        control={control}
                        name={`items[${index}].required_by`}
                        isRequired
                        selected={watch(`items[${index}].required_by`)}
                        onChange={(newValue) => {
                            setValue(`items[${index}].required_by`, newValue);
                            setIsDraft(true)
                        }}
                    />
                </TableCell>
            ),
            allowOverflow: true,
            minWidth:"12.5rem"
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
                        value={watch(`items[${index}].quantity`)}
                        onChange={e => {
                            setValue(`items[${index}].quantity`, e.target.value);
                            setIsDraft(true)
                        }}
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
                        changehandler={()=> setIsDraft(true)}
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
                        isRequired={true}
                        control={control}
                        changehandler={() => setIsDraft(true)}
                        rules={{
                            required: true,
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
                        onChange={e => {
                            setValue(`items[${index}].rate`, e.target.value);
                            setIsDraft(true)
                        }}
                    />
                </TableCell>
            ),
        },
        {
            name: "Actions",
            sortable: false,
            omit: false,
            cell: (row,index) => <IconButton disabled={tableData.length < 2}
                onClick={() => {
                    // dispatch(deleteRow(row?.id))
                    remove(index)
                }}
            ><Delete /></IconButton>,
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


