import { Box, MenuItem } from '@mui/material';
import { StyledDataTable, TableInputWrapper } from 'src/services/shared/sharedStyle';
import MuiTextField from "src/components/form/MuiTextField";
import MuiSelect from "src/components/form/MuiSelect";
import { getFixedAmount } from '../../../../constants/helper';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { handleAddpackages } from './config/ReferralSettingSlice';
const PackagesServiceTable = ({ selectedItem, rowIndex }) => {

    const dispatch = useDispatch();

    const handlePrice = (index, newValue) => {
        dispatch(handleAddpackages({
            check: "ADD_PRICE",
            index,
            newValue,
            rowIndex
        }))
    }
    const handleDiscType = (index, newValue) => {
        dispatch(handleAddpackages({
            check: "DISC_TYPE",
            newValue,
            index,
            rowIndex
        }))
    }
    const handleDiscAmount = (index, newValue) => {
        if (newValue < 0) return;
        dispatch(handleAddpackages({
            check: "DISC_AMT",
            newValue,
            index,
            rowIndex
        }))
    }



    const tableColumns = [
        {
            name: 'Service Code',
            sortable: false,
            omit: false,
            grow: 2,
            selector: (row) => row?.code || row?.service_information?.code || '-',
        },
        {
            name: 'Desc.',
            sortable: false,
            omit: false,
            grow: 3,
            selector: (row) => row?.english_description || row?.service_information?.english_description || '-',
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
            selector: (row) => {
                return row?.quantity * (selectedItem?.quantity || 1) || '';
            },
        },

        {
            name: "Disc.",
            sortable: false,
            omit: false,
            selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
            cell: (row, index) => {
                return (
                    <TableInputWrapper>
                        <MuiTextField
                            inputValue={Number(
                                getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
                            ).toString()}
                            type="number"
                            changehandler={(newValue) => handleDiscAmount(index, newValue)}
                        />
                        <Box className="discDropDown">
                            <MuiSelect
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
            width: "12rem"
        },
        {
            name: "Net Amount",
            sortable: false,
            omit: false,
            selector: row => row?.net_amount || 0
        }
    ]

    console.log(selectedItem?.services)
    return (
        <Box
            sx={{
                margin: '1rem',
                border: (t) => `1px solid ${t.palette.grey[300]}`,
                borderRadius: '10px',
            }}
        >
            <StyledDataTable
                columns={tableColumns}
                data={selectedItem?.services}
                direction="auto"
                responsive
                subHeaderAlign="right"
                subHeaderWrap
                fixedHeader
                highlightOnHover
                pointerOnHover
            />
        </Box>
    )
}

export default PackagesServiceTable