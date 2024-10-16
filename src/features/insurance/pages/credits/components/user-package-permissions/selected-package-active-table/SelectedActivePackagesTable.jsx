import React, { useCallback, useState } from 'react';
import IconButton from '@mui/material/IconButton';
import DeleteIcon from '@mui/icons-material/Delete';
import { Box, Grid, MenuItem, Typography } from '@mui/material';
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
import { useEffect } from 'react';
import { GetAllPackages } from 'src/features/clinical/config/ClinicalApi';
import { HandlePolicyPaclages } from 'src/features/insurance/pages/policies/config/PolicySlice';
import MuiModal from 'src/components/ui/MuiModal';
import { HandleInsuranceActivePackagesList, handlePackageAction } from '../../../config/CreditSlice';
import CustomSwitch from 'src/components/form/CustomSwitch';

const SelectedActivePackagesTable = () => {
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
  const { creditActivePackagesList: tableData } = useSelector((state) => state.CreditSlice);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [actionId, setActionId] = useState('');

  useEffect(() => {
    if (isConfirm) {
      dispatch(handlePackageAction({ check: 'Active', index: actionId }));
      setIsConfirm(false);
      setOpenDelete(false);
      setActionId('');
    }
  }, [isConfirm]);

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
      // grow: 0,
      selector: (row) => row?.code || row?.package_information?.code || '-',
    },
    {
      name: 'Other Code',
      sortable: false,
      omit: false,
      // grow: 3,
      cell: (row, index) => (
        <Box sx={tableInputStyle}>
          <MuiTextField
            size="small"
            inputValue={row?.nphies_code}
            changehandler={(value) =>
              dispatch(HandleInsuranceActivePackagesList({ value, check: 'nphies_code', index, row }))
            }
          />
        </Box>
      ),
      selector: (row) => row?.other_code || '-',
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      // grow: 3,
      cell: (row, index) => (
        <Box sx={tableInputStyle}>
          <MuiTextField
            size="small"
            inputValue={row?.english_description}
            changehandler={(value) =>
              dispatch(HandleInsuranceActivePackagesList({ value, check: 'english_description', index, row }))
            }
          />
        </Box>
      ),
      selector: (row) => row?.english_description || '-',
    },
    {
      name: 'Other Desc.',
      sortable: false,
      omit: false,
      grow: 3,
      cell: (row, index) => (
        <Box sx={tableInputStyle}>
          <MuiTextField
            size="small"
            inputValue={row?.arabic_description}
            changehandler={(value) =>
              dispatch(HandleInsuranceActivePackagesList({ value, check: 'arabic_description', index, row }))
            }
          />
        </Box>
      ),
      selector: (row) => row?.arabic_description || '-',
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
      grow: 3,

      selector: (row) => row?.classification_information?.name || '-',
      cell: (row, index) => <CustomTableCell value={row?.classification_information?.name} />,
    },
    {
      name: 'Price',
      sortable: false,
      omit: false,
      selector: (row) => row?.price,
    },
    // {
    //   name: 'Approval',
    //   sortable: false,
    //   omit: false,

    //   selector: (row) => row?.approval_status || '-',
    //   cell: (row, index) => (
    //     <CustomSwitch
    //       value={row?.approval_status === 'Yes' ? true : false}
    //       onChange={() =>
    //         dispatch(
    //           HandleInsuranceActivePackagesList({
    //             newValue: row?.approval_status === 'Yes' ? 'No' : 'Yes',
    //             check: 'approval_status',
    //             index,
    //             row,
    //           })
    //         )
    //       }
    //     />
    //   ),
    // },

    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton
          onClick={() => {
            setActionId(index);
            setOpenDelete(true);
          }}
        >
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
        {/* <Grid item xs={12}>
          <MuiSubmitBtn
            variant="contained"
            type="button"
            marginLeft="0"
            text={t('Apply')}
            onClick={() => handleFilter()}
          />
        </Grid> */}
      </Grid>
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default SelectedActivePackagesTable;
