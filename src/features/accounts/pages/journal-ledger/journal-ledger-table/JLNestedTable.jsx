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
import { fPatientName } from 'src/utils/formatPatientName';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';

const JLNestedTable = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const { SOInvData } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
  console.log({ selectedItem });

  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  useEffect(() => {
    setLoading(true);
    const body = {
      id: selectedItem?.account_id,
      obj: {
        start_date: '',
        end_date: '',
        patient_id: '',
        account_id: '',
        transaction_number: '',
        party_type: '',
        party_id: '',
        business_unit_id: '',
        status: '',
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

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      omit: false,
      cell: (row) => {
        var nameValue = row?.account_code ? `${row?.account_code || ''} - ${row?.account_name || ''}` : '';
        return <CustomTableCell value={nameValue} />;
      },
    },
    {
      name: t('Date'),
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell value={row?.posting_date ? moment(row?.posting_date).format('DD-MM-YYYY') : ''} />
      ),
      selector: (row) => (row?.posting_date ? moment(row?.posting_date).format('DD-MM-YYYY') : ''),
    },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.account_other_name} />,
      selector: (row) => row?.account_other_name || '',
    },
    {
      name: t('Party'),
      sortable: false,
      omit: false,
      cell: (row) => '',
      selector: (row) => '',
    },
    {
      name: t('Currency'),
      sortable: false,
      omit: false,
      cell: (row) => '',
      selector: (row) => '',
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
