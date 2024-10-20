import React, { useState, useEffect } from 'react';
import { Box, MenuItem } from '@mui/material';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { useParams } from 'react-router-dom';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiSelect from 'src/components/form/MuiSelect';
import { t } from 'i18next';
import { getFixedAmount } from 'src/constants/helper';

const InnerInvestigations = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { id } = useParams();

  console.log(selectedItem);

  const handleServiceDiscount = (item, index, newValue) => {
    // if (newValue < 0 || newValue > 100) return;
    // dispatch(
    //   handleServiceSingleInvestigation({
    //     check: 'discount',
    //     newValue: newValue,
    //     id: item.id,
    //   })
    // );
    // dispatch(
    //   handleServiceSingleInvestigation({
    //     check: 'calc',
    //     discAmt: false,
    //   })
    // );
  };

  const handleServiceDiscountAmount = (item, index, newValue) => {
    // if (newValue < 0 || newValue > item?.net_amount) return;
    // dispatch(
    //   handleServiceSingleInvestigation({
    //     check: 'amount',
    //     newValue,
    //     id: item.id,
    //   })
    // );
    // dispatch(
    //   handleServiceSingleInvestigation({
    //     check: 'calc',
    //     discAmt: true,
    //   })
    // );
  };

  const handleDiscountWithType = (newValue, row, index) => {
    // if (row?.discount_type === '%') {
    //   handleServiceDiscount(row, index, newValue);
    // } else if (row?.discount_type === 'AMT') {
    //   handleServiceDiscountAmount(row, index, newValue);
    // } else {
    //   console.log(t('something_went_wrong'));
    // }
  };

  const handleDiscType = (newValue, index, item) => {
    // dispatch(
    //   handleServiceSingleInvestigation({
    //     check: 'discType',
    //     newValue,
    //     id: item.id,
    //   })
    // );
    // dispatch(
    //   handleServiceSingleInvestigation({
    //     check: 'calc',
    //     discAmt: newValue === '%' ? false : true,
    //   })
    // );
  };

  const handlePrice = (item, index, newValue) => {
    // if (newValue < 1) return;
    // dispatch(
    //   handleServiceSingleInvestigation({
    //     check: 'price',
    //     newValue,
    //     id: item.id, // Use item.id instead of index
    //   })
    // );
    // dispatch(
    //   handleServiceSingleInvestigation({
    //     check: 'calc',
    //     discAmt: false,
    //   })
    // );
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => `INVG - ${row?.code}` || '',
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
          <Box className="discDropDown">
            <MuiSelect
              label=""
              name="discountType"
              value={row?.discount_type || '%'}
              changeHandler={(newValue) => handleDiscType(newValue, index, row)}
            >
              {['%', 'AMT'].map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </MuiSelect>
          </Box>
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
  ];

  return (
    <>
      <Box
        sx={{
          margin: '1rem',
          border: (t) => `1px solid ${t.palette.grey[300]}`,
          borderRadius: '10px',
        }}
      >
        <Box sx={tableInputStyle}>
          <StyledDataTable
            title=""
            columns={tableColums}
            data={selectedItem?.investigations || []}
            direction="auto"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            pointerOnHover
          />
        </Box>
      </Box>
    </>
  );
};

export default InnerInvestigations;
