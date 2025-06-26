import React, { useEffect, useState } from 'react';
import { Box, IconButton, MenuItem } from "@mui/material";
import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
import MuiTextField from "src/components/form/MuiTextField"
import { StyledDataTable, tableInputStyle, TableInputWrapper } from "src/services/shared/sharedStyle"
import { fNumber } from "src/utils/formatNumber"
// import { handleUpdateQuantity } from "../config/PurchaseReceiptSlice"
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import { toast } from 'react-toastify';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { getDiscountAmount, getFixedAmount, getGrossAmount } from 'src/constants/helper';
import { Delete, Settings } from "@mui/icons-material";
import MuiSelect from "src/components/form/MuiSelect";

const PurchaseReceiptItemsTable = ({setIsDraft , isViewOnly, wareHouseBusinessUnit, control, productList, tableData, remove, setValue, watch}) => {

    const dispatch = useDispatch();
    const { userData } = useSelector((state) => state.AuthSlice);

    const userMaxDisc = parseFloat(userData?.user_settings?.max_discount) || 0;

    const [omittedColumns, setOmittedColumns] = useState([]);  
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const totals = calculateTotals(watch("items"));        
        setValue("discount_amount", totals?.discount_amount || "");
        setValue("net_amount", totals?.net_amount || "");
        setValue("net_before_vat", totals?.net_before_vat || "");
        setValue("quantity", totals?.quantity || "");
        setValue("vat_amount", totals?.vat_amount || "");
        setValue("gross_amount", totals?.gross_amount || "");
    }, [watch("items")]); 
    
    const calculateTotals = (items) => {
        if(items) {
            return items.reduce(
                (totals, item) => {
                totals.discount_amount += parseFloat(item?.discount_amount || 0);
                totals.net_amount += parseFloat(item?.net_amount || 0);
                totals.net_before_vat += parseFloat(item?.net_before_vat || 0);
                totals.quantity += parseFloat(item?.quantity || 0);
                totals.vat_amount += parseFloat(item?.vat_amount || 0);
                totals.gross_amount += parseFloat(item?.gross_amount || 0);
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
        }
        
    };

    // const handleQty = (index, newValue) => {
    //     // dispatch(handleAddProductVendorQoutation({
    //     //     check: "QTY",
    //     //     newValue,
    //     //     index
    //     // }))
    //     // setIsDraft(true);
    //     updateItemCalculation({ index, field: "quantity", value: newValue, watch, setValue, userMaxDisc });
    //     setIsDraft(true);
    // }
    const handleQty = (index, newValue) => {
        const items = [...watch("items")];
        const item = items[index];

        if (item?.reference_section === "Purchase Order") {
            const actualStock = parseFloat(item.actual_stock_quantity || 0);
            const enteredQty = parseFloat(newValue || 0);

            if (enteredQty > actualStock) {
                toast.warning(`Quantity cannot exceed actual stock quantity of ${actualStock}`);
                return;
            }
        }

        updateItemCalculation({ index, field: "quantity", value: newValue, watch, setValue, userMaxDisc });
        setIsDraft(true);
    };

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
            item.quantity = value || "";
        } else if (field === "discount") {
            item.discount = value || "";
            item.discount_amount = (item.gross_amount * item.discount) / 100;
        } else if (field === "discount_amount") {
            if (value > (userMaxDisc * item.gross_amount) / 100) {
            toast.warn(`Maximum discount limit is ${(userMaxDisc * item.gross_amount) / 100}.`);
            return;
            }
            item.discount_amount = value || "";
            item.discount = value || "";
            // item.discount = (+value / +item.gross_amount) * 100;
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

    const removeItem = (row, index) => {
        if(!isViewOnly) {
            remove(index)
            setIsDraft(true);
        }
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
                        changehandler={newValue => {
                            setIsDraft(true)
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
                        changehandler={newValue => {
                        setIsDraft(true);

                        if (!newValue) {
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
                            setValue(`items[${index}].product_name`, "");
                            setValue(`items[${index}].product_code`, "");
                            resetSingleItemFields(index, watch, setValue);
                            return;
                        }

                        setValue(`items[${index}].price`, 0);
                        setValue(`items[${index}].unit_of_measure_id`, null);
                        setValue(`items[${index}].tax_id`, newValue?.tax_information?.id || "");
                        setValue(`items[${index}].vat`, newValue?.tax_information?.precentage || "");
                        setValue(`items[${index}].product_name`, newValue?.product_name || "");
                        setValue(`items[${index}].product_code`, newValue?.product_code || "");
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
                        getOptionLabel={(option) => option?.unit_type_id ? `${option?.unit_type}` : ""}
                        list={row?.item_code?.unit_types || []}
                        value={row?.item_code}
                        isOptionEqualToValue={(option, value) => option.unit_type_id === value?.unit_type_id}
                        changehandler={newValue => {
                            setIsDraft(true);
                            setValue(`items[${index}].price`, newValue?.price ? `${newValue?.price}` : "");
                            updateItemCalculation({ index, field: "price", value: newValue?.price, watch, setValue, userMaxDisc });                            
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
            selector: (row) => row?.price ?? 0,
            cell: (row, index) => {
                return (
                    // <TableInputWrapper>
                        <MuiTextField
                            inputValue={Math.round(row?.price)}
                            disabled={isViewOnly || row?.reference_section === "Purchase Order" ? true: false || (row?.unit_of_measure_id ? false : true)}
                            type="number"
                            changehandler={(newValue) => handlePrice(index, newValue)}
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
            name: 'Qty',
            sortable: false,
            omit: false,
            selector: (row) => row?.quantity || 1,
            cell: (row, index) => {
                return (
                    // <TableInputWrapper>
                        <MuiTextField
                            // inputValue={Math.round(row?.quantity)}
                            inputValue={row?.quantity}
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
            selector: (row) => fNumber(row?.gross_amount) || 0,
        },
        {
            name: 'Discount',
            sortable: false,
            omit: false,
             width: '10rem',
            selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
            cell: (row, index) => {
                return (
                    <TableInputWrapper>
                    
                        <MuiTextField
                            disabled={(isViewOnly) || (row?.item_code ? false : true)}
                            // inputValue={Number(
                            //     getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
                            // ).toString()}
                            inputValue={row?.discount_type === '%' ? row?.discount?.toString() || "" : row?.discount_amount?.toString() || ""}
                            type="number"
                            changehandler={(newValue) => handleDiscAmount(index, newValue)}
                        />
                        <Box className="discDropDown">
                            <MuiSelect
                                disabled={(isViewOnly) || (row?.item_code ? false : true)}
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
            selector: (row, index) => (
                // isViewOnly ? "" : <IconButton onClick={() => removeItem(row, index)}>
                //     <Delete />
                // </IconButton>
                <IconButton 
                    disabled={isViewOnly}
                    IconButton 
                    onClick={() => removeItem(row, index)} 
                >
                <Delete />
                </IconButton>
            )
        }
        // {
        //     name: "Price",
        //     sortable: false,
        //     omit: false,
        //     selector: (row) => fNumber(row?.price) || "-"
        // },
        // {
        //     name: 'Qty',
        //     sortable: false,
        //     omit: false,
        //     selector: (row) => row?.quantity || 0,
        //     cell: (row, index) => {
        //     return (
        //         <TableInputWrapper>
        //         <MuiTextField
        //             inputValue={Math.round(row?.quantity)}
        //                 type="number"
        //                 disabled={isViewOnly}
        //             changehandler={(newValue) => handleQty(newValue, index)}
        //         />
        //         </TableInputWrapper>
        //     );
        //     },
        //     conditionalCellStyles: [
        //     {
        //         when: (row) => row?.quantity ,
        //         style: {
        //         padding: '0',
        //         },
        //     },
        //     ],
        // },
        // {
        //     name: "Gross Amt.",
        //     sortable: false,
        //     omit: false,
        //     selector: row => fNumber(row?.gross_amount) ||0
        // },
        // {
        //     name: "Discount",
        //     sortable: false,
        //     omit: false,
        //     selector: row => `${fNumber(row?.discount)} %` || ""
        // },
        // {
        //     name: "Vat (%)",
        //     sortable: false,
        //     omit: false,
        //     selector:row=> row?.vat || 0,
        // },
        // {
        //     name: "Vat Amt.",
        //     sortable: false,
        //     omit: false,
        //     selector: row => fNumber(row?.vat_amount || 0)
        // },
        // {
        //     name: "Net Amt.",
        //     sortable: false,
        //     omit: false,
        //     selector:row => fNumber(row?.net_amount || 0)
        // },
        // {
        //     name: <IconButton 
        //         disabled={isViewOnly}
        //         onClick={() => {
        //         setOpen(!open);
        //         }}
        //     >
        //         <Settings />
        //     </IconButton>,
        //     button: true,
        //     selector: (row, index) => (
        //         <IconButton 
        //             disabled={isViewOnly}
        //             IconButton 
        //             onClick={() => removeItem(row, index)} 
        //         >
        //         <Delete />
        //         </IconButton>
        //     )
        // }
    ]

    const handleCheckboxChange = (columnName) => {
        setOmittedColumns((prevColumns) =>
        prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
        );
    };

    return (
        <>
            <Box sx={tableInputStyle} >
                <StyledDataTable
                    data={tableData}
                    keyField="id"
                    columns={tableColumns}
                    direction="auto"
                    responsive
                    subHeaderAlign="right"
                    fixedHeader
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
        </>
    )
}

export default PurchaseReceiptItemsTable