import React, { useEffect, useState } from 'react';
import { Delete, Settings } from "@mui/icons-material";
import { Box, IconButton, MenuItem } from "@mui/material";
import DataTable from "react-data-table-component"
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux"
import MuiSelect from "src/components/form/MuiSelect";
import MuiTextField from "src/components/form/MuiTextField";
import { customStyles } from "src/features/billing-new/invoices/invoice-table"
import { StyledDataTable, tableInputStyle, TableInputWrapper } from "src/services/shared/sharedStyle";
import { fNumber } from "src/utils/formatNumber";
import { handleAddProductVendorQoutation, RemoveItems } from "../config/VendorQoutationSlice";
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import { useParams } from 'react-router-dom'
import { getDiscountAmount, getFixedAmount, getGrossAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';

const ProductMaterialRequestQoutationTable = ({ setIsDraft, isViewOnly, wareHouseBusinessUnit, control, productList, tableData, remove, setValue, watch }) => {
    const dispatch = useDispatch();
    const id = useParams()
    // const { productMaterialRequestQoutationVendor } = useSelector(state => state.VendorQoutationSlice);
    const { userData } = useSelector((state) => state.AuthSlice);
    const userMaxDisc = parseFloat(userData?.user_settings?.max_discount) || 0;
    const [open, setOpen] = useState(false);
    const [omittedColumns, setOmittedColumns] = useState([]);  
    
    useEffect(() => {
        const totals = calculateTotals(watch("items"));        
        setValue("discount_amount", totals.discount_amount);
        setValue("net_amount", totals.net_amount);
        setValue("net_before_vat", totals.net_before_vat);
        setValue("quantity", totals.quantity);
        setValue("vat_amount", totals.vat_amount);
        setValue("gross_amount", totals.gross_amount);
    }, [watch("items")]); 

    const calculateTotals = (items) => {
        return items.reduce(
            (totals, item) => {
            totals.discount_amount += parseFloat(item.discount_amount || 0);
            totals.net_amount += parseFloat(item.net_amount || 0);
            totals.net_before_vat += parseFloat(item.net_before_vat || 0);
            totals.quantity += parseFloat(item.quantity || 0);
            totals.vat_amount += parseFloat(item.vat_amount || 0);
            totals.gross_amount += parseFloat(item.gross_amount || 0);
            return totals;
            },
            {
            discount_amount: 0,
            net_amount: 0,
            net_before_vat: 0,
            quantity: 0,
            vat_amount: 0,
            gross_amount: 0,
            }
        );
    };

    const handleQty = (index, newValue) => {
        // dispatch(handleAddProductVendorQoutation({
        //     check: "QTY",
        //     newValue,
        //     index
        // }))
        // setIsDraft(true);
        updateItemCalculation({ index, field: "quantity", value: newValue, watch, setValue, userMaxDisc });
        setIsDraft(true);
    }

    const handlePrice = (index, newValue) => {
        // if (newValue < 0) return;
        // dispatch(handleAddProductVendorQoutation({
        //     check: "PRICE", newValue, index
        // }));
        // setIsDraft(true);
        if (newValue < 0) return;
        updateItemCalculation({ index, field: "price", value: newValue, watch, setValue, userMaxDisc });
        setIsDraft(true);
    }

    const handleDiscAmount = (index, newValue) => {
        // if (newValue < 0) return;

        // dispatch(handleAddProductVendorQoutation({
        //     check: "DISC_AMT", index, newValue, userMaxDisc,
        // }));
        // setIsDraft(true);
        updateItemCalculation({ index, field: "discount_amount", value: newValue, watch, setValue, userMaxDisc });
        setIsDraft(true);
    }

    const handleDiscType = (index, newValue) => {
        // dispatch(handleAddProductVendorQoutation({
        //     check: "DISC_TYPE", index, newValue
        // }));
        // setIsDraft(true);
        updateItemCalculation({ index, field: "discount_type", value: newValue, watch, setValue, userMaxDisc });
        setIsDraft(true);
    }

    const updateItemCalculation = ({ index, field, value, watch, setValue, userMaxDisc }) => {
        const items = [...watch("items")];
        const item = items[index];
        if (!item) return;

        // Update field
        if (field === "price") {
            item.price = value || 0;
        } else if (field === "quantity") {
            item.quantity = value || 0;
        } else if (field === "discount") {
            item.discount = value || 0;
            item.discount_amount = (item.gross_amount * item.discount) / 100;
        } else if (field === "discount_amount") {
            if (value > (userMaxDisc * item.gross_amount) / 100) {
            toast.warn(`Maximum discount limit is ${(userMaxDisc * item.gross_amount) / 100}.`);
            return;
            }
            item.discount_amount = value;
            item.discount = (+value / +item.gross_amount) * 100;
        } else if (field === "discount_type") {
            item.discount_type = value;
        }

        // Recalculate all derived values
        item.gross_amount = getGrossAmount(item.quantity || 0, item.price || 0);

        if (item.discount_type === "%") {
            item.net_before_vat =
            item.discount === 0 || item.discount_amount === 0
                ? item.gross_amount
                : getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100);
        } else {
            item.net_before_vat = getFixedAmount(item.gross_amount - item.discount_amount);
        }

        item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
        item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount);

        // Force react-hook-form to recognize the array change
        const updatedItems = [...items];
        updatedItems[index] = item;
        setValue("items", updatedItems);
    };

    // const updateItemCalculation = ({ index, field, value, watch, setValue, userMaxDisc }) => {
    // const items = [...watch("items")];
    // const item = items[index];
    // if (!item) return;

    // if (field === "price") {
    //     item.price = value;
    // } else if (field === "quantity") {
    //     item.quantity = value;
    // } else if (field === "discount") {
    //     item.discount = value;
    //     item.discount_amount = (item.gross_amount * value) / 100;
    // } else if (field === "discount_amount") {
    //     if (value > (userMaxDisc * item.gross_amount) / 100) {
    //     toast.warn(`Maximum discount limit is ${(userMaxDisc * item.gross_amount) / 100}.`);
    //     return;
    //     }
    //     item.discount_amount = value;
    //     item.discount = (+value / +item.gross_amount) * 100;
    // } else if (field === "discount_type") {
    //     item.discount_type = value;
    // }

    // // Always recalculate
    // item.gross_amount = getGrossAmount(item.quantity || 1, item.price || 0);

    // if (item.discount_type === "%") {
    //     item.net_before_vat =
    //     item.discount === 0 || item.discount_amount === 0
    //         ? item.gross_amount
    //         : getFixedAmount(item.gross_amount - (item.gross_amount * item.discount) / 100);
    // } else {
    //     item.net_before_vat = getFixedAmount(item.gross_amount - item.discount_amount);
    // }

    // item.vat_amount = getFixedAmount((item.net_before_vat * item.vat) / 100);
    // item.net_amount = getFixedAmount(item.net_before_vat + item.vat_amount);

    // // setValue(`items[${index}]`, item);
    // const updatedItems = [...watch("items")];
    // updatedItems[index] = item;
    // setValue("items", updatedItems);
    // };

    const removeItem = (row, index) => {
        // dispatch(RemoveItems(row?.item_id));
        if(!isViewOnly) {
            remove(index)
            setIsDraft(true);
        }
        
    }

    const resetSingleItemFields = (index, watch, setValue) => {
        const items = [...watch("items")];

        const item = items[index];
        if (!item) return;

        item.price = 0;
        item.quantity = 1;
        item.gross_amount = 0;
        item.discount = 0;
        item.discount_amount = 0;
        item.vat = 0;
        item.vat_amount = 0;
        item.net_before_vat = 0;
        item.net_amount = 0;
        item.tax_id = "";
        item.unit_of_measure_id = null;

        items[index] = item;

        setValue("items", items);
    };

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
            width: '10rem',
            allowOverflow: true,
            cell: row => row?.reference_code ? row?.reference_code + " - " + row?.reference_section : row?.reference_section,
        },
        {
            name: "Target Warehouse",
            sortable: false,
            omit: false,
            width: '13rem',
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
                        // changehandler={(newValue) => handleTargetWarehouse(index, newValue)}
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
        },
        {
            name: 'Item Code',
            sortable: false,
            omit: false,
            width: '15rem',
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
                        // changehandler={(newValue) => handleItemCode(index, newValue)}
                        // changehandler={newValue => {
                        //     setIsDraft(true)
                        //     setValue(`items[${index}].price`, 0);
                        //     setValue(`items[${index}].unit_of_measure_id`, null);
                        //     setValue(`items[${index}].tax_id`, newValue?.tax_information?.id) || "";
                        //     setValue(`items[${index}].vat`, newValue?.tax_information?.precentage || "");
                        //     if (id) {
                        //         // dispatch(
                        //         //     handleRequestQuotationActivityLogs({
                        //         //         check: "addUpdate",
                        //         //         id: `Target Warehouse`,
                        //         //         newLog: newValue?.name,
                        //         //         updatedBy: userData?.name,
                        //         //         prevValue: singleRequestQuotation?.items?.[index]?.target_warehouse_information ??
                        //         //         singleRequestQuotation?.[index]?.target_warehouse_information ?? "-",
                        //         //     })
                        //         // )
                        //     }
                        // }}
                        changehandler={newValue => {
                        setIsDraft(true);

                        if (!newValue) {
                            // If item_code is removed, reset all calculation-related fields
                            setValue(`items[${index}].price`, "");
                            setValue(`items[${index}].unit_of_measure_id`, null);
                            setValue(`items[${index}].tax_id`, "");
                            setValue(`items[${index}].vat`, 0);
                            setValue(`items[${index}].gross_amount`, 0);
                            setValue(`items[${index}].discount`, 0);
                            setValue(`items[${index}].discount_amount`, 0);
                            setValue(`items[${index}].net_before_vat`, 0);
                            setValue(`items[${index}].vat_amount`, 0);
                            setValue(`items[${index}].net_amount`, 0);
                            resetSingleItemFields(index, watch, setValue);
                            return;
                        }

                        // If a new item_code is selected, reset UOM and VAT but keep structure
                        setValue(`items[${index}].price`, 0);
                        setValue(`items[${index}].unit_of_measure_id`, null);
                        setValue(`items[${index}].tax_id`, newValue?.tax_information?.id || "");
                        setValue(`items[${index}].vat`, newValue?.tax_information?.precentage || "");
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
            name: "UOM",
            sortable: false,
            omit: false,
            width: '13rem',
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
                        // changehandler={(newValue) => handleUnitOfMeasureId(index, newValue)}
                        changehandler={newValue => {
                            setIsDraft(true);
                            setValue(`items[${index}].price`, newValue?.price ? `${newValue?.price}` : "");
                            updateItemCalculation({ index, field: "price", value: newValue?.price || 0, watch, setValue, userMaxDisc });
                            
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
            name: "Price",
            sortable: false,
            omit: false,
            selector: (row) => row?.price ?? "",
            cell: (row, index) => {
                return (
                    // <TableInputWrapper>
                        <MuiTextField
                            inputValue={row?.price ? Math.round(row?.price): ""}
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
            // conditionalCellStyles: [
            //     {
            //         when: (row) => row?.quantity,
            //         style: {
            //             padding: '0',
            //         },
            //     },
            // ],
        },
        {
            name: 'Gross',
            sortable: false,
            omit: false,
            selector: (row) => fNumber(row?.gross_amount) || 0,
        },
        {
            name: 'Discount',
            sortable: false,
            omit: false,
            width: '10rem',
            selector: (row) =>  row?.discount_amount || "",
            // selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
            cell: (row, index) => {
                return (
                    <TableInputWrapper>
                    
                        <MuiTextField
                            disabled={isViewOnly}
                            inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
                            // inputValue={Number(
                            //     getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
                            // ).toString()}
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
                    
                    </TableInputWrapper>
                );
            },
            // conditionalCellStyles: [
            //     {
            //         when: (row) => row?.discount >= 0 || !row?.discount,
            //         style: {
            //             padding: '0',
            //             minWidth: '12rem',
            //         },
            //     },
            // ],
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
            name: <IconButton 
                disabled={isViewOnly}
                onClick={() => {
                setOpen(!open);
                }}
            >
                <Settings />
            </IconButton>,
            button: true,
            // selector: (row, index) => (
            //     isViewOnly ? "" : (<IconButton onClick={() => removeItem(row, index)}>
            //         <Delete />
            //     </IconButton>)
            // )
            selector: (row, index) => (
                <IconButton 
                    disabled={isViewOnly}
                    IconButton 
                    onClick={() => removeItem(row, index)} 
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
        <Box sx={tableInputStyle}>
            <StyledDataTable
                title={""}
                keyField="id"
                data={tableData}
                columns={visibleColumns}
            />
            <DataTableSettingModal
                open={open}
                close={() => setOpen(false)}
                tableColums={tableColumns}
                omittedColumns={omittedColumns}
                preDisabled={['#', 'Target Warehouse', 'Item Code', 'UOM', "Type"]}
                handleCheckboxChange={handleCheckboxChange}
            />
        </Box>
    )
}

export default ProductMaterialRequestQoutationTable