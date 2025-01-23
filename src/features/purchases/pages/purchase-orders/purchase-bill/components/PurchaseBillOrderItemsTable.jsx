import { Box } from "@mui/material"
import { useDispatch } from "react-redux"
import { useSelector } from "react-redux"
import MuiTextField from "src/components/form/MuiTextField"
import { StyledDataTable, tableInputStyle, TableInputWrapper } from "src/services/shared/sharedStyle"
import { fNumber } from "src/utils/formatNumber"
import { handleUpdateQuantity } from "../config/PurchaseBillSlice"

const PurchaseBillOrderItemsTable = ({setIsDraft, isViewOnly}) => {

    const dispatch = useDispatch();

    const { purchaseOrderBillItems } = useSelector(state => state.PurchaseBillSlice);

    const handleQty = (newValue, index) => {
        setIsDraft(true);
        dispatch(handleUpdateQuantity({
            check: "QTY",
            newValue,
            index
        }))
    }
    const tableColumns = [
        {
            name: "Code",
            sortable: false,
            omit: false,
            selector: (row) => `POR-${row?.product_code}` || "-"
        },
        {
            name: "Desc.",
            sortable: false,
            omit: false,
            selector: (row) => row?.name || "-"
        },
        {
            name: "Price",
            sortable: false,
            omit: false,
            selector: (row) => fNumber(row?.price) || "-"
        },
        {
            name: 'Qty',
            sortable: false,
            omit: false,
            selector: (row) => row?.quantity || 0,
            cell: (row, index) => {
            return (
                <TableInputWrapper>
                <MuiTextField
                    inputValue={Math.round(row?.quantity)}
                        type="number"
                        disabled={isViewOnly}
                    changehandler={(newValue) => handleQty(newValue, index)}
                />
                </TableInputWrapper>
            );
            },
            conditionalCellStyles: [
            {
                when: (row) => row?.quantity ,
                style: {
                padding: '0',
                },
            },
            ],
        },
        {
            name: "Gross Amt.",
            sortable: false,
            omit: false,
            selector: row => fNumber(row?.gross_amount) ||0
        },
        {
            name: "Discount",
            sortable: false,
            omit: false,
            selector: row => `${fNumber(row?.discount)} %` || ""
        },
        {
            name: "Vat (%)",
            sortable: false,
            omit: false,
            selector:row=> row?.vat || 0,
        },
        {
            name: "Vat Amt.",
            sortable: false,
            omit: false,
            selector: row => fNumber(row?.vat_amount || 0)
        },
        {
            name: "Net Amt.",
            sortable: false,
            omit: false,
            selector:row => fNumber(row?.net_amount || 0)
        }
    ]
  return (
      <>
          <Box sx={tableInputStyle} >
              <StyledDataTable
                  data={purchaseOrderBillItems}
                  columns={tableColumns}
                  direction="auto"
                  responsive
                  subHeaderAlign="right"
                  fixedHeader
              />
        </Box>
      </>
  )
}

export default PurchaseBillOrderItemsTable