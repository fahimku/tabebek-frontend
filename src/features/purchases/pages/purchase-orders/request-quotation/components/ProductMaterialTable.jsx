import { Delete, Settings, Watch } from '@mui/icons-material'
import { IconButton, TextField } from '@mui/material'
import React from 'react'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import CustomDatePicker from 'src/components/form/ReactDatePicker'
import { StyledDataTable } from 'src/services/shared/sharedStyle'
import { handleDeleteProductMaterialItem } from '../config/RequestQuotationSlice'

const ProductMaterialTable = () => {
    const dispatch = useDispatch();

    const { productsMaterialAdded } = useSelector(state => state.RequestQuotationSlice);
    const { branchWarehouseList } = useSelector(state => state.MaterialRequestSlice);
    const handleDeleteItem = (row) => {
        dispatch(handleDeleteProductMaterialItem(row));
     }
    const tableColumns = [
        {
            name: "#",
            sortable: false,
            omit: false,
            selector: (_, index) => `${index + 1} .` || "-",
            width:"3rem"
        },
        {
            name: "item Code",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.product_name}` || "-"
        },
        
        {
            name: "Required By",
            sortable: false,
            omit: false,
            cell: (_, index) => (
                <CustomDatePicker
                    isTable
                    name={`items[${index}].required_by`}
                    // selected={Watch(`items[${index}].required_by`)}
                    isRequied={true}
                    rules={{
                        required:true
                    }}
                />
            )
        },
        {
            name: "Quantity",
            sortable: false,
            omit: false,
            selector: (row, index) => (
                <TextField
                    name={`items[${index}].qunatity`}
                    required={true}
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
                />
            ) 
        },
        {
            name: "Target warehouse",
            sortable: false,
            omit: false,
            selector: (row, index) => (
                <MuiAutoComplete
                name={`items[${index}].target_warehouse`}
                list={branchWarehouseList}
                getOptionLabel={(option) => option?.name || ''}
                isRequired={true}
                // value={watch("set_target_warehouse")}
                    changehandler={() => { }}
                    sx={{
                        fieldset: {
                            border: 'none',
                        },
                        background:"red !important"
                    }}
                // control={control}
                rules={{
                    required: true,
                    }}
                    
            />
            ),
            width:"12rem"
        },
        {
            name: "UOM",
            sortable: false,
            omit: false,
            selector: (row, index) => (
                <MuiAutoComplete
                    name={`items[${index}].UOM`}
                    list={row?.product_variation}
                    getOptionLabel={(option) => option.unit_of_information?.unit_type || ""}
                    isRequired={true}
                    // control={control}
                    // changehandler={() => setIsDraft(true)}
                    rules={{
                        required: true,
                    }}
                />
            ),
            width:"12rem",
        },
        {
            name: "Price",
            sortable: false,
            omit: false,
            selector: (row) => (
                <TextField
                    // {...register(`items[${index}].rate`)}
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
                />
            )
        },
        {
            name: <IconButton>
                <Settings />
            </IconButton>,
            button: true,
            selector: row => (
                <IconButton onClick={() => handleDeleteItem(row)} >
                        <Delete />
                </IconButton>
            )
        }
    ]

    

  return (
      <StyledDataTable
          data={productsMaterialAdded}
          columns={tableColumns}
      />
  )
}

export default ProductMaterialTable