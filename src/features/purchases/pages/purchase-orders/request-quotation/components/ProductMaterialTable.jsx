import { Delete, Settings, Watch } from '@mui/icons-material'
import { IconButton, TextField } from '@mui/material'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import CustomDatePicker from 'src/components/form/ReactDatePicker'
import { StyledDataTable } from 'src/services/shared/sharedStyle'
import { handleAddQuantity, handleDeleteProductMaterialItem, handleRequestQuotationActivityLogs } from '../config/RequestQuotationSlice'
import { GetWarehouseWithBusinessUnit } from 'src/features/Inventory/pages/warehouse/configs/InventoryWhereHouseApi'
import { toast } from 'react-toastify'
import { useParams } from 'react-router-dom'
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok'
import MuiTextField from 'src/components/form/MuiTextField'

const ProductMaterialTable = ({control, register,setValue , watch,isViewOnly , remove , setIsDraft}) => {
    const dispatch = useDispatch();

    const id = useParams()

    

    const { userData } = useSelector((state) => state.AuthSlice);

    const { productsMaterialAdded, singleRequestQuotation } = useSelector(state => state.RequestQuotationSlice);
    const { wareHouseBusinessUnit } = useSelector(state => state.InventoryWhereHouseSlice);

   
    console.log(productsMaterialAdded);
    
    useEffect(() => {
        if (watch("business_unit_id")) {
            dispatch(GetWarehouseWithBusinessUnit(watch("business_unit_id")?.id))
        }
    }, [watch("business_unit_id")])
    

   
    const handleDeleteItem = (row,index) => {
        dispatch(handleDeleteProductMaterialItem(row));
        remove(index)
        setIsDraft(true)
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
            name: "Type",
            sortable: false,
            omit: false,
            selector:(row) => `${row?.type}` || "-"
        },
        {
            name: "Item Code",
            sortable: false,
            omit: false,
            selector: (row, index) => {
                return row?.product_name ?? `${row?.code} - ${row?.purpose}` ?? "-"
            }
        },
        
        {
            name: "Required By",
            sortable: false,
            omit: false,
            cell: (row, index) => (
                <CustomDatePickerFrmHok
                    isTable
                    label={""}
                    disabled={isViewOnly}
                    name={`items[${index}].required_by`}
                    selected={watch(`items[${index}].required_by`)}
                    onChange={newValue => {
                        setValue(`items[${index}].required_by`, newValue);
                        setIsDraft(true)
                        if (id) {
                            dispatch(
                                handleRequestQuotationActivityLogs({
                                    check: "addUpdate",
                                    id: `Required Date`,
                                    newLog: newValue,
                                    updatedBy: userData?.name,
                                    prevValue: singleRequestQuotation?.items[index]?.required_by
                                })
                            )
                        }
                    }}
                    control={control}
                />
            )
        },
        {
            name: "Quantity",
            sortable: false,
            omit: false,
            selector: (row, index) => (
                <TextField
                    variant="outlined"
                    disabled={isViewOnly}
                    fullWidth
                    value={row?.quantity}
                    type="number"
                    onChange={e => {
                        dispatch(handleAddQuantity({ check:"qty",value:row , qty:e.target.value}))
                        setIsDraft(true)
                        if (id) {
                            dispatch(
                                handleRequestQuotationActivityLogs({
                                    check: "addUpdate",
                                    id: `Quantity`,
                                    newLog: e.target.value,
                                    updatedBy: userData?.name,
                                    prevValue: singleRequestQuotation?.items[index]?.quantity,
                                })
                            )
                        }
                    }}
                    size="small"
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
            name: "Target Warehouse",
            sortable: false,
            omit: false,
            selector: (row, index) => {
                console.log(row);
                return (
                    <MuiAutoComplete
                        disabled={isViewOnly}
                        isTable
                        name={`items[${index}].target_warehouse_id`}
                        list={wareHouseBusinessUnit || []}
                        getOptionLabel={(option) => option?.name || ''}
                        changehandler={newValue => {
                            setIsDraft(true)
                            if (id) {
                                dispatch(
                                    handleRequestQuotationActivityLogs({
                                        check: "addUpdate",
                                        id: `Target Warehouse`,
                                        newLog: newValue?.name,
                                        updatedBy: userData?.name,
                                        prevValue: singleRequestQuotation?.items[index]?.target_warehouse_information
                                    })
                                )
                            }
                        }}
                        
                        sx={{
                            fieldset: {
                                border: 'none',
                            },
                            background: "red !important"
                        }}
                        control={control}
                    />
                )
            },
            width:"20rem"
        },
        {
            name: "UOM",
            sortable: false,
            omit: false,
            selector: (row, index) => {
                console.log(row);
                return(
                    <MuiAutoComplete
                        isTable
                        disabled={isViewOnly}
                        name={`items[${index}].unit_of_measure_id`}
                        list={ row?.product_variation || row?.reference_information?.product_variation || [] }
                        getOptionLabel={(option) => option.unit_of_information?.unit_type  ||  option?.unit_type || ""}
                        changehandler={newValue => {
                            setIsDraft(true);
                            if (id) {
                                dispatch(
                                    handleRequestQuotationActivityLogs({
                                        check: "addUpdate",
                                        id: `unit of measure`,
                                        newLog: newValue?.name,
                                        updatedBy: userData?.name,
                                        prevValue: singleRequestQuotation?.items[index]?.unit_of_measure_information?.unit_type
                                    })
                                )
                            }
                        }}
                        control={control}

                    />
                
            )},
            width:"15rem",
        },
        {
            name: "Price",
            sortable: false,
            omit: false,
            selector: (row,index) => (
                <TextField
                    name={`items[${index}].price`}
                    type="number"
                    disabled={isViewOnly}
                    variant="outlined"
                    value={row?.price || 0}
                    fullWidth
                    size="small"
                    sx={{
                        fieldset: {
                            border: 'none',
                        },
                    }}
                    InputLabelProps={{
                        shrink: true,
                    }}
                    onChange={(e) => {
                        dispatch(handleAddQuantity({ check: "price", value: row, price: e.target.value }))
                        setIsDraft(true);
                        if (id) {
                            dispatch(
                                handleRequestQuotationActivityLogs({
                                    check: "addUpdate",
                                    id: `Price`,
                                    newLog: e.target?.value,
                                    updatedBy: userData?.name,
                                    prevValue: singleRequestQuotation?.items[index]?.price
                                })
                            )
                        }
                    }}
                />
            )
        },
        {
            name: <IconButton >
                <Settings />
            </IconButton>,
            button: true,
            selector: (row,index) => (
                    
                <IconButton IconButton onClick={() => handleDeleteItem(row, index)} disabled={isViewOnly} >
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