import { Delete, Settings, Watch } from '@mui/icons-material'
import { IconButton, TextField } from '@mui/material'
import React, { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import CustomDatePicker from 'src/components/form/ReactDatePicker'
import { StyledDataTable } from 'src/services/shared/sharedStyle'
import { handleDeleteProductMaterialItem, handleRequestQuotationActivityLogs } from '../config/RequestQuotationSlice'
import { GetWarehouseWithBusinessUnit } from 'src/features/Inventory/pages/warehouse/configs/InventoryWhereHouseApi'
import { toast } from 'react-toastify'
import { useParams } from 'react-router-dom'
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok'

const ProductMaterialTable = ({control, register,setValue , watch,errors , remove , setIsDraft}) => {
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
    

    console.log(productsMaterialAdded);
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
                    isRequied={true}
                    errors={errors}
                    control={control}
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
                    onChange={e => {
                        setValue(`items[${index}].quantity`, e.target.value);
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
            name: "Target Warehouse",
            sortable: false,
            omit: false,
            selector: (row, index) => (
                <MuiAutoComplete
                    isTable
                    name={`items[${index}].target_warehouse_id`}
                    list={wareHouseBusinessUnit || []}
                    getOptionLabel={(option) => option?.name || ''}
                    isRequired={true}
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
                    onOpen={() => {
                        if (!watch("business_unit_id")) {
                            toast.warning("Please ,  Select a branch first.")
                        }
                    }}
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
            selector: (row, index) => {
                const combinedProductVariations = [
                    ...(row?.product_variation || []),
                    ...(row?.items?.map(item => item.reference_information?.product_variation).flat() || []),
                ];
                return(<>
                    {console.log(row)}
                    <MuiAutoComplete
                        isTable
                        name={`items[${index}].unit_of_measure_id`}
                        list={combinedProductVariations}
                        getOptionLabel={(option) => option.unit_of_information?.unit_type || ""}
                        isRequired={true}
                        control={control}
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
                        rules={{
                            required: true,
                        }}
                    />
                </>
            )},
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
                    onChange={(newValue) => {
                        if (id) {
                            dispatch(
                                handleRequestQuotationActivityLogs({
                                    check: "addUpdate",
                                    id: `Price`,
                                    newLog: newValue,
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
            name: <IconButton>
                <Settings />
            </IconButton>,
            button: true,
            selector: (row,index) => (
                <IconButton onClick={() => handleDeleteItem(row,index)} >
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