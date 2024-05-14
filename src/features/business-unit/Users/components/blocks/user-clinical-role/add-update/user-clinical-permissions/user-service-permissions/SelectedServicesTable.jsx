import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import React from 'react';
import { useCallback } from 'react';
import DataTable from 'react-data-table-component';
import DeleteIcon from '@mui/icons-material/Delete';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { TableTextField } from 'src/features/Inventory/styles';
import { getDiscountAmount, getFixedAmount } from 'src/constants/helper';
import { useDispatch } from 'react-redux';
import {
  handleClinicalActivityLogs,
  handleSelectedRoleServices,
} from 'src/features/business-unit/Users/config/UsersSlice';
import { toast } from 'react-toastify';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import MuiSelect from 'src/components/form/MuiSelect';
import i18n from 'src/i18n/i18n';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useSelector } from 'react-redux';

const SelectedServicesTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { clinicalRoleOld } = useSelector((state) => state.UsersSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const { control, watch, setValue } = useForm({
    defaultValues: {
      price: '',
      discountField: '',
      discountType: '%',
    },
  });

  const handlePrice = useCallback(
    (e, index, row) => {
      const { value } = e.target;
      var val = parseFloat(value);
      if (!val) {
        val = 0;
      }
      dispatch(
        handleSelectedRoleServices({
          check: 'price',
          index,
          disc: row?.discount,
          newValue: val,
        })
      );
      const itemSingle = tableData[index];

      clinicalRoleOld?.service_permission?.map((value) => {
        if (value?.service_information?.code === itemSingle?.service_information?.code) {
          dispatch(
            handleClinicalActivityLogs({
              check: 'addUpdate',
              id: `Service Price Changed`,
              newLog: val,
              updatedBy: userData?.name,
              prevValue: value.price,
            })
          );
          // dispatch(
          //   handleClinicalActivityLogs({
          //     check: 'addUpdate',
          //     id: `Service Discount Changed`,
          //     newLog: val,
          //     updatedBy: userData?.name,
          //     prevValue: row.discount,
          //   })
          // );
        }
      });
    },
    [tableData, clinicalRoleOld]
  );

  const handleDiscount = useCallback(
    (e, index, row) => {
      const { value } = e.target;
      var val = parseFloat(value);
      var maxDisc = row?.max_discount ? row?.max_discount : row?.service_information?.max_discount;

      if (val > 100) toast.warn('Cannot exceed 100.');
      else if (val > maxDisc) toast.warn(`Maximum discount limit is ${maxDisc}%.`);
      else {
        dispatch(
          handleSelectedRoleServices({
            check: 'disc',
            index,
            newValue: val,
            price: row?.price,
          })
        );

        const itemSingle = tableData[index];

        clinicalRoleOld?.service_permission?.map((value) => {
          if (value?.service_information?.code === itemSingle?.service_information?.code) {
            dispatch(
              handleClinicalActivityLogs({
                check: 'addUpdate',
                id: `Service Discount Changed`,
                newLog: val,
                updatedBy: userData?.name,
                prevValue: value.discount,
              })
            );
          }
        });
      }
    },
    [tableData, clinicalRoleOld]
  );

  const handleDiscAmount = useCallback(
    (e, index, row) => {
      const { value } = e.target;
      var val = parseFloat(value);
      var maxDisc = row?.max_discount ? row?.max_discount : row?.service_information?.max_discount;
      var maxDiscAmt = getDiscountAmount(maxDisc, 1, row?.price);

      if (val > maxDiscAmt) toast.warn(`Maximum discount amount limit is SAR.${maxDiscAmt}.`);
      else {
        dispatch(
          handleSelectedRoleServices({
            check: 'discAmt',
            index,
            newValue: val,
            price: row?.price,
          })
        );

        const itemSingle = tableData[index];

        clinicalRoleOld?.service_permission?.map((value) => {
          if (value?.service_information?.code === itemSingle?.service_information?.code) {
            dispatch(
              handleClinicalActivityLogs({
                check: 'addUpdate',
                id: `Service Discount Amount Changed`,
                newLog: val,
                updatedBy: userData?.name,
                prevValue: value.discount,
              })
            );
          }
        });
      }
    },
    [tableData, clinicalRoleOld]
  );

  const handleDelete = useCallback(
    (index) => {
      const itemSingle = tableData[index];
      clinicalRoleOld?.service_permission?.map((value) => {
        if (value?.service_information?.code === itemSingle?.service_information?.code) {
          dispatch(
            handleClinicalActivityLogs({
              check: 'addUpdate',
              id: `Services Deleted`,
              newLog: '',
              updatedBy: userData?.name,
              prevValue: value?.service_information?.code + '-' + value?.service_information?.english_description,
            })
          );
        }
      });

      dispatch(
        handleSelectedRoleServices({
          check: 'delete',
          index,
        })
      );
    },
    [tableData]
  );

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      grow: 0,
      // width: '10%',
      selector: (row) => row?.service_information?.code || row?.code || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      // width: '50%',
      grow: 3,
      cell: (row) => (
        <CustomTableCell
          value={
            i18n.dir() === 'rtl'
              ? row?.service_information?.arabic_description || row?.arabic_description
              : row?.service_information?.english_description || row?.english_description
          }
        />
      ),
      selector: (row) =>
        i18n.dir() === 'rtl'
          ? row?.service_information?.arabic_description || row?.arabic_description
          : row?.service_information?.english_description || row?.english_description,
    },
    // {
    //   name: 'Classification',
    //   sortable: false,
    //   omit: false,
    //   width: '10%',
    //   selector: (row) => row?.classification_information?.name || '-',
    // },
    // {
    //   name: 'Sub Classification',
    //   sortable: false,
    //   omit: false,
    //   width: '10%',
    //   selector: (row) => row?.create_date,
    // },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      width: '10%',
      cell: (row, index) => (
        <TableTextField
          size="small"
          type="number"
          value={Number(getFixedAmount(row?.price)).toString()}
          onChange={(e) => handlePrice(e, index, row)}
        />
      ),
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Max. Disc.(%)',
      sortable: false,
      omit: false,
      // width: '10%',
      selector: (row) => row?.max_discount || row?.service_information?.max_discount || 0,
    },
    {
      name: 'Disc.(%)',
      sortable: false,
      omit: false,
      // width: '10%',
      cell: (row, index) => (
        <TableTextField
          size="small"
          type="number"
          value={Number(getFixedAmount(row?.discount)).toString()}
          onChange={(e) => handleDiscount(e, index, row)}
        />
      ),
      selector: (row) => row?.discount,
    },
    {
      name: 'Disc. Amt.',
      sortable: false,
      omit: false,
      // width: '10%',
      cell: (row, index) => (
        <TableTextField
          size="small"
          type="number"
          value={Number(getFixedAmount(row?.discount_amount)).toString()}
          onChange={(e) => handleDiscAmount(e, index, row)}
        />
      ),
      selector: (row) => row?.discount_amount,
    },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      // width: '10%',
      selector: (row) => row?.net_amount || 0,
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton onClick={() => handleDelete(index)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const handleRowSelected = useCallback((state) => {
    dispatch(
      handleSelectedRoleServices({
        check: 'checkedList',
        newList: state.selectedRows,
      })
    );
  }, []);

  const handleFilter = () => {
    dispatch(
      handleSelectedRoleServices({
        check: 'applyFilter',
        newPrice: parseFloat(watch('price')) || 0,
        fieldType: watch('discountType'),
        discFieldValue: parseFloat(watch('discountField')) || 0,
      })
    );
  };

  const handleDiscountField = (newValue) => {
    var value = parseFloat(newValue) || 0;
    if (watch('discountType') === '%') {
      if (value > 100) toast.warn('Discount Less than 100');
      else if (value < 0) toast.warn('Discount greater than 0');
      else setValue('discountField', newValue);
    } else {
      setValue('discountField', newValue);
    }
  };

  return (
    <>
      <Grid container spacing={2} marginBottom={1} component="form" noValidate>
        {tableData?.length !== 0 && (
          <>
            {/* <Grid item xs={12} md={6} lg={3} xl={2}>
              <MuiTextField
                name="price"
                label={t('Price')}
                type="number"
                required={false}
                inputValue={Number(getFixedAmount(watch('price'))).toString()}
                changehandler={(newValue) => handleSelectedServicesPrice(newValue)}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid> */}
            <Grid item xs={12} md={6} lg={3} xl={2} display="flex">
              <Box
                sx={{
                  width: '75%',
                  '.MuiOutlinedInput- ': {
                    borderRight: 'none !important',
                    borderRadius: '4px 0 0 4px !important',
                  },
                }}
              >
                <MuiTextField
                  label={`Discount${watch('discountType') === '%' ? '(%)' : '(SAR)'}`}
                  name="discountField"
                  type="number"
                  inputValue={watch('discountField')}
                  changehandler={(newValue) => handleDiscountField(newValue)}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Box>
              <Box
                sx={{
                  width: '25%',
                  '.MuiOutlinedInput-notchedOutline': {
                    borderRadius: '0 4px 4px 0 !important',
                  },
                }}
              >
                <MuiSelect
                  label=""
                  name="discountType"
                  control={control}
                  rules={{
                    required: false,
                  }}
                >
                  {['%', 'SAR'].map((option) => (
                    <MenuItem key={option} value={option}>
                      {option}
                    </MenuItem>
                  ))}
                </MuiSelect>
              </Box>
            </Grid>
            <Grid item xs={12} md={6} lg={3} xl={2}>
              <MuiSubmitBtn
                variant="contained"
                type="button"
                marginLeft="0"
                text={t('Apply')}
                onClick={() => handleFilter()}
              />
            </Grid>
          </>
        )}
        <Grid item xs={12}>
          <DataTable
            // title={filters}
            columns={tableColums}
            data={tableData}
            direction="auto"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            pointerOnHover
            onSelectedRowsChange={handleRowSelected}
            selectableRows
            // selectableRowSelected={isSelectedRows}
            customStyles={customStyles}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default SelectedServicesTable;
