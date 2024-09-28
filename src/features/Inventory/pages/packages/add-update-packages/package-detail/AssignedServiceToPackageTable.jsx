import { Box, IconButton, MenuItem } from '@mui/material';
import React from 'react';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { handlePackageSingleServices } from '../../config/PackagesSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiSelect from 'src/components/form/MuiSelect';
import { t } from 'i18next';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';

const AssignedServiceToPackageTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { id } = useParams();

  const handleServiceDiscount = (item, index, newValue) => {
    if (newValue < 0 || newValue > 100) return;
    if (newValue <= (item?.max_discount || 0)) {
      dispatch(
        handlePackageSingleServices({
          check: 'discount',
          newValue: newValue,
          index,
        })
      );
      dispatch(
        handlePackageSingleServices({
          check: 'calc',
          discAmt: false,
        })
      );
    } else {
      toast.warn(`maximum service discount is ${item?.max_discount || 0}`);
    }
    // need to be open here in future need to keep in setting (waheed sir)
  };

  const handleServiceDiscountAmount = (item, index, newValue) => {
    if (newValue < 0 || newValue > item?.price) return;
    var itemMaxDiscAmt = getDiscountAmount(item?.max_discount, item?.quantity || 1, item?.price);
    if (parseFloat(newValue) <= (itemMaxDiscAmt || 0)) {
      dispatch(
        handlePackageSingleServices({
          check: 'amount',
          newValue,
          index,
        })
      );
      dispatch(
        handlePackageSingleServices({
          check: 'calc',
          discAmt: true,
        })
      );
    } else {
      toast.warn(`maximum service discount amount is ${itemMaxDiscAmt || 0}`);
    }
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
      handlePackageSingleServices({
        check: 'discType',
        newValue,
        index,
      })
    );

    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: newValue === '%' ? false : true,
      })
    );
  };

  const handlePrice = (item, index, newValue) => {
    if (newValue < 1) return;

    dispatch(
      handlePackageSingleServices({
        check: 'price',
        newValue,
        index,
        item,
      })
    );
    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const handleQty = (item, index, newValue) => {
    if (newValue < 1) return;

    dispatch(
      handlePackageSingleServices({
        check: 'quantity',
        newValue,
        index,
        item,
      })
    );
    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const handleDeleteRow = (row) => {
    dispatch(
      handlePackageSingleServices({
        check: 'delete',
        actionId: row?.id,
      })
    );
    dispatch(
      handlePackageSingleServices({
        check: 'calc',
        discAmt: false,
      })
    );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => `SER - ${row?.code || ''}` || '-',
    },
    {
      name: 'Description',
      sortable: false,
      cell: (row) => <CustomTableCell value={row?.english_description || ''} />,
      selector: (row) => row?.english_description || '-',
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
      name: 'Quantity',
      sortable: false,
      cell: (row, index) => (
        <MuiTextField
          label=""
          type="number"
          inputValue={row?.quantity}
          changehandler={(newValue) => handleQty(row, index, newValue)}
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

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={tableData}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
        />
      </Box>
    </>
  );
};

export default AssignedServiceToPackageTable;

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
