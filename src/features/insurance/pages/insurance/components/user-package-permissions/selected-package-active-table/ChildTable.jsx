import { Box, MenuItem } from '@mui/material';
import React, { useCallback } from 'react';
import DataTable from 'react-data-table-component';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import { toast } from 'react-toastify';
import MuiTextField from 'src/components/form/MuiTextField';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { TableTextField } from 'src/features/Inventory/styles';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import {
  handleClinicalActivityLogs,
  handleSelectedRolePackages,
} from 'src/features/business-unit/Users/config/UsersSlice';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import { HandleChangeInsuranceActiveServicesOfPackages } from '../../../config/InsuranceSlice';
import MuiSelect from 'src/components/form/MuiSelect';
import { t } from 'i18next';
import ChildServiceTable from './ChildServiceTable';

const ChildTable = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { checkedPackageServicesList, clinicalRoleOld } = useSelector((state) => state?.UsersSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const handlePrice = useCallback((e, index, row) => {
    let val = parseFloat(e);
    if (!val) {
      val = 0;
    }

    dispatch(
      HandleChangeInsuranceActiveServicesOfPackages({
        check: 'price',
        index,
        disc: row?.discount,
        newValue: val,
        pkgId: selectedItem?.id,
      })
    );
  }, []);

  const handleDiscount = useCallback((newValue, index, row) => {
    var val = parseFloat(newValue);
    var maxDisc = row?.max_discount ? row?.max_discount : row?.service_information?.max_discount;
    var qty = row?.quantity || row?.service_information?.quantity;

    if (val > 100) toast.warn('Cannot exceed 100.');
    else if (val > maxDisc) toast.warn(`Maximum discount limit is ${maxDisc}%.`);
    else {
      // const itemSingle = selectedItem?.services[index];

      // clinicalRoleOld?.package_permission?.map((value) => {
      //   if (value?.package_information?.code === selectedItem?.package_information?.code) {
      //     value?.services?.map((item) => {
      //       if (item?.service_information?.code === itemSingle.service_information?.code) {
      //         dispatch(
      //           handleClinicalActivityLogs({
      //             check: 'addUpdate',
      //             id: `Package Service Discount Changed`,
      //             newLog: val,
      //             updatedBy: userData?.name,
      //             prevValue: item.discount,
      //           })
      //         );
      //       }
      //     });
      //   }
      // });

      dispatch(
        HandleChangeInsuranceActiveServicesOfPackages({
          check: 'disc',
          index,
          newValue: val,
          price: row?.price,
          quantity: qty,
          pkgId: selectedItem?.id,
        })
      );
    }
  }, []);

  const handleDiscType = (newValue, index) => {
    dispatch(
      HandleChangeInsuranceActiveServicesOfPackages({
        check: 'discountType',
        index,
        newValue,
        pkgId: selectedItem?.id,
      })
    );
  };

  const handleDiscAmount = useCallback((newValue, index, row) => {
    if (newValue < 0) return;
    var itemMaxDisc = parseFloat(row?.max_discount) || 0;

    var itemMaxDiscAmt = getDiscountAmount(itemMaxDisc, row?.quantity || 1, row?.price);

    if (newValue > itemMaxDiscAmt) toast.warn(`Maximum discount Amount limit on this Item is ${itemMaxDiscAmt}.`);
    else {
      dispatch(
        HandleChangeInsuranceActiveServicesOfPackages({
          check: 'discAmt',
          index,
          newValue: newValue,
          price: row?.price,
          quantity: row?.quantity,
          pkgId: selectedItem?.id,
        })
      );
    }
  }, []);

  const handleDiscountWithType = (newValue, row, index) => {
    if (row?.discount_type === '%') {
      console.log('%');

      handleDiscount(newValue, index, row);
    } else if (row?.discount_type === 'AMT') {
      console.log('AMT');

      handleDiscAmount(newValue, index, row);
    } else {
      console.log(t('something_went_wrong'));
    }
  };

  // const handleQuantity = useCallback((e, index, row) => {
  //   const { value } = e.target;
  //   var val = parseFloat(value);
  //   dispatch(
  //     handleSelectedRolePackages({
  //       check: 'qty',
  //       index,
  //       newValue: val,
  //       disc: row?.discount,
  //       price: row?.price,
  //       pkgId: selectedItem?.id,
  //     })
  //   );
  // }, []);
  const tableColums = [
    {
      name: 'Service Code',
      sortable: false,
      omit: false,
      // grow: 2,
      selector: (row) => "SER - " + row?.code || row?.service_information?.code || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      // grow: 3,
      selector: (row) => row?.english_description || row?.service_information?.english_description || '-',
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
      name: 'Price',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        //   <MuiTextField
        //   size="small"
        //   type="number"
        //   inputValue={Number(row?.discount)}
        //   changehandler={(value) => {
        //     let newValue = parseInt(value);
        //     if (!value) {
        //       newValue = 0;
        //     }
        //     if (!value) {
        //       newValue = 0;
        //     }
        //     if (Number(value) > Number(row?.max_discount)) {
        //       newValue = row?.max_discount;
        //     }
        //     dispatch(
        //       handlePayersSelectedServices({
        //         check: 'disc',
        //         index,
        //         newValue: newValue,
        //         price: row?.price,
        //       })
        //     );
        //   }}
        // />
        <Box sx={tableInputStyle}>
          <MuiTextField
            disabled={row.service_type === "Laboratory" ? true : false}
            size="small"
            type="number"
            inputValue={Number(getFixedAmount(row?.price)).toString()}
            changehandler={(e) => handlePrice(e, index, row)}
          />
        </Box>
      ),
      // selector: (row) => row?.price * selectedItem?.quantity || 0,
    },
    {
      name: t('max_discount'),
      sortable: false,
      omit: false,
      selector: (row) => row?.max_discount || 0,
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
            disabled={row?.type === 'Package' || row.service_type === "Laboratory"}
            changehandler={(newValue) => handleDiscountWithType(newValue, row, index)}
          />
          {row?.type !== 'Package' && (
            <Box className="discDropDown">
              <MuiSelect
                disabled={row.service_type === "Laboratory"}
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
    // {
    //   name: 'Max. Discount',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => (row?.max_discount ? row?.max_discount : row?.service_information?.max_discount || 0),
    // },
    // {
    //   name: 'Default Discount',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.defaultDisc || 0,
    // },
    // {
    //   name: 'Discount',
    //   sortable: false,
    //   omit: false,
    //   cell: (row, index) => (
    //     <Box sx={tableInputStyle}>
    //       <MuiTextField
    //         size="small"
    //         type="number"
    //         inputValue={Number(getFixedAmount(row?.discount)).toString()}
    //         changehandler={(newValue) => handleDiscount(newValue, index, row)}
    //       />
    //     </Box>
    //   ),
    //   selector: (row) => row?.discount,
    // },
    // {
    //   name: 'Discount Amount',
    //   sortable: false,
    //   omit: false,
    //   cell: (row, index) => (
    //     <Box sx={tableInputStyle}>
    //       <MuiTextField
    //         size="small"
    //         type="number"
    //         inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
    //         changehandler={(newValue) => handleDiscAmount(newValue, index, row)}
    //       />
    //     </Box>
    //   ),
    //   // selector: (row) => row?.discount_amount * selectedItem?.quantity,
    // },
    {
      name: 'Net Amount',
      sortable: false,
      omit: false,
      selector: (row) => row?.net_amount || 0,
    },
  ];

  // const handleRowSelected = useCallback(
  //   (state) => {
  //     var newArr = [];
  //     if (checkedPackageServicesList?.length > 0) {
  //       checkedPackageServicesList?.map((i) => {
  //         if (i?.pkgId === selectedItem?.id) {
  //           newArr.push({
  //             pkgId: i?.pkgId,
  //             services: state.selectedRows,
  //           });
  //         } else {
  //           newArr.push({
  //             pkgId: selectedItem?.id,
  //             services: state.selectedRows,
  //           });
  //         }
  //       });
  //     } else {
  //       newArr.push({
  //         pkgId: selectedItem?.id,
  //         services: state.selectedRows,
  //       });
  //     }
  //     if (state.selectedRows?.length > 0) {
  //       dispatch(
  //         handleSelectedRolePackages({
  //           check: 'checkedList',
  //           newList: newArr,
  //         })
  //       );
  //     } else {
  //       dispatch(
  //         handleSelectedRolePackages({
  //           check: 'checkedList',
  //           newList: [],
  //         })
  //       );
  //     }
  //   },
  //   [checkedPackageServicesList]
  // );
  
  const ExpandedComponent = useCallback(({ data }) => <ChildServiceTable selectedItem={data} pkgId={selectedItem.id}/>, []);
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
        data={selectedItem?.services}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        expandableRows
        expandableRowDisabled={(row) => row.service_type !== "Laboratory"}
        expandableRowsComponent={ExpandedComponent}
        // expandableRowCondition={(row) => row.service_type === "Laboratory"}
        // onSelectedRowsChange={handleRowSelected}
        // selectableRows
      />
    </Box>
  );
};

export default ChildTable;
