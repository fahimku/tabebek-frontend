import React, { useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiModal from 'src/components/ui/MuiModal';
import MuiTextField from 'src/components/form/MuiTextField';
import SettingsIcon from '@mui/icons-material/Settings';
import { fNumber } from 'src/utils/formatNumber';
import { useLocation, useParams } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { handleCNPkgServices, handleCNStatus } from '../config/CreditNoteSlice';

const CreditNoteAssignedItemTable = ({ setValue, watch }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { creditNoteData, selectedCNServices } = useSelector((state) => state.CreditNoteSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { invoice_service_qty } = roleHasPermissionList;

  console.log({ selectedCNServices });
  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [open, setOpen] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const calcFunc = () => {
    var coInsMax = 0;
    var coInsPshare = 0;
    if (watch('customer_id')?.actual_type === 'Cash') {
      coInsMax = 0;
      coInsPshare = 0;
    }
    if (watch('customer_id')?.actual_type === 'Credit') {
      coInsMax = creditNoteData?.credit_customer_information?.maximum_payable || 0;
      coInsPshare = creditNoteData?.credit_customer_information?.patient_share || 0;
    }
    if (watch('customer_id')?.actual_type === 'Insurance') {
      coInsMax =
        Number(creditNoteData?.visit_information?.patient_max_payable || 0) -
        Number(creditNoteData?.visit_payable || 0);
      coInsPshare = Number(creditNoteData?.coinsurance_patient_share || 0);
    }
    dispatch(
      handleCNPkgServices({
        check: 'calc',
        billType: watch('customer_id')?.actual_type,
        co_ins_max: coInsMax,
        co_ins_patient_share: coInsPshare,
        type: creditNoteData?.patient_information?.id_type,
      })
    );
  };

  const handleQty = (newValue, row, index) => {
    if (newValue < 1) return;
    dispatch(handleCNStatus(true));

    dispatch(
      handleCNPkgServices({
        check: 'qty',
        value: newValue <= row?.actual_quantity ? newValue : 1,
        index,
      })
    );
    calcFunc();
  };

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        handleCNPkgServices({
          check: 'remove',
          index: actionId?.index,
        })
      );

      calcFunc();
      dispatch(handleCNStatus(true));
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  const IsDisableQty = (row) =>
    (creditNoteData?.patient_type === 'Insurance' && row?.approval_status === 'Completed') ||
    viewOnly ||
    !invoice_service_qty?.add;
  var is_so_return = state?.inv_section === 'So Return' || creditNoteData?.section === 'So Return';

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell nocolor value={`${row?.code || ''}` || ''} />,
    },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell nocolor value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('price'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.price) || 0,
    },
    {
      name: t('qty'),
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || 0,
      cell: (row, index) =>
        viewOnly || is_so_return ? (
          row?.quantity
        ) : (
          <TableInputWrapper isStyle={IsDisableQty(row)}>
            <MuiTextField
              inputValue={parseInt(Math.floor(row?.quantity))}
              type="number"
              disabled={IsDisableQty(row)}
              changehandler={(newValue) => handleQty(parseInt(Math.floor(newValue)), row, index)}
            />
          </TableInputWrapper>
        ),
      conditionalCellStyles: [
        {
          when: (row) => row?.quantity && !viewOnly && !is_so_return,
          style: {
            padding: '0',
          },
        },
      ],
    },
    {
      name: t('gross_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.gross_amount) || 0,
    },
    {
      name: t('discount'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.discount_type === '%' ? `${row?.discount} %` : `${row?.discount_amount} Amt.` || 0),
      cell: (row) => (row?.discount_type === '%' ? `${row?.discount} %` : `${row?.discount_amount} Amt.` || 0),
    },
    {
      name: `${t('vat')}(%)`,
      sortable: false,
      omit: false,
      selector: (row) => {
        var tax = row?.tax ? row?.tax : row?.tax_information?.precentage || row?.vat;
        return row?.type === 'Service' || row?.service_type === 'Service' || row?.service_type === 'Consultation'
          ? tax
          : '-';
      },
    },
    {
      name: t('vat_amt'),
      sortable: false,
      omit: false,
      selector: (row) => {
        // console.log({ row });
        return fNumber(row?.vat) || 0;
      },
    },
    {
      name: t('citizen_vat_exempt'),
      sortable: false,
      omit: false,
      selector: (row) => {
        // console.log(row)
        return (
          fNumber(
            creditNoteData?.vat_exemption_status
              ? creditNoteData?.bill_type === 'Credit'
                ? row?.ins_credit_vat_amount + row?.vat_exemption
                : row?.vat_exemption || 0
              : 0
          ) || 0
        );
      },
    },
    {
      name: t('net_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.net_amount) || 0,
    },
    {
      name: t('approval_status'),
      omit: creditNoteData?.bill_type === 'Insurance' ? false : true,
      sortable: false,
      selector: (row) => row?.status || 0,
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      omit: viewOnly,
      cell: (row, index) => (
        <IconButton
          disabled={viewOnly || !invoice_service_qty?.add}
          onClick={() => {
            setActionId({
              index,
              row,
            });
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

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={visibleColumns}
          data={selectedCNServices || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
        />
      </Box>
      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[t('code'), t('desc'), t('qty'), t('price'), t('discount')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default CreditNoteAssignedItemTable;
