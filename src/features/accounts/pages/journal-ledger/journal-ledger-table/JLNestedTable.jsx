import React, { useCallback, useEffect, useState } from 'react';
import { t } from 'i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { Box, IconButton } from '@mui/material';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import SettingsIcon from '@mui/icons-material/Settings';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { fNumber } from 'src/utils/formatNumber';
import { ViewJLDetail } from '../config/JournalLedgerApi';
import { handleJLNestedData } from '../config/JournalLedgeSlice';
import moment from 'moment';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { symbolSAR } from 'src/constants/images';

const JLNestedTable = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  const { jLFilters } = useSelector((state) => state.JournalLedgerSlice);

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  useEffect(() => {
    setLoading(true);
    const body = {
      id: selectedItem?.account_id,
      obj: {
        start_date: jLFilters?.start_date ? moment(jLFilters?.start_date).format('DD-MM-YYYY') : '',
        end_date: jLFilters?.end_date ? moment(jLFilters?.end_date).format('DD-MM-YYYY') : '',
        patient_id: '',
        account_id: '',
        transaction_number: '',
        party_type: '',
        party_id: '',
        business_unit_id: jLFilters?.business_unit_id?.id ? [jLFilters?.business_unit_id?.id] : '',
        status: jLFilters?.status === 'All' ? '' : jLFilters?.status,
        start_point: 0,
        limit: 30,
      },
    };
    dispatch(ViewJLDetail(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            handleJLNestedData({
              check: 'newData',
              id: selectedItem?.id,
              newValue: data?.data,
            })
          );
        }
        setLoading(false);
      });
  }, []);

  const voucherName = (row) => {
    var str = '';
    var vInfo = row?.voucher_information;
    if (row?.voucher_type === 'Receipt') {
      if (vInfo?.code) str = `REC - ${vInfo?.code}`;
      else str = `DRFT - ${vInfo?.draft_number}`;
    } else if (row?.voucher_type === 'Payment') {
      if (vInfo?.code) str = `REC - ${vInfo?.code}`;
      else str = `DRFT - ${vInfo?.draft_number}`;
    } else if (row?.voucher_type === 'Invoice') {
      if (vInfo?.performa_number) str = `PRO - ${vInfo?.performa_number}`;
      else if (vInfo?.code) str = `INV - ${vInfo?.code}`;
      else str = `DRFT - ${vInfo?.draft_number}`;
    } else if (row?.voucher_type === 'Journal Entry') {
      if (vInfo?.code) str = `JE - ${vInfo?.code}`;
      else str = `DRFT - ${vInfo?.draft_number}`;
    } else if (row?.voucher_type === 'Inventory Stock Entry') {
      if (vInfo?.code) str = `SE - ${vInfo?.code}`;
      else str = `DRFT - ${vInfo?.draft_number}`;
    } else {
      str = '';
    }
    return str;
  };

  const handleDesc = (row) => {
    var str = [];
    if (row?.description) str.push(row?.description || '');
    else if (row?.against_voucher?.length > 0) {
      row?.against_voucher?.forEach((i) => {
        var vInfo = i?.against_voucher_information || null;
        if (i?.against_voucher_type === 'Receipt') {
          if (vInfo?.code) str.push(`REC - ${vInfo?.code}`);
          else str.push(`DRFT - ${vInfo?.draft_number}`);
        } else if (i?.against_voucher_type === 'Payment') {
          if (vInfo?.code) str.push(`REC - ${vInfo?.code}`);
          else str.push(`DRFT - ${vInfo?.draft_number}`);
        } else if (i?.against_voucher_type === 'Invoice') {
          if (vInfo?.sec_code) str.push(`PRO - ${vInfo?.sec_code}`);
          else if (vInfo?.code) str.push(`INV - ${vInfo?.code}`);
          else str.push(`DRFT - ${vInfo?.draft_number}`);
        } else if (i?.against_voucher_type === 'Journal Entry') {
          if (vInfo?.code) str.push(`JE - ${vInfo?.code}`);
          else str.push(`DRFT - ${vInfo?.draft_number}`);
        } else if (i?.against_voucher_type === 'Inventory Stock Entry') {
          if (vInfo?.code) str.push(`SE - ${vInfo?.code}`);
          else str.push(`DRFT - ${vInfo?.draft_number}`);
        } else {
          str = [];
        }
      });
    }
    return <CustomTableCell value={str?.toString()} />;
  };

  const FPName = (option) => {
    return option
      ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
          option?.family_name || ''
        }  ${option?.iqama_id_no || ''}`
      : '';
  };

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      omit: false,
      wrap: true,
      minWidth: '20rem',
      cell: (row) => voucherName(row),
    },
    {
      name: t('Date'),
      sortable: false,
      omit: false,
      wrap: true,
      maxWidth: '7rem',
      cell: (row) => (
        <CustomTableCell value={row?.posting_date ? moment(row?.posting_date).format('DD-MM-YYYY') : ''} />
      ),
      selector: (row) => (row?.posting_date ? moment(row?.posting_date).format('DD-MM-YYYY') : ''),
    },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      cell: (row) => handleDesc(row),
    },
    {
      name: t('Party'),
      sortable: false,
      omit: false,
      wrap: true,
      cell: (row) => {
        var str = '';
        if (row?.party_type_information?.name) {
          str = row?.party_type_information?.name || '';
        } else {
          str = FPName(row?.patient_information);
        }
        return str;
      },
      selector: (row) => row?.party_type_information?.name || '',
    },
    {
      name: t('Currency'),
      sortable: false,
      omit: false,
      wrap: true,
      maxWidth: '4rem',
      cell: (row) => {
        return (
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: '100%' }}>
            <img src={symbolSAR} alt="symbolSAR" width="10px" />
          </Box>
        );
      },
    },
    {
      name: t('Debit'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.debit) || 0,
    },
    {
      name: t('Credit'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.credit) || 0,
    },
    {
      name: t('Balance'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(Number(row?.debit || 0) - Number(row?.credit || 0)) || 0,
    },
    // {
    //   name: t('Patient'),
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={fPatientName(row?.patient_information)} />,
    //   selector: (row) => fPatientName(row?.patient_information) || '-',
    // },
    // {
    //   name: t('Branch'),
    //   sortable: false,
    //   omit: false,
    //   cell: (row) => <CustomTableCell value={row?.business_unit_information?.name} />,
    //   selector: (row) => row?.business_unit_information?.name || '-',
    // },
    // {
    //   name: t('Voucher Type'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.voucher_type || '-',
    // },
    // {
    //   name: t('Voucher No.'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.voucher_id || '-', //ask
    // },
    // {
    //   name: t('Against Voucher Type'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.against_voucher_type || '-',
    // },
    // {
    //   name: t('Against Voucher No.'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.against_voucher_id || '-',
    // },
    // {
    //   name: t('Party Type'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.party_type || '-',
    // },
    // {
    //   name: t('Party'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => '-',
    // },
    // {
    //   name: t('Status'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.status || '-',
    // },
    {
      name: '',
      // (
      //   <>
      //     <IconButton
      //       onClick={() => {
      //         setOpen(!open);
      //       }}
      //     >
      //       <SettingsIcon />
      //     </IconButton>
      //   </>
      // ),
      omit: false,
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
  const ExpandedComponent = useCallback(({ data }) => <></>, []);

  return (
    <>
      <Box
        sx={{
          backgroundColor: 'rgb(244, 246, 248)',
          borderBottom: '1px solid #eee',
        }}
      >
        <StyledDataTable
          columns={visibleColumns}
          data={selectedItem?.data || []}
          progressPending={loading}
          progressComponent={<LinearIndeterminate />}
          direction="auto"
          expandableRows
          expandableRowsComponent={ExpandedComponent}
          responsive
          dense
          noHeader
          noTableHead
          customStyles={{
            expanderCell: {
              style: {
                visibility: 'hidden',
              },
            },
          }}
        />
        <DataTableSettingModal
          open={open}
          close={() => setOpen(false)}
          tableColums={tableColums}
          omittedColumns={omittedColumns}
          preDisabled={[t('code'), t('desc'), t('qty'), t('price'), t('discount')]}
          handleCheckboxChange={handleCheckboxChange}
        />
      </Box>
    </>
  );
};

export default JLNestedTable;
