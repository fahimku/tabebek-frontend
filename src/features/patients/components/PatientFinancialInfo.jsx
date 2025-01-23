import {
  Box,
  Grid,
  IconButton,
  ListItemIcon,
  ListItemText,
  MenuItem,
  TableCell,
  TableRow,
  Typography,
} from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiTable from '../../../components/ui/MuiTable';
import NoData from '../../../components/ui/NoData';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import { getDateFormate, getToday } from '../../../constants/helper';
import { GetBUInPatient, PatientFinantialInfo } from '../config/PatientApi';
import { useParams } from 'react-router-dom';
import AddUpdateOpeningBalance from '../utils/patient-financial-info-modals/AddUpdateOpeningBalance';
import { HeadTitle, TitleWrapper, Wrapper } from '../../../services/shared/sharedStyle';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import AddIcon from '@mui/icons-material/Add';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import TransferBalanceModal from './transfer-balance-modal/TransferBalanceModal';
import { fNumber } from 'src/utils/formatNumber';
import { pWrapper } from './AddUpdatePatient';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import PrintComponent from 'src/components/ui/PrintComponent';

import PatientFinanceInfoPrint from './ParientFinanceInfoPrint';
import DataTable from 'react-data-table-component';
import { Print, Settings } from '@mui/icons-material';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { toast } from 'react-toastify';

