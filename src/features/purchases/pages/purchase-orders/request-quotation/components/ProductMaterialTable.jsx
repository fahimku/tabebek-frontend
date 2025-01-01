import { Delete, Settings, Watch } from '@mui/icons-material'
import { IconButton, TextField } from '@mui/material'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import CustomDatePicker from 'src/components/form/ReactDatePicker'
import { StyledDataTable } from 'src/services/shared/sharedStyle'
import { handleDeleteProductMaterialItem } from '../config/RequestQuotationSlice'
import { GetWarehouseWithBusinessUnit } from 'src/features/Inventory/pages/warehouse/configs/InventoryWhereHouseApi'

const ProductMaterialTable = ({control, register,setValue , watch}) => {
    const dispatch = useDispatch();

    const { productsMaterialAdded } = useSelector(state => state.RequestQuotationSlice);
    const { wareHouseBusinessUnit } = useSelector(state => state.InventoryWhereHouseSlice);

    useEffect(() => {
        dispatch(GetWarehouseWithBusinessUnit("77"))
    }, [])
    
    console.log(wareHouseBusinessUnit);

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
            cell: (row, index) => (
                <CustomDatePicker
                    isTable
                    name={`items[${index}].required_by`}
                    selected={watch(`items[${index}].required_by`)}
                    onChange={newValue => setValue(`items[${index}].required_by`,newValue)}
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
                    {...register(`items[${index}].quantity`)}
                    required={true}
                    variant="outlined"
                    fullWidth
                    value={watch(`items[${index}].quantity`)}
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
                    name={`items[${index}].target_warehouse_id`}
                    list={wareHouseBusinessUnit || []}
                    getOptionLabel={(option) => option?.name || ''}
                    isRequired={true}
                    changehandler={() => { }}
                    sx={{
                        fieldset: {
                            border: 'none',
                        },
                        background:"red !important"
                    }}
                    control={control}
                    rules={{
                        required: true,
                        }}
                    
            />
            ),
            width:"20rem"
        },
        {
            name: "UOM",
            sortable: false,
            omit: false,
            selector: (row, index) => (
                <MuiAutoComplete
                    name={`items[${index}].unit_of_measure_id`}
                    list={row?.product_variation}
                    getOptionLabel={(option) => option.unit_of_information?.unit_type || ""}
                    isRequired={true}
                    control={control}
                    // changehandler={() => setIsDraft(true)}
                    rules={{
                        required: true,
                    }}
                />
            ),
            width:"15rem",
        },
        {
            name: "Price",
            sortable: false,
            omit: false,
            selector: (row,index) => (
                <TextField
                    {...register(`items[${index}].price`)}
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
                    required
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