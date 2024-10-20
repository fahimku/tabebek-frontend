import { Box, MenuItem } from '@mui/material';
import React, { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import {  getFixedAmount } from 'src/constants/helper';

import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import { HandleChangeInsuranceActiveServicesOfPackages } from '../../../config/InsuranceSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import { t } from 'i18next';

const ChildServiceTable = ({ selectedItem, pkgId }) => {
  const dispatch = useDispatch();

  const handlePrice = useCallback((e, index, row) => {
    let val = parseFloat(e);
    if (!val) {
      val = 0;
    }

    dispatch(
      HandleChangeInsuranceActiveServicesOfPackages({
        check: 'childPrice',
        index,
        testInvestigationId: row?.id,
        disc: row?.discount,
        newValue: val,
        childpkgId: selectedItem?.id,
        pkgId: pkgId,
      })
    );
  }, []);

  const handleDiscount = useCallback((newValue, index, row) => {
    var val = parseFloat(newValue);

      dispatch(
        HandleChangeInsuranceActiveServicesOfPackages({
          check: 'childDisc',
          index,
          testInvestigationId: row?.id,
          price: row?.price,
          newValue: val,
          childpkgId: selectedItem?.id,
          pkgId: pkgId,
        })
      );
  }, []);

  const handleDiscType = (newValue, row, index) => {
    dispatch(
      HandleChangeInsuranceActiveServicesOfPackages({
        // check: 'childDiscountType',
        // index,
        // newValue,
        // pkgId: selectedItem?.id,


        check: 'childDiscountType',
        index,
        testInvestigationId: row?.id,
        price: row?.price,
        newValue,
        childpkgId: selectedItem?.id,
        pkgId: pkgId,
      })
    );
  };

  const handleDiscAmount = useCallback((newValue, index, row) => {
    if (newValue < 0) return;
    // var itemMaxDisc = parseFloat(row?.max_discount) || 0;

    // var itemMaxDiscAmt = getDiscountAmount(itemMaxDisc, row?.quantity || 1, row?.price);

    // if (newValue > itemMaxDiscAmt) toast.warn(`Maximum discount Amount limit on this Item is ${itemMaxDiscAmt}.`);
    else {
      dispatch(
        HandleChangeInsuranceActiveServicesOfPackages({
          // check: 'childDiscAmt',
          // index,
          // newValue: newValue,
          // price: row?.price,
          // quantity: row?.quantity,
          // pkgId: selectedItem?.id,


          check: 'childDiscAmt',
          index,
          testInvestigationId: row?.id,
          price: row?.price,
          newValue,
          childpkgId: selectedItem?.id,
          pkgId: pkgId,
        })
      );
    }
  }, []);

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      handleDiscount(newValue, index, row);
    } else if (row?.discount_type === 'AMT') {
      handleDiscAmount(newValue, index, row);
    } else {
      console.log(t('something_went_wrong'));
    }
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      selector: (row) => "INVG - " + row?.code || row?.service_information?.code || '-',
    },
    {
      name: 'Title',
      sortable: false,
      omit: false,
      selector: (row) => row?.title || '-',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <Box sx={tableInputStyle}>
          <MuiTextField
            size="small"
            type="number"
            inputValue={Number(getFixedAmount(row?.price)).toString()}
            changehandler={(e) => handlePrice(e, index, row)}
          />
        </Box>
      ),
    },
    {
      name: t('discount'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? row?.discount : row?.discount_amount || 0),
      cell: (row, index) => (
        <TableInputWrapper isStyle={row?.type === 'Package'}>
          <MuiTextField
            inputValue={Number(
              getFixedAmount(row?.discount_type === '%' ? row?.discount : row?.discount_amount)
            ).toString()}
            type="number"
            disabled={row?.type === 'Package'}
            changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
          />
          {row?.type !== 'Package' && (
            <Box className="discDropDown">
              <MuiSelect
                label=""
                name="discountType"
                value={row?.discount_type || '%'}
                changeHandler={(newValue) => handleDiscType(newValue, row, index)}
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
      name: 'Net Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.net_amount || 0,
    },
  ];


  // const transformedData = selectedItem?.lab_investigation?.flatMap((labItem, labTestIndex) => 
  //   labItem.test_investigation.map((investigation, testInvestigationIndex) => ({
  //     ...investigation,
  //     lab_test_id: labItem.lab_test_id,
  //     lab_test_title: labItem.title,
  //     labTestIndex, // Include labTestIndex
  //     testInvestigationIndex, // Include testInvestigationIndex
  //   }))
  // );

  // const transformedData = selectedItem?.lab_investigation?.flatMap((labItem, labTestIndex) => 
  //   labItem.test_investigation.map((investigation, testInvestigationIndex) => ({
  //     ...investigation,
  //     lab_test_id: labItem.lab_test_id,
  //     lab_test_title: labItem.title,
  //     labTestIndex,
  //     testInvestigationIndex,
  //     pkgId: selectedItem.id,
  //     serviceIndex: 0 // Set a constant if there's only one service; otherwise, adjust as needed
  //   }))
  // ) || [];
  
  
  
  

  // console.log(transformedData,"transformedData");
  // Flattened data transformation
const transformedData = selectedItem?.lab_investigation?.flatMap((labItem) => 
  labItem.test_investigation.map((investigation) => ({
    ...investigation,
    parentLabId: labItem.id,
    parentlabTestId: labItem.lab_test_id,
    parentlabTestTitle: labItem.title,
  })),
) || [];
  
  return (
    <Box
      sx={{
        margin: '1rem',
        border: (t) => `1px solid ${t.palette.grey[300]}`,
        borderRadius: '10px',
      }}
    >
      <StyledDataTable
        columns={tableColums}
        data={transformedData}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
      />
    </Box>
  );
};

export default ChildServiceTable;
