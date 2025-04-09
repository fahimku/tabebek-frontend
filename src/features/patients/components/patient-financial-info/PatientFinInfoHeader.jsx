import { Grid, IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AddIcon from '@mui/icons-material/Add';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import OpeningBalanceModal from '../../utils/patient-financial-info-modals/AddUpdateOpeningBalance';
import DropDown from 'src/components/ui/DropDown';
import TransferBalanceModal from '../transfer-balance-modal/TransferBalanceModal';
import PrintComponent from 'src/components/ui/PrintComponent';
import PatientFinanceInfoPrint from '../ParientFinanceInfoPrint';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import { fNumber } from 'src/utils/formatNumber';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import moment from 'moment';
import { GetPatientAdvance } from '../../config/PatientApi';
import { useParams } from 'react-router-dom';

const PatientFinInfoHeader = ({ fetchList, watch, body }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { patientFinantialInfoList, buInPatientList, patientBalanceForward } = useSelector(
    (state) => state.PatientSlice
  );
  const { userData } = useSelector((state) => state.AuthSlice);
  const [showOpeningPopup, setShowOpeningPopup] = useState(false);
  const [openPrint, setOpenPrint] = useState(false);
  const [printableObj, setPrintableObj] = useState(null);
  const [loading, setLoading] = useState(false);
  const [menu, setMenu] = useState(null);
  const [show, setShow] = useState(false);
  const [wrongSelection, setWrongSelection] = useState(false);
  const { singlePatientView } = useSelector((state) => state.PatientSlice);

  const startDate = watch('start_date') ? moment(watch('start_date')).format('DD-MM-YYYY') : '';
  const endDate = watch('end_date') ? moment(watch('end_date')).format('DD-MM-YYYY') : '';
  const businessUnitName = watch('business_unit_id')?.name;

  const handleTransferBalance = () => {
    dispatch(
      GetPatientAdvance({
        patient_id: id,
        branch_receipt_id: '',
        service_order_id: [],
      })
    );
    setShow(true);
    setMenu(null);
  };

  const truncateToSixDecimals = (num) => {
    if (Math.abs(num) < 0.000001) return 0;
    return Math.floor(num * 1000000) / 1000000; // Truncates without rounding
  };

  const getFixedAmountBalance = (num) => {
    if (num === 0) return 0;
    return truncateToSixDecimals(num).toFixed(2); // Ensures display format
  };

  // console.log(patientFinantialInfoList, 'patientFinantialInfoList');
  // console.log(singlePatientView, 'singlePatientView');
  // console.log(printableObj, 'printableObj');

  const downloadExcel = async () => {
    let totalDebit = 0;
    let totalCredit = 0;
    let totalBalance = 0;

    const flattenedArray =
      patientFinantialInfoList?.data &&
      patientFinantialInfoList?.data?.length > 0 &&
      patientFinantialInfoList?.data?.reduce((result, row, index) => {
        var debitTotal = row?.type === 'Debit' ? row?.amount || 0 : 0;
        var creditTotal = row?.type === 'Credit' ? row?.amount || 0 : 0;
        const balanceValue = creditTotal - debitTotal;
        const totalBalanceForword = patientBalanceForward?.due_balance - patientBalanceForward?.advance_balance;
        // Accumulate total amounts
        totalDebit += parseFloat(debitTotal);
        totalCredit += parseFloat(creditTotal);
        totalBalance += parseFloat(balanceValue);
        patientBalanceForward &&
          result.push([
            index + 1,
            businessUnitName || '-',
            patientBalanceForward?.create_date || '-',
            'Balance Forword',
            fNumber(patientBalanceForward?.due_balance),
            fNumber(patientBalanceForward?.advance_balance),
            totalBalanceForword < 0
              ? `(${Math.abs(getFixedAmountBalance(totalBalanceForword))})`
              : getFixedAmountBalance(totalBalanceForword),
          ]);
        result.push([
          patientBalanceForward ? index + 2 : index + 1,
          row?.business_unit_information?.name || '',
          row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '',
          row?.transaction_type || '',
          fNumber(debitTotal) || '',
          fNumber(creditTotal) || '',
          balanceValue < 0 ? `(${Math.abs(getFixedAmountBalance(balanceValue))})` : getFixedAmountBalance(balanceValue),
        ]);

        return result;
      }, []);
    flattenedArray.push([
      '', // Empty for alignment
      '', // Empty for alignment
      '', // Empty for alignment
      'Total', // Label for totals
      fNumber(totalDebit), // Total Debit
      fNumber(totalCredit), // Total Credit
      totalBalance > 0
        ? `(${Math.abs(getFixedAmountBalance(totalBalance))})`
        : Math.abs(getFixedAmountBalance(totalBalance)), // Total Balance
    ]);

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
        ['#', 'Business Unit', 'Date', 'Transaction', 'Debit', 'Credit', 'Balance'],
        ...(flattenedArray || []),
      ],
      'Financial-Information'
    );
  };

  return (
    <>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('financial_information')}</HeadTitle>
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

      {menu && (
        <DropDown ddlist={[]} ddWidth="9rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handleTransferBalance()}>Transfer Balance</MenuItem>
          <MenuItem onClick={() => downloadExcel()}>Export as Excel</MenuItem>
          <MenuItem
            onClick={() => {
              setOpenPrint(true);
              setPrintableObj({
                ...singlePatientView,
                tableData: patientFinantialInfoList?.data || [],
                businessUnitInfo: patientFinantialInfoList?.business_unit_info || '',
              });
            }}
          >
            Export as PDF
          </MenuItem>
        </DropDown>
      )}
      <OpeningBalanceModal
        open={showOpeningPopup}
        close={() => setShowOpeningPopup(false)}
        fetchList={fetchList}
        body={body}
      />
      {show && <TransferBalanceModal open={show} close={() => setShow(false)} fetchList={fetchList} />}
      {openPrint && (
        <PrintComponent
          text={''}
          onPrintOpen={() => {
            setOpenPrint(false);
            setPrintableObj(null);
          }}
          child={
            <PatientFinanceInfoPrint
              printObj={printableObj}
              printedName={userData?.name}
              startDate={startDate}
              endDate={endDate}
              patientBalanceForward={patientBalanceForward}
              businessUnitName={businessUnitName}
            />
          }
        />
      )}
    </>
  );
};

export default PatientFinInfoHeader;
