import { Grid } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from '../../../components/form/MuiDialog';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../components/form/MuiTextField';
import { PendingAprStatus } from '../config/ApprovalApi';
import { handleApprovalList, handlePendingApprovals } from '../config/ApprovalSlice';
import { toast } from 'react-toastify';
import moment from 'moment';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

const PendingModal = ({ open, close, id }) => {
  const dispatch = useDispatch();
  const { singlePendingApr, pendingSelectedArr } = useSelector((state) => state.ApprovalSlice);

  const pMrn = singlePendingApr?.patient_information?.patient_mrn || '';
  const fName = singlePendingApr?.patient_information?.first_name || '';
  const mName = singlePendingApr?.patient_information?.middle_name || '';
  const lName = singlePendingApr?.patient_information?.family_name || '';
  const pName = `${pMrn} ${fName} ${mName} ${lName}`;
  const insName = `${singlePendingApr?.insurance_information?.policy_number || ''} - ${singlePendingApr?.insurance_information?.insurance_name || ''}`;
  const invDate = singlePendingApr?.create_date ? moment(singlePendingApr?.create_date).format('DD-MM-YYYY') : '';
  const serviceList = singlePendingApr?.services;
  // const medicineList = [];

  const handleSubmitPending = () => {
    var arr = [];
    pendingSelectedArr?.map((item) => {
      arr.push(item?.id);
    });
    if (arr?.length === 0) toast.warn('Please select atleast one service.');
    else {
      dispatch(
        PendingAprStatus({
          item_ids: arr,
          // medicineList: [],
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (serviceList?.length === arr?.length) {
              dispatch(
                handleApprovalList({
                  check: 'pending',
                  id,
                })
              );
            }
            close();
          }
        });
    }
  };

  const tableColumns = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      selector: (_, index) => `${index + 1}.` || '',
    },
    {
      name: 'Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.code || '',
    },
    {
      name: 'Other Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.other_code || '',
    },
    {
      name: 'Nphies Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.nphies_code || '',
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Unit Price',
      sortable: false,
      omit: false,
      selector: (row) => row?.price || 0,
    },
    {
      name: 'Discount Amt.',
      sortable: false,
      omit: false,
      selector: (row) => row?.discount_amount || 0,
    },
    // {
    //   name: 'Vat Amt.',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.quantity  || '',
    // },
    {
      name: 'Net Amt.',
      sortable: false,
      omit: false,
      selector: (row) => row?.net_amount || 0,
    },
  ];

  const handleRowSelected = React.useCallback(
    (state) => {
      dispatch(
        handlePendingApprovals({
          check: 'select',
          newArr: state.selectedRows,
        })
      );
    },
    [pendingSelectedArr]
  );

  const isSelectedRows = React.useCallback((row) => row?.id, []);

  return (
    <MuiDialog open={open} close={close} title={t('Pending Preview')} size="lg">
      <Grid container spacing={1} marginTop={0}>
        <Grid item xs={12} md={3}>
          <MuiTextField disabled={true} label={t('Patient')} inputValue={pName} />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField disabled={true} label={t('Company/Policy No.')} inputValue={insName} />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField disabled={true} label={t('Invoice Date')} inputValue={invDate} />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField disabled={true} label={t('Practitioner')} inputValue={singlePendingApr?.doctor_name} />
        </Grid>
        {serviceList?.length !== 0 && (
          <>
            <Grid
              item
              xs={12}
              sx={{
                textDecoration: 'underline',
              }}
            >
              Services:
            </Grid>
            <Grid item xs={12}>
              <StyledDataTable
                title=""
                columns={tableColumns}
                data={serviceList || []}
                direction="auto"
                responsive
                fixedHeader
                highlightOnHover
                pointerOnHover
                selectableRows
                selectableRowSelected={isSelectedRows}
                onSelectedRowsChange={handleRowSelected}
              />
            </Grid>
          </>
        )}
        {/* {medicineList?.length !== 0 && (
          <>
            <Grid
              item
              xs={12}
              sx={{
                textDecoration: 'underline',
              }}
            >
              Medicines:
            </Grid>
            <Grid item xs={12}>
              <MuiTable headlist={titles}>
                {medicineList?.map((item, index) => {
                  return (
                    <TableRow key={item?.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell align="center">
                        <MuiCheckBox
                          value={item?.checkbox_status}
                          changehandler={(newValue) => {
                            dispatch(
                              handlePendingApprovals({
                                selectedIndex: index,
                                value: newValue,
                              })
                            );
                          }}
                        />
                      </TableCell>
                      <TableCell>{item?.service_code}</TableCell>
                      <TableCell>{item?.service_description_english}</TableCell>
                      <TableCell>{item?.quantity}</TableCell>
                      <TableCell>{item?.unit_price}</TableCell>
                      <TableCell>{item?.gross_amount}</TableCell>
                      <TableCell>{item?.discount_amount}</TableCell>
                      <TableCell>{item?.vat_amount}</TableCell>
                      <TableCell>{item?.net_amount}</TableCell>
                    </TableRow>
                  );
                })}
              </MuiTable>
            </Grid>
          </>
        )} */}
        <Grid item xs={12} align="right">
          <MuiSubmitBtn variant="contained" type="button" text="save" onClick={() => handleSubmitPending()} />
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default PendingModal;
// const titles = [
//   'no',
//   'Action',
//   'Code',
//   'description',
//   'qty',
//   'unit price',
//   'gross',
//   'disc. amt.',
//   'vat amount',
//   'net amount',
// ];

{
  /* <MuiTable headlist={titles}>
{serviceList?.map((item, index) => {
  return (
    <TableRow key={item?.id}>
      <TableCell>{index + 1}</TableCell>
      <TableCell align="center">
        <MuiCheckBox
          value={item?.checkbox_status}
          changehandler={(newValue) => {
            dispatch(
              handlePendingApprovals({
                selectedIndex: index,
                value: newValue,
              })
            );
          }}
        />
      </TableCell>
      <TableCell>{item?.service_code}</TableCell>
      <TableCell>{item?.service_description_english}</TableCell>
      <TableCell>{item?.quantity}</TableCell>
      <TableCell>{item?.unit_price}</TableCell>
      <TableCell>{item?.gross_amount}</TableCell>
      <TableCell>{item?.discount_amount}</TableCell>
      <TableCell>{item?.vat_amount}</TableCell>
      <TableCell>{item?.net_amount}</TableCell>
    </TableRow>
  );
})}
</MuiTable> */
}
