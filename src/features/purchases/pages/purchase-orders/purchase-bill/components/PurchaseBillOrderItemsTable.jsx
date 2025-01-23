import { Box } from "@mui/material"
import MuiTextField from "src/components/form/MuiTextField"
import { StyledDataTable, tableInputStyle, TableInputWrapper } from "src/services/shared/sharedStyle"
import { fNumber } from "src/utils/formatNumber"

const PurchaseBillOrderItemsTable = ({ tableData }) => {
    const tableColumns = [
        {
            name: "Code",
            sortable: false,
            omit: false,
            selector: (row) => `POR-${row?.product_information?.product_code}` || "-"
        },
        {
            name: "Desc.",
            sortable: false,
            omit: false,
            selector: (row) => row?.product_information?.product_name || "-"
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
                    // changehandler={(newValue) => handleQty(newValue, index)}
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
    ]
  return (
      <>
          <Box sx={tableInputStyle} >
              <StyledDataTable
                  data={tableData}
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