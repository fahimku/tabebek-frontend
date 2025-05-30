import { Delete, Settings } from '@mui/icons-material'
import { IconButton, TextField } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useDispatch } from 'react-redux'
import { useSelector } from 'react-redux'
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import { StyledDataTable } from 'src/services/shared/sharedStyle'
import { handleAddQuantity, handleDeleteProductMaterialItem, handleRequestQuotationActivityLogs } from '../config/RequestQuotationSlice'
import { GetWarehouseWithBusinessUnit } from 'src/features/Inventory/pages/warehouse/configs/InventoryWhereHouseApi'
import { useParams } from 'react-router-dom'
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok'
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';

const ProductMaterialTable = ({ control, setValue, watch, isViewOnly, remove, setIsDraft, tableData, productList }) => {
    const dispatch = useDispatch();

    const id = useParams()
    const { userData } = useSelector((state) => state.AuthSlice);
    const { productsMaterialAdded, singleRequestQuotation } = useSelector(state => state.RequestQuotationSlice);
    const { wareHouseBusinessUnit } = useSelector(state => state.InventoryWhereHouseSlice);

    const [open, setOpen] = useState(false);
    const [omittedColumns, setOmittedColumns] = useState([]);  

    useEffect(() => {
        if (watch("business_unit_id")) {
            dispatch(GetWarehouseWithBusinessUnit(watch("business_unit_id")?.id))
        }
    }, [watch("business_unit_id")])

    const handleDeleteItem = (row, index) => {
        // dispatch(handleDeleteProductMaterialItem(row));
        remove(index)
        setIsDraft(true)
    }
    
    const tableColumns = [
        {
            name: '#',
            sortable: false,
            omit: false,
            selector: (row, index) => index + 1 + ".",
            width: '4rem',
        },
        {
            name: "Type",
            sortable: false,
            omit: false,
            cell: row => row?.reference_section === "Product" ? row?.reference_section : 
             row?.code ? row?.code + " - " + row?.reference_section :
             row?.reference_section,
            // selector: (row, index) => row?.material_request_id ? row?.material_request_id + " - Material Request Product" : row?.reference_section ? row?.reference_section : "-"
        },
        {
            name: "Target Warehouse",
            sortable: false,
            omit: false,
            // width: '13rem',
            allowOverflow: true,
            selector: (row, index) => {
                return (
                    <MuiAutoComplete
                        fullWidth
                        disabled={isViewOnly}
                        isTable
                        name={`items[${index}].target_warehouse_id`}
                        list={wareHouseBusinessUnit || []}
                        getOptionLabel={(option) => option?.name || ''}
                        isOptionEqualToValue={(option, value) => option.name === value?.name}
                        changehandler={newValue => {
                            setIsDraft(true)
                            if (id) {
                                dispatch(
                                    handleRequestQuotationActivityLogs({
                                        check: "addUpdate",
                                        id: `Target Warehouse`,
                                        newLog: newValue?.name,
                                        updatedBy: userData?.name,
                                        prevValue: singleRequestQuotation?.items?.[index]?.target_warehouse_information ??
                                        singleRequestQuotation?.[index]?.target_warehouse_information ?? "-",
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
        },
        {
            name: 'Item Code',
            sortable: false,
            omit: false,
            // width: '15rem',
            allowOverflow: true,
            selector: (row, index) => {
                return (
                    <MuiAutoComplete
                        disabled={isViewOnly}
                        isTable
                        name={`items[${index}].item_code`}
                        list={productList || []}
                        getOptionLabel={(option) => option?.product_name ? option?.product_code ? `${option?.product_code} - ${option?.product_name}` : option?.product_name : ""}
                        isOptionEqualToValue={(option, value) => option.product_name === value?.product_name}
                        changehandler={newValue => {
                            setIsDraft(true)
                            setValue(`items[${index}].price`, 0);
                            setValue(`items[${index}].unit_of_measure_id`, null);
                            if (id) {
                                // dispatch(
                                //     handleRequestQuotationActivityLogs({
                                //         check: "addUpdate",
                                //         id: `Target Warehouse`,
                                //         newLog: newValue?.name,
                                //         updatedBy: userData?.name,
                                //         prevValue: singleRequestQuotation?.items?.[index]?.target_warehouse_information ??
                                //         singleRequestQuotation?.[index]?.target_warehouse_information ?? "-",
                                //     })
                                // )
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
            // width: "10rem"
        },  
        {
            name: "UOM",
            sortable: false,
            omit: false,
            // width: '8rem',
            // width: '12rem',
            allowOverflow: true,
            selector: (row, index) => {
                return (
                    <MuiAutoComplete
                        disabled={(isViewOnly) || (row?.item_code ? false : true)}
                        isTable
                        name={`items[${index}].unit_of_measure_id`}
                        // getOptionLabel={(option) => option?.unit_type_id ? `${option?.unit_type_id} - ${option?.unit_type}` : ""}
                        getOptionLabel={(option) => option?.unit_type_id ? `${option?.unit_type}` : ""}
                        list={row?.item_code?.unit_types || []}
                        value={row?.item_code}
                        isOptionEqualToValue={(option, value) => option.unit_type_id === value?.unit_type_id}
                        changehandler={newValue => {
                            setIsDraft(true);
                            setValue(`items[${index}].price`, newValue?.price ? `${newValue?.price}` : "");
                            if (id) {
                                // dispatch(
                                //     handleRequestQuotationActivityLogs({
                                //         check: "addUpdate",
                                //         id: `Target Warehouse`,
                                //         newLog: newValue?.name,
                                //         updatedBy: userData?.name,
                                //         prevValue: singleRequestQuotation?.items?.[index]?.target_warehouse_information ??
                                //         singleRequestQuotation?.[index]?.target_warehouse_information ?? "-",
                                //     })
                                // )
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
        },
        {
            name: "Required Date",
            sortable: false,
            omit: false,
            // width: "12rem",
            allowOverflow: true,
            cell: (row, index) => (
                <CustomDatePickerFrmHok
                    isTable
                    label={""}
                    disabled={isViewOnly}
                    readonly={isViewOnly}
                    control={control}
                    // name={`items[${index}].required_by`}
                    name={`items.${index}.required_by`}
                    // selected={watch(`items[${index}].required_by`)}
                    selected={watch(`items.${index}.required_by`)}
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
                                    prevValue: singleRequestQuotation?.items?.[index]?.required_by ??
                                    singleRequestQuotation?.[index]?.required_by ?? "-",
                                })
                            )
                        }
                    }}
                    
                />
            ),
            
        },
        {
            name: "Quantity",
            sortable: false,
            omit: false,
            // width: '6.25rem',
            selector: (row, index) => (
                <TextField
                    variant="outlined"
                    disabled={isViewOnly}
                    fullWidth
                    value={row?.quantity}
                    type="number"
                    onChange={e => {
                        console.log(e,"e");
                        const value = e.target.value;
                        // Regex to allow only positive whole numbers
                        const regex = /^[0-9]*$/;
                        
                        if (!regex.test(value)) {
                            return; // Exit if the value doesn't match the regex
                        }
                        // dispatch(handleAddQuantity({ check: "qty", value: row, qty: value }))
                        setValue(`items[${index}].quantity`, value);
                        setIsDraft(true);
                        if (id) {
                            dispatch(
                                handleRequestQuotationActivityLogs({
                                    check: "addUpdate",
                                    id: `Quantity`,
                                    newLog: value,
                                    updatedBy: userData?.name,
                                    prevValue: singleRequestQuotation?.items?.[index]?.quantity ??
                                    singleRequestQuotation?.[index]?.quantity ?? "-",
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
            name: "Basic Rate (as per Stock UO)",
            sortable: false,
            omit: false,
            // width: '6.25rem',
            selector: (row, index) => (
                <TextField
                    name={`items[${index}].price`}
                    type="number"
                    disabled={isViewOnly}
                    variant="outlined"
                    // value={row?.price || 0}
                    value={watch(`items[${index}].price`)}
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
                        const value = e.target.value;
                        // Regex to allow positive numbers with optional decimal
                        const regex = /^[0-9]*\.?[0-9]*$/;

                        if (!regex.test(value)) {
                            return; // Exit if the value doesn't match the regex
                        }
                        // dispatch(handleAddQuantity({ check: "price", value: row, price: value }))
                        setValue(`items[${index}].price`, value);
                        setIsDraft(true);
                        if (id) {
                            dispatch(
                                handleRequestQuotationActivityLogs({
                                    check: "addUpdate",
                                    id: `Price`,
                                    newLog: value,
                                    updatedBy: userData?.name,
                                    prevValue: singleRequestQuotation?.items?.[index]?.price ??
                                    singleRequestQuotation?.[index]?.price ?? "-",
                                })
                            )
                        }
                    }}
                />
            )
        },
        {
            name: <IconButton 
            disabled={isViewOnly}
            onClick={() => {
              setOpen(!open);
            }}>
                <Settings />
            </IconButton>,
            button: true,
            selector: (row, index) => (
                // isViewOnly ? "" : 
                <IconButton 
                    disabled={isViewOnly}
                    IconButton 
                    onClick={() => handleDeleteItem(row, index)} 
                >
                <Delete />
                </IconButton>
            )
        }
    ]

    const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));
    const handleCheckboxChange = (columnName) => {
        // Toggle the visibility of the column
        setOmittedColumns((prevColumns) =>
        prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
        );
    };
    return (
        <>
        <StyledDataTable
            keyField="id"
            data={tableData}
            columns={visibleColumns}
            customStyles={customStyles}
        />
        <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColumns}
        omittedColumns={omittedColumns}
        preDisabled={['#', 'Target Warehouse', 'Item Code', 'UOM']}
        handleCheckboxChange={handleCheckboxChange}
      />
      </>
    )
}

export default ProductMaterialTable