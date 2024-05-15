import React, { useCallback } from 'react';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box, Grid, MenuItem } from '@mui/material';
import DataTable from 'react-data-table-component';
import ChildTable from './ChildTable';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import {
  handleClinicalActivityLogs,
  handleSelectedRolePackages,
} from 'src/features/business-unit/Users/config/UsersSlice';
import { useDispatch } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSelect from 'src/components/form/MuiSelect';
import { useForm } from 'react-hook-form';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import { toast } from 'react-toastify';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { getFixedAmount } from 'src/constants/helper';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import i18n from 'src/i18n/i18n';
import { useSelector } from 'react-redux';

const SelectedPackagesTable = ({ tableData }) => {
  const dispatch = useDispatch();
  const { control, watch, setValue } = useForm({
    defaultValues: {
      price: '',
      discountField: '',
      discountType: '%',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { clinicalRoleOld, selectedRolePackages } = useSelector((state) => state.UsersSlice);

  const handleDelete = useCallback((id) => {
    const itemSingle = tableData[tableData.findIndex((item) => item.id === id)];

    clinicalRoleOld?.package_permission?.map((value) => {
      if (value?.package_information?.code === itemSingle?.package_information?.code) {
        dispatch(
          handleClinicalActivityLogs({
            check: 'addUpdate',
            id: `Package Deleted`,
            newLog: '',
            updatedBy: userData?.name,
            prevValue: value?.package_information?.code + '-' + value?.package_information?.english_description,
          })
        );
      }
    });

    dispatch(
      handleSelectedRolePackages({
        check: 'delete',
        id,
      })
    );
  }, []);

  const handlePkgQty = (newValue, index, row) => {
    dispatch(
      handleSelectedRolePackages({
        check: 'qty',
        index,
        newValue,
        pkgId: row?.id,
      })
    );
  };
  const handlePNetAmt = useCallback(
    (row) => {
      var netAmt = 0;
      row?.services?.map((i) => {
        netAmt += i?.net_amount;
      });
      return netAmt;
    },
    [tableData?.quantity]
  );

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      grow: 0,
      selector: (row) => row?.code || row?.package_information?.code || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      grow: 3,
      cell: (row) => (
        <CustomTableCell
          value={
            i18n.dir() === 'rtl'
              ? row?.package_information?.arabic_description || row?.arabic_description
              : row?.package_information?.english_description || row?.english_description
          }
        />
      ),
      selector: (row) => row?.english_description || row?.package_information?.english_description || '-',
    },
    // {
    //   name: 'Qty',
    //   sortable: false,
    //   omit: false,
    //   cell: (row, index) => (
    //     <Box sx={tableInputStyle}>
    //       <MuiTextField
    //         size="small"
    //         type="number"
    //         inputValue={Number(getFixedAmount(row?.quantity)).toString()}
    //         changehandler={(newValue) => handlePkgQty(newValue, index, row)}
    //       />
    //     </Box>
    //   ),
    // },
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      selector: (row) => row?.classification_information?.name || '-',
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => row?.price,
    },
    {
      name: 'Action',
      cell: (row) => (
        <IconButton onClick={() => handleDelete(row?.id)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <ChildTable selectedItem={data} />, []);

  const handleFilter = () => {
    // dispatch(
    //   handleSelectedRoleServices({
    //     check: 'applyFilter',
    //     newPrice: parseFloat(watch('price')) || 0,
    //     fieldType: watch('discountType'),
    //     discFieldValue: parseFloat(watch('discountField')) || 0,
    //   })
    // );
  };

  const handleDiscountField = (newValue) => {
    var value = parseFloat(newValue) || 0;
    if (watch('discountType') === '%') {
      if (value > 100) toast.warn('Discount Less than 100');
      else setValue('discountField', newValue);
    } else {
      setValue('discountField', newValue);
    }
  };

  return (
    <>
      <Grid container spacing={2}>
        {tableData?.length !== 0 && (
          <Box
            sx={{
              display: 'none',
            }}
          >
            <Grid item xs={12} md={6} lg={3} xl={2} display="flex">
              <Box
                sx={{
                  width: '75%',
                  '.MuiOutlinedInput-notchedOutline': {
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
          </Box>
        )}
        <Grid item xs={12}>
          <StyledDataTable
            columns={tableColums}
            data={tableData}
            direction="auto"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            pointerOnHover
            expandableRows
            expandableRowsComponent={ExpandedComponent}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default SelectedPackagesTable;
