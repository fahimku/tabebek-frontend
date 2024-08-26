import { Box, Grid, IconButton, MenuItem, TableCell, TableRow } from '@mui/material';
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

const PatientFinancialInfo = () => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef(false);
  const { id } = useParams();
  const { control, watch } = useForm({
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

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue);
    fetchList();
  };

  const handleEndDate = (newValue) => {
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
      patientFinantialInfoList &&
      patientFinantialInfoList?.length > 0 &&
      patientFinantialInfoList?.reduce((result, row) => {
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
            <MuiDatePicker
              name="start_date"
              label={t('start_date')}
              maxDate={watch('end_date')}
              inputFormat="dd-MM-yyyy"
              handleChange={(newValue) => handleStartDate(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <MuiDatePicker
              name="end_date"
              label={t('End Date')}
              minDate={watch('start_date')}
              inputFormat="dd-MM-yyyy"
              handleChange={(newValue) => handleEndDate(newValue)}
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
            {patientFinantialInfoList?.length !== 0 ? (
              loading ? (
                'loading...'
              ) : (
                <MuiTable headlist={tableHead}>
                  {patientFinantialInfoList?.map((item, index) => {
                    debitTotal = debitTotal + item?.debit === '' ? 0 : item?.debit;
                    balanceTotal = balanceTotal + item?.balance === '' ? 0 : item?.balance;
                    creditTotal = creditTotal + item?.credit === '' ? 0 : item?.credit;
                    return (
                      <>
                        <TableRow key={item?.id}>
                          <TableCell>{index + 1}</TableCell>
                          <TableCell>{item?.business_unit || '-'}</TableCell>
                          <TableCell>{item?.date || '-'}</TableCell>
                          <TableCell>{item?.transaction || '-'}</TableCell>
                          <TableCell
                            sx={{
                              color: 'red',
                            }}
                          >
                            {fNumber(item?.debit)}
                          </TableCell>
                          <TableCell
                            sx={{
                              color: '#008000',
                            }}
                          >
                            {fNumber(item?.credit)}
                          </TableCell>
                          <TableCell
                            sx={{
                              color: item?.balance.includes('(') || item?.balance.includes(')') ? '#008000' : 'red',
                            }}
                          >
                            {item?.balance || 0}
                          </TableCell>
                          {/* <TableCell align="center">
                      <IconButton
                      onClick={(event) => setShowDropDown(event.currentTarget)}
                      >
                        <MoreVertIcon />
                      </IconButton>
                    </TableCell> */}
                        </TableRow>
                      </>
                    );
                  })}
                </MuiTable>
              )
            ) : (
              <NoData value={t('opening balance')} />
            )}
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
