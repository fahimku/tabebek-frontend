import { Box } from '@mui/material';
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
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';

const ChildTable = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { checkedPackageServicesList, clinicalRoleOld } = useSelector((state) => state?.UsersSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const handlePrice = useCallback((e, index, row) => {
    const { value } = e.target;
    let val = parseFloat(value);
    if (!val) {
      val = 0;
    }

    const itemSingle = selectedItem?.services[index];

    clinicalRoleOld?.package_permission?.map((value) => {
      if (value?.package_information?.code === selectedItem?.package_information?.code) {
        value?.services?.map((item) => {
          if (item?.service_information?.code === itemSingle.service_information?.code) {
            dispatch(
              handleClinicalActivityLogs({
                check: 'addUpdate',
                id: `Package Service Price Changed`,
                newLog: val,
                updatedBy: userData?.name,
                prevValue: item.price,
              })
            );
          }
        });
      }
    });

    dispatch(
      handleSelectedRolePackages({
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
      const itemSingle = selectedItem?.services[index];

      clinicalRoleOld?.package_permission?.map((value) => {
        if (value?.package_information?.code === selectedItem?.package_information?.code) {
          value?.services?.map((item) => {
            if (item?.service_information?.code === itemSingle.service_information?.code) {
              dispatch(
                handleClinicalActivityLogs({
                  check: 'addUpdate',
                  id: `Package Service Discount Changed`,
                  newLog: val,
                  updatedBy: userData?.name,
                  prevValue: item.discount,
                })
              );
            }
          });
        }
      });

      dispatch(
        handleSelectedRolePackages({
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

  const handleDiscAmount = useCallback((newValue, index, row) => {
    var val = parseFloat(newValue);
    var qty = row?.quantity || row?.service_information?.quantity;
    var maxDisc = row?.max_discount ? row?.max_discount : row?.service_information?.max_discount;
    var maxDiscAmt = getDiscountAmount(maxDisc, qty, row?.price);

    if (val > maxDiscAmt) toast.warn(`Maximum discount amount limit is SAR.${maxDiscAmt}.`);
    else {
      const itemSingle = selectedItem?.services[index];

      clinicalRoleOld?.package_permission?.map((value) => {
        if (value?.package_information?.code === selectedItem?.package_information?.code) {
          value?.services?.map((item) => {
            if (item?.service_information?.code === itemSingle.service_information?.code) {
              dispatch(
                handleClinicalActivityLogs({
                  check: 'addUpdate',
                  id: `Package Service Discount Amount Changed`,
                  newLog: val,
                  updatedBy: userData?.name,
                  prevValue: item?.discount_amount,
                })
              );
            }
          });
        }
      });

      dispatch(
        handleSelectedRolePackages({
          check: 'discAmt',
          index,
          newValue: val,
          price: row?.price,
          quantity: qty,
          pkgId: selectedItem?.id,
        })
      );
    }
  }, []);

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
        <TableTextField
          size="small"
          type="number"
          value={Number(getFixedAmount(row?.price)).toString()}
          onChange={(e) => handlePrice(e, index, row)}
        />
      ),
      // selector: (row) => row?.price * selectedItem?.quantity || 0,
    },
    {
      name: 'Max. Discount',
      sortable: false,
      omit: false,
      selector: (row) => (row?.max_discount ? row?.max_discount : row?.service_information?.max_discount || 0),
    },
    {
      name: 'Default Discount',
      sortable: false,
      omit: false,
      selector: (row) => row?.defaultDisc || 0,
    },
    {
      name: 'Discount',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <Box sx={tableInputStyle}>
          <MuiTextField
            size="small"
            type="number"
            inputValue={Number(getFixedAmount(row?.discount)).toString()}
            changehandler={(newValue) => handleDiscount(newValue, index, row)}
          />
        </Box>
      ),
      selector: (row) => row?.discount,
    },
    {
      name: 'Discount Amount',
      sortable: false,
      omit: false,
      cell: (row, index) => (
        <Box sx={tableInputStyle}>
          <MuiTextField
            size="small"
            type="number"
            inputValue={Number(getFixedAmount(row?.discount_amount)).toString()}
            changehandler={(newValue) => handleDiscAmount(newValue, index, row)}
          />
        </Box>
      ),
      // selector: (row) => row?.discount_amount * selectedItem?.quantity,
    },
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

  return (
    <Box
      sx={{
        margin: '1rem',
        border: (t) => `1px solid ${t.palette.gray.light}`,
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
        // onSelectedRowsChange={handleRowSelected}
        // selectableRows
      />
    </Box>
  );
};

export default ChildTable;
