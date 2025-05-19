import React, { useEffect, useState } from 'react'
import { Delete, Settings } from "@mui/icons-material";
import { Box, IconButton, MenuItem } from "@mui/material";
import DataTable from "react-data-table-component"
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux"
import MuiSelect from "src/components/form/MuiSelect";
import MuiTextField from "src/components/form/MuiTextField";
import { getFixedAmount } from "src/constants/helper";
import { customStyles } from "src/features/billing-new/invoices/invoice-table"
import { StyledDataTable, tableInputStyle, TableInputWrapper } from "src/services/shared/sharedStyle";
import { fNumber } from "src/utils/formatNumber";
import { handleAddProductVendorQoutation, RemoveItems } from "../config/VendorQoutationSlice";
import { GetWarehouseWithBusinessUnit } from 'src/features/Inventory/pages/warehouse/configs/InventoryWhereHouseApi'
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import { useParams } from 'react-router-dom'

const ProductMaterialRequestQoutationTable = ({ setIsDraft, isViewOnly, control, setValue, watch, productList }) => {
    const dispatch = useDispatch();
    const id = useParams()
    const { productMaterialRequestQoutationVendor } = useSelector(state => state.VendorQoutationSlice);
    const { userData, roleHasPermissionList } = useSelector((state) => state.AuthSlice);
    const { wareHouseBusinessUnit } = useSelector(state => state.InventoryWhereHouseSlice);
    const userMaxDisc = parseFloat(userData?.user_settings?.max_discount) || 0;
    
    useEffect(() => {
        if (watch("business_unit_id")) {
            dispatch(GetWarehouseWithBusinessUnit(watch("business_unit_id")?.id))
        }
    }, [watch("business_unit_id")])

    const handleQty = (index, newValue) => {
        dispatch(handleAddProductVendorQoutation({
            check: "QTY",
            newValue,
            index
        }))
        setIsDraft(true);
    }

    const handlePrice = (index, newValue) => {
        if (newValue < 0) return;
        dispatch(handleAddProductVendorQoutation({
            check: "PRICE", newValue, index
        }));
        setIsDraft(true);
    }

    const handleDiscAmount = (index, newValue) => {
        if (newValue < 0) return;

        dispatch(handleAddProductVendorQoutation({
            check: "DISC_AMT", index, newValue, userMaxDisc,
        }));
        setIsDraft(true);
    }

    const handleDiscType = (index, newValue) => {
        dispatch(handleAddProductVendorQoutation({
            check: "DISC_TYPE", index, newValue
        }));
        setIsDraft(true);
    }

    const removeItem = (row) => {
        dispatch(RemoveItems(row?.item_id));
        setIsDraft(true);
    }

    const tableColumns = [
        {
            name: "#",
            sortable: false,
            omit: false,
            selector: (_, index) => `${index + 1}` || "-",
            width: '4rem',
        },
        {
            name: "Type",
            sortable: false,
            omit: false,
            selector: row => row?.reference_section || "-",
        },
        {
            name: "Target Warehouse",
            sortable: false,
            omit: false,
            width: '200px',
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
                        changehandler={newValue => {
                            setIsDraft(true)
                            // if (id) {
                            //     dispatch(
                            //         handleRequestQuotationActivityLogs({
                            //             check: "addUpdate",
                            //             id: `Target Warehouse`,
                            //             newLog: newValue?.name,
                            //             updatedBy: userData?.name,
                            //             prevValue: singleRequestQuotation?.items?.[index]?.target_warehouse_information ??
                            //             singleRequestQuotation?.[index]?.target_warehouse_information ?? "-",
                            //         })
                            //     )
                            // }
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
            // width: "12rem"
        },
         {
                    name: 'Item Code',
                    sortable: false,
                    omit: false,
                    width: '250px',
                    allowOverflow: true,
                    selector: (row, index) => {
                        return (
                            <MuiAutoComplete
                                disabled={isViewOnly}
                                isTable
                                name={`item_code`}
                                list={productList || []}
                                getOptionLabel={(option) => option?.product_name ? `${option?.product_code} - ${option?.product_name}` : ""}
                                isOptionEqualToValue={(option, value) => option.name === value?.name}
                                changehandler={newValue => {
                                    setIsDraft(true)
                                    // setValue(`items[${index}].price`, 0);
                                    // setValue(`items[${index}].unit_of_measure_id`, null);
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
                    width: '200px',
                    allowOverflow: true,
                    selector: (row, index) => {
                        return (
                            <MuiAutoComplete
                                disabled={(isViewOnly) || (row?.item_code ? false : true)}
                                isTable
                                name={`unit_of_measure_id`}
                                getOptionLabel={(option) => option?.unit_type_id ? `${option?.unit_type_id} - ${option?.unit_type}` : ""}
                                list={row?.item_code?.unit_types || []}
                                value={row?.item_code}
                                changehandler={newValue => {
                                    setIsDraft(true);
                                    // setValue(`items[${index}].price`, newValue?.price ? `${newValue?.price}` : "");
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
        // {
        //     name: "Desc.",
        //     sortable: false,
        //     omit: false,
        //     selector: (row) => `${row?.product_name ?? "-"} ` || "-"
        // },
        {
            name: "Price",
            sortable: false,
            omit: false,
            selector: (row) => row?.price ?? 0,
            cell: (row, index) => {
                return (
                    // <TableInputWrapper>
                        <MuiTextField
                            inputValue={Math.round(row?.price)}
                            disabled={isViewOnly}
                            type="number"
                            changehandler={(newValue) => handlePrice(index, newValue)}
                        />
                    // </TableInputWrapper>
                )
            },
            conditionalCellStyles: [
                {
                    when: (row) => row?.quantity,
                    style: {
                        padding: '0',
                    },
                },
            ],
        },
        {
            name: 'Qty',
            sortable: false,
            omit: false,
            selector: (row) => row?.quantity || 1,
            cell: (row, index) => {
                return (
                    // <TableInputWrapper>
                        <MuiTextField
                            inputValue={Math.round(row?.quantity)}
                            type="number"
                            disabled={isViewOnly}
                            changehandler={(newValue) => handleQty(index, newValue)}
                        />
                    // </TableInputWrapper>
                )
            },
            conditionalCellStyles: [
                {
                    when: (row) => row?.quantity,
                    style: {
                        padding: '0',
                    },
                },
            ],
        },
        {
            name: 'Gross',
            sortable: false,
            selector: (row) => fNumber(row?.gross_amount) || 0,
        },
        {
            name: 'Discount',
            sortable: false,
            omit: false,
            selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
            cell: (row, index) => {
                return (<>
                    {/* <TableInputWrapper> */}
                        <MuiTextField
                            disabled={isViewOnly}
                            inputValue={Number(
                                getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
                            ).toString()}
                            type="number"
                            changehandler={(newValue) => handleDiscAmount(index, newValue)}
                        />
                        <Box className="discDropDown">
                            <MuiSelect
                                disabled={isViewOnly}
                                label=""
                                name="discountType"
                                value={row?.discount_type || '%'}
                                changeHandler={(newValue) => handleDiscType(index, newValue)}
                            >
                                {['%', 'AMT'].map((option) => (
                                    <MenuItem key={option} value={option}>
                                        {option}
                                    </MenuItem>
                                ))}
                            </MuiSelect>
                        </Box>
                        </>
                    // </TableInputWrapper>
                );
            },
            conditionalCellStyles: [
                {
                    when: (row) => row?.discount >= 0 || !row?.discount,
                    style: {
                        padding: '0',
                        minWidth: '12rem',
                    },
                },
            ],
        },
        {
            name: 'VAT %',
            sortable: false,
            selector: (row) => fNumber(row?.vat) || 0,
        },
        {
            name: 'VAT Amt.',
            sortable: false,
            selector: (row) => fNumber(row?.vat_amount) || 0,
        },
        {
            name: 'Net Amt.',
            sortable: false,
            selector: (row) => fNumber(row?.net_amount) || 0,
        },
        {
            name: <IconButton disabled={isViewOnly}>
                <Settings />
            </IconButton>,
            button: true,
            selector: (row) => (
                isViewOnly ? "" : (<IconButton onClick={() => removeItem(row)}>
                    <Delete />
                </IconButton>)
            )
        }
    ]
    return (
        <Box sx={tableInputStyle}>
            <StyledDataTable
                title={""}
                data={productMaterialRequestQoutationVendor}
                columns={tableColumns}
            />
        </Box>
    )
}

export default ProductMaterialRequestQoutationTable