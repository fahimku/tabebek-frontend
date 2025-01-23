import React from 'react';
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

const PatientFinInfoHeader = () => {
  const { patientFinantialInfoList, buInPatientList } = useSelector((state) => state.PatientSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const [showOpeningPopup, setShowOpeningPopup] = useState(false);
  const [openPrint, setOpenPrint] = useState(false);
  const [printableObj, setPrintableObj] = useState(null);
  const [loading, setLoading] = useState(false);
  const [menu, setMenu] = useState(null);
  const [show, setShow] = useState(false);
  const [wrongSelection, setWrongSelection] = useState(false);
  const { singlePatientView } = useSelector((state) => state.PatientSlice);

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
      <OpeningBalanceModal open={showOpeningPopup} close={() => setShowOpeningPopup(false)} fetchList={fetchList} />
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

export default PatientFinInfoHeader;
