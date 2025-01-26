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
import { handleAddItemsPurchaseOrder, removePurchaseOrdersItems } from "../config/PurchaseOrderSlice";

const ProductMaterialRequestVendorQoutationTable = ({setIsDraft , isViewOnly}) => {
    const dispatch = useDispatch();
    const { userData } = useSelector((state) => state.AuthSlice);
    const { productMaterialRequestvendorQoutationData } = useSelector(state => state.PurchaseOrderSlice);
    const userMaxDisc = parseFloat(userData?.user_settings?.max_discount) || 0;
    
    const handleQty = (index, newValue) => {
        setIsDraft(true)
        dispatch(handleAddItemsPurchaseOrder({
            check: "QTY",
            newValue,
            index
        }))

    }

    const handlePrice = (index, newValue) => {
        if (newValue < 0) return;
        dispatch(handleAddItemsPurchaseOrder({
            check: "PRICE", newValue, index
        }));

        setIsDraft(true)
    }

    const handleDiscAmount = (index, newValue) => {
        if (newValue < 0) return;

        dispatch(handleAddItemsPurchaseOrder({
            check: "DISC_AMT", index, newValue, userMaxDisc,
        }));
        setIsDraft(true)

    }

    const handleDiscType = (index, newValue) => {
        dispatch(handleAddItemsPurchaseOrder({
            check: "DISC_TYPE", index, newValue
        }));

    }

    const removeItem = (row) => {
        dispatch(removePurchaseOrdersItems(row?.item_id));
        setIsDraft(true)
    }

    const tableColumns = [
        {
            name: "Code",
            sortable: false,
            omit: false,
            selector: (row) => {
                if (row?.reference_section === "Product") {
                    return `PRDT-${row?.code}`;
                } else if (row?.reference_section === "Material Request Product") {
                    return `MR-${row?.code}`;
                } else if (row?.reference_section === "Request For Quotation") {
                    return `QUO-${row?.code}`;
                } else {
                    return `POR-${row?.code}` || "-";
                }
            }
        },
        {
            name: "Type",
            sortable: false,
            omit: false,
            selector: row => row?.reference_section || "-",
        },
        {
            name: "Desc.",
            sortable: false,
            omit: false,
            selector: (row) => `${row?.product_name ?? "-"} ` || "-"
        },
        {
            name: "Price",
            sortable: false,
            omit: false,
            selector: (row) => row?.price ?? 0,
            cell: (row, index) => {
                return (
                    <TableInputWrapper>
                        <MuiTextField
                            inputValue={Math.round(row?.price)}
                            disabled={isViewOnly}
                            type="number"
                            changehandler={(newValue) => handlePrice(index, newValue)}
                        />
                    </TableInputWrapper>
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
                    <TableInputWrapper>
                        <MuiTextField
                            inputValue={Math.round(row?.quantity)}
                            type="number"
                            disabled={isViewOnly}
                            changehandler={(newValue) => handleQty(index, newValue)}
                        />
                    </TableInputWrapper>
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
                return (
                    <TableInputWrapper>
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
                    </TableInputWrapper>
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
            name: <IconButton >
                <Settings />
            </IconButton>,
            button: true,
            selector: (row) => (
                isViewOnly ? "" : <IconButton onClick={() => removeItem(row)}>
                    <Delete />
                </IconButton>
            )
        }
    ]
    return (
        <Box sx={tableInputStyle}>
            <StyledDataTable
                title={""}
                data={productMaterialRequestvendorQoutationData}
                columns={tableColumns}
                customStyles={customStyles}
            />
        </Box>
    )
}

export default ProductMaterialRequestVendorQoutationTable