const PatientFinancialInfo = () => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef(false);
  const { id } = useParams();

  const { control, watch, setValue } = useForm({
    defaultValues: {
      start_date: null,
      end_date: null,
      business_unit_id: null,
    },
  });
  const { patientFinantialInfoList, buInPatientList } = useSelector((state) => state.PatientSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  let debitTotal = 0;
  let creditTotal = 0;
  let balanceTotal = 0;

  // const [showDropDown, setShowDropDown] = useState(null);
  const [showOpeningPopup, setShowOpeningPopup] = useState(false);
  const [openPrint, setOpenPrint] = useState(false);
  const [printableObj, setPrintableObj] = useState(null);
  const [loading, setLoading] = useState(false);
  const [menu, setMenu] = useState(null);
  const [show, setShow] = useState(false);
  const [wrongSelection, setWrongSelection] = useState(false);
  const { singlePatientView } = useSelector((state) => state.PatientSlice);

  const body = {
    patient_id: id,
    business_unit_id: watch('business_unit_id'),
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
  };

  const fetchList = () => {
    setLoading(true);
    dispatch(PatientFinantialInfo(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    fetchList();
  }, []);

  useEffect(() => {
    if (watch('start_date') > watch('end_date') && watch('end_date')) {
      toast.warning('Wrong Date Selection');
      setWrongSelection(true);
    }
  }, [watch('start_date'), watch('end_date')]);

  const handleStartDate = (newValue) => {
    setValue('start_date', newValue);
    setWrongSelection(false);

    body.start_date = getDateFormate(newValue);
    fetchList();
  };

  const handleEndDate = (newValue) => {
    setValue('end_date', newValue);
    setWrongSelection(false);

    body.end_date = getDateFormate(newValue);
    fetchList();
  };

  const handleBU = (newValue) => {
    body.business_unit_id = newValue?.id;
    fetchList();
  };

  const handleTransferBalance = () => {
    setShow(true);
    setMenu(null);
  };

  const downloadExcel = async () => {
    const flattenedArray =
      patientFinantialInfoList?.data &&
      patientFinantialInfoList?.data?.length > 0 &&
      patientFinantialInfoList?.data?.reduce((result, row) => {
        debitTotal = debitTotal + row?.debit === '' ? 0 : row?.debit;
        balanceTotal = balanceTotal + row?.balance === '' ? 0 : row?.balance;
        creditTotal = creditTotal + row?.credit === '' ? 0 : row?.credit;
        result.push([
          row?.business_unit || '',
          row?.date || '',
          row?.transaction || '',
          fNumber(row?.debit) || '',
          fNumber(row?.credit) || '',
          row?.balance || 0,
        ]);

        return result;
      }, []);

    await handleDownloadXLSX(
      [
        ['Account Statements'],
        [],
        ['From Date', watch('start_date') || ''],
        ['To Date', watch('end_date') || ''],
        [
          'Patient Name',
          `${singlePatientView?.first_name || ''} ${singlePatientView?.middle_name || ''} ${singlePatientView?.family_name || ''}` ||
            '',
        ],
        ['Patient MRN', `${singlePatientView?.patient_mrn || ''}`],
        ['Nationality', `${singlePatientView?.country_id?.label || ''}`],
        [],
        [],
        ['Business Unit', 'Date', 'Transaction', 'Debit', 'Credit', 'Balance'],
        ...(flattenedArray || []),
      ],
      'Financial-Information'
    );
  };

  const tableColumns = [
    {
      name: 'Sr.',
      sortable: false,
      omit: false,
      selector: (row, index) => `${index + 1 ?? '-'} ` || '-',
    },
    {
      name: 'Business Unit',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.business_unit || ''} `} />,
      selector: (row) => row?.business_unit || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.date || ''} `} />,
      selector: (row) => row?.date || '-',
    },
    {
      name: 'Transaction',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.transaction || ''} `} />,
      selector: (row) => row?.transaction || '-',
    },
    {
      name: 'Debit',
      sortable: false,
      omit: false,
      selector: (row) => {
        debitTotal = debitTotal + row?.debit === '' ? 0 : row?.debit;
        return (
          <Typography variant="caption" color="red">
            {fNumber(debitTotal)}
          </Typography>
        );
      },
    },
    {
      name: 'Credit',
      sortable: false,
      omit: false,
      selector: (row, index) => {
        creditTotal = creditTotal + row?.credit === '' ? 0 : row?.credit;
        return (
          <Typography
            variant="caption"
            sx={{
              color: '#008000',
            }}
          >
            {fNumber(row?.credit)}
          </Typography>
        );
      },
    },
    {
      name: 'Balance',
      sortable: false,
      omit: false,
      selector: (row, index) => {
        balanceTotal = balanceTotal + row?.balance === '' ? 0 : row?.balance;
        return (
          <Typography
            variant="caption"
            sx={{
              color: row?.balance.includes('(') || row?.balance.includes(')') ? '#008000' : 'red',
            }}
          >
            {row?.balance || 0}
          </Typography>
        );
      },
    },
    {
      name: (
        <IconButton>
          <Settings />
        </IconButton>
      ),
      button: true,
      allowOverflow: true,
      selector: (row) => <TableAction />,
    },
  ];

  return (
    <>
      <Box sx={pWrapper}>
        <Grid container spacing={2} marginBottom>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>
                {/* <GoBack to={`/patient/update-view/${id}`} /> */}
                {t('financial_information')}
              </HeadTitle>
              <Wrapper>
                <MuiSubmitBtn
                  text="new"
                  type="button"
                  width="5rem"
                  height="2rem"
                  textSize="16px"
                  startIcon={<AddIcon />}
                  onClick={() => setShowOpeningPopup(true)}
                />

                <IconButton onClick={(event) => setMenu(event?.currentTarget)}>
                  <MoreVertIcon />
                </IconButton>
              </Wrapper>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <MuiAutoComplete
              name="business_unit_id"
              label={t('Business Unit')}
              list={buInPatientList}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.name || buInPatientList[0]?.name || ''}
              changehandler={(newValue) => handleBU(newValue)}
              onOpen={() => {
                dispatch(GetBUInPatient(userData?.id));
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <CustomDatePicker
              name="start_date"
              label={t('start_date')}
              selected={watch('start_date')}
              inputFormat="dd-MM-yyyy"
              onChange={(newValue) => handleStartDate(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <CustomDatePicker
              name="end_date"
              label={t('End Date')}
              selected={watch('end_date')}
              inputFormat="dd-MM-yyyy"
              onChange={(newValue) => handleEndDate(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          {/* <Grid item xs={6} md={2}>
          <MuiSubmitBtn type="button" text="Filter" onClick={() => handleFilter()} />
        </Grid> */}
          <Grid item xs={12}>
            <DataTable
              data={wrongSelection ? [] : patientFinantialInfoList?.data}
              columns={tableColumns}
              // pagination
              // loading={loading}
              // paginationComponent={DataTablePagination}
              // paginationTotalRows={patientFinantialInfoList?.total_rows}
              // progressComponent={<LinearIndeterminate />}
              direction="auto"
              fixedHeaderScrollHeight="75vh"
              responsive
              subHeaderAlign="right"
              subHeaderWrap
              fixedHeader
              highlightOnHover
              pointerOnHover
              customStyles={customStyles}
            />
          </Grid>
        </Grid>
      </Box>
      {/* <DropDown ddlist={[]} control={showDropDown} setcontrol={setShowDropDown}>
        <MenuItem>somethiing</MenuItem>
      </DropDown> */}
      <AddUpdateOpeningBalance open={showOpeningPopup} close={() => setShowOpeningPopup(false)} fetchList={fetchList} />

      {menu && (
        <DropDown ddlist={[]} ddWidth="9rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handleTransferBalance()}>Transfer Balance</MenuItem>
          <MenuItem onClick={() => downloadExcel()}>Export</MenuItem>
          <MenuItem
            onClick={() => {
              setOpenPrint(true);
              setPrintableObj({ ...singlePatientView, tableData: patientFinantialInfoList || [] });
            }}
          >
            Print
          </MenuItem>
        </DropDown>
      )}

      {show && <TransferBalanceModal open={show} close={() => setShow(false)} fetchList={fetchList} />}
      {openPrint && (
        <PrintComponent
          text={''}
          onPrintOpen={() => {
            setOpenPrint(false);
            setPrintableObj(null);
          }}
          child={<PatientFinanceInfoPrint printObj={printableObj} printedName={userData?.name} />}
        />
      )}
    </>
  );
};

export default PatientFinancialInfo;

const tableHead = [
  'sr',
  'Business Unit',
  'date',
  'transaction',
  'debit',
  'credit',
  'balance',
  // "action",
];

const TableAction = () => {
  const [menu, setMenu] = useState(null);
  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem>
            <ListItemIcon>
              <Print fontSize="small" />
            </ListItemIcon>
            <ListItemText>Print</ListItemText>
          </MenuItem>
        </DropDown>
      )}
    </>
  );
};

{
  /* <TableRow>
                <TableCell></TableCell>
                <TableCell></TableCell>
                <TableCell
                  sx={{
                    fontSize: '1rem',
                    fontWeight: 'bold',
                  }}
                >
                  Total:{' '}
                </TableCell>
                <TableCell>
                  <Box
                    sx={{
                      borderTop: '1px solid black !important',
                      borderWidth: '1rem',
                      marginTop: '-1rem',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                    }}
                  >
                    {currencyFormate(debitTotal)}
                  </Box>
                </TableCell>
                <TableCell>
                  <Box
                    sx={{
                      borderTop: '1px solid black !important',
                      marginTop: '-1rem',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                    }}
                  >
                    {currencyFormate(creditTotal)}
                  </Box>
                </TableCell>
                <TableCell>
                  <Box
                    sx={{
                      borderTop: '1px solid black !important',
                      marginTop: '-1rem',
                      fontSize: '1rem',
                      fontWeight: 'bold',
                    }}
                  >
                    {currencyFormate(balanceTotal)}
                  </Box>
                </TableCell>
              </TableRow> */
}
