import { Box, IconButton, MenuItem } from '@mui/material';
import React from 'react';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { handleServiceSingleInvestigation } from '../config/ServiceSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiSelect from 'src/components/form/MuiSelect';
import { t } from 'i18next';
import { getFixedAmount } from 'src/constants/helper';

const groupByLabTest = (data) => {
  return data.reduce((groups, item) => {
    const labTestTitle = item?.lab_test_information?.title;
    if (!groups[labTestTitle]) {
      groups[labTestTitle] = [];
    }
    groups[labTestTitle].push(item);
    return groups;
  }, {});
};

const AssignedInvestigationToServiceTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const handleServiceDiscount = (item, index, newValue) => {
    if (newValue < 0 || newValue > 100) return;
    // if (newValue <= (item?.max_discount || 0)) {
    dispatch(
      handleServiceSingleInvestigation({
        check: 'discount',
        newValue: newValue,
        index,
      })
    );
    dispatch(
      handleServiceSingleInvestigation({
        check: 'calc',
        discAmt: false,
      })
    );
    // } else {
    //   toast.warn(`maximum service discount is ${item?.max_discount || 0}`);
    // }
    // need to be open here in future need to keep in setting (waheed sir)
  };

  const handleServiceDiscountAmount = (item, index, newValue) => {
    if (newValue < 0 || newValue > item?.net_amount) return;
    // if (newValue <= (item?.max_discount_amount || 0)) {
    dispatch(
      handleServiceSingleInvestigation({
        check: 'amount',
        newValue,
        index,
      })
    );
    dispatch(
      handleServiceSingleInvestigation({
        check: 'calc',
        discAmt: true,
      })
    );
    // } else {
    //   toast.warn(`maximum service discount amount is ${item?.max_discount_amount || 0}`);
    // }
    // need to be open here in future need to keep in setting (waheed sir)
  };

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      // console.log('%');
      handleServiceDiscount(row, index, newValue);
    } else if (row?.discount_type === 'AMT') {
      // console.log('AMT');
      handleServiceDiscountAmount(row, index, newValue);
    } else {
      console.log(t('something_went_wrong'));
    }
  };

  const handleDiscType = (newValue, index) => {
    dispatch(
      handleServiceSingleInvestigation({
        check: 'discType',
        newValue,
        index,
      })
    );

    dispatch(
      handleServiceSingleInvestigation({
        check: 'calc',
        discAmt: newValue === '%' ? false : true,
      })
    );
  };

  const handlePrice = (item, index, newValue) => {
    if (newValue < 1) return;

    dispatch(
      handleServiceSingleInvestigation({
        check: 'price',
        newValue,
        index,
        item,
      })
    );
    dispatch(
      handleServiceSingleInvestigation({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const handleQty = (item, index, newValue) => {
    if (newValue < 1) return;

    dispatch(
      handleServiceSingleInvestigation({
        check: 'quantity',
        newValue,
        index,
        item,
      })
    );
    dispatch(
      handleServiceSingleInvestigation({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const handleDeleteRow = (row) => {
    dispatch(
      handleServiceSingleInvestigation({
        check: 'delete',
        actionId: row?.id,
      })
    );
    dispatch(
      handleServiceSingleInvestigation({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => `INV - ${row?.code}` || '',
    },
    {
      name: 'Name',
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.title || ''} />,
      selector: (row) => row?.title || '-',
    },
    {
      name: 'Price',
      sortable: false,
      cell: (row, index) => (
        <MuiTextField
          label=""
          type="number"
          // disabled={true}
          inputValue={row?.price}
          changehandler={(newValue) => handlePrice(row, index, newValue)}
        />
      ),
    },
    {
      name: t('discount'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) => (
        <TableInputWrapper isStyle={false}>
          <MuiTextField
            inputValue={Number(
              getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
            ).toString()}
            type="number"
            disabled={false}
            changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
          />
          {row?.type !== 'Package' && (
            <Box className="discDropDown">
              <MuiSelect
                label=""
                name="discountType"
                value={row?.discount_type || '%'}
                changeHandler={(newValue) => handleDiscType(newValue, index)}
              >
                {['%', 'AMT'].map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Box>
          )}
        </TableInputWrapper>
      ),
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
      name: 'Net Amt.',
      sortable: false,
      selector: (row) => getFixedAmount(row?.net_amount || 0) || 0,
    },
    {
      name: 'Action',
      cell: (row) => (
        <IconButton onClick={() => handleDeleteRow(row)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];  

  const groupedData = groupByLabTest(tableData);

  return (
    <>
      <Box sx={tableInputStyle}>
        {Object.keys(groupedData).map((labTestTitle) => (
        <div key={labTestTitle}>
          <StyledDataTable
            title={labTestTitle}
            columns={tableColums}
            data={groupedData[labTestTitle]}
            direction="auto"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            pointerOnHover
          />
        </div>
      ))}
      </Box>
    </>
  );
};

export default AssignedInvestigationToServiceTable;

// {
//   name: 'Discount',
//   sortable: false,
//   cell: (row, index) => (
//     <MuiTextField
//       label=""
//       type="number"
//       inputValue={row?.discount}
//       changehandler={(newValue) => handleServiceDiscount(row, index, newValue)}
//     />
//   ),
// },
// {
//   name: 'Disc. Amt.',
//   sortable: false,
//   cell: (row, index) => (
//     <MuiTextField
//       label=""
//       type="number"
//       inputValue={row?.discount_amount}
//       changehandler={(newValue) => handleServiceDiscountAmount(row, index, newValue)}
//     />
//   ),
// },
