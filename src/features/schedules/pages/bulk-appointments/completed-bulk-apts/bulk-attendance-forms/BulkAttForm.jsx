import { Box, Paper, Typography } from '@mui/material';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import BulkAttDynamicFields from './BulkAttDynamicFields';
import { GetBulkAttendances } from '../../config/BulkAppointmentApi';
import AttTemplateHeader from 'src/components/_external-pages/attendance-certificate/AttTemplateHeader';

const SuccessBox = ({ isSubmitted }) => {
  return (
    <Paper
      sx={{
        width: '80%',
        margin: 'auto',
        marginTop: '1rem',
        // borderTopLeftRadius: '0',
        // borderTopRightRadius: '0',
      }}
    >
      <Box
        sx={{
          background: (t) => t.palette.primary.dark,
          color: (t) => t.palette.common.white,
          padding: '1.5rem',
          borderTopLeftRadius: '5px',
          borderTopRightRadius: '5px',
        }}
      >
        {isSubmitted === 'submit' ? (
          <>
            <h4>Thank you! We've received your information.</h4>
          </>
        ) : (
          <>
            <h3>This information has already been sent. There's nothing more to do. Hooray!</h3>
          </>
        )}
      </Box>
      <Box
        sx={{
          padding: '1rem',
          textAlign: 'right',
          fontSize: '12px',
          a: {
            textDecoration: 'underline',
            color: (t) => t.palette.primary.dark,
          },
        }}
      >
        {'Powered By © '}
        <a href="https://tabebek.com" target="_blank">
          tabebek
        </a>
      </Box>
    </Paper>
  );
};

const BulkAttForm = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { hash } = useLocation();
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      sign_name: '',
      sign_mrn: '',
      sign_relation: 'Patient',
      consentSign: null,
    },
  });

  const [consentData, setConsentData] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState('');

  const apptFirstIndex =
    consentData?.appointment_information?.length > 0 ? consentData?.appointment_information[0] : null;

  const patientInfo = apptFirstIndex?.patient_information;
  console.log({ hash });

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    const hashIDStr = hash?.split('#')[1];
    const hashIDArr = hashIDStr?.split('/');
    const ids = hashIDArr?.slice(1)?.map((i) => {
      return {
        hashKey: i,
      };
    });
    const body = {
      template_id: hashIDArr[0],
      key: ids,
    };
    if (hashIDStr) {
      dispatch(GetBulkAttendances(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setConsentData(data?.data);
            setIsSubmitted('form');
          } else {
            setIsSubmitted('submited');
          }
        });
    }
  }, []);

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      width: '4rem',
      selector: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Appt. No.',
      sortable: false,
      omit: false,
      selector: (row) => row?.appointment_id || '-',
    },
    {
      name: 'Service',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell
          value={row?.services?.map((i) => `${i?.service_code} - ${i?.service_description_english}`)?.toString() || '-'}
        />
      ),
      selector: (row) =>
        row?.services?.map((i) => `${i?.service_code} - ${i?.service_description_english}`)?.toString() || '-',
    },
    {
      name: 'Appt. Date',
      sortable: false,
      omit: false,
      selector: (row) => (row?.appointment_date ? moment(row?.appointment_date).format('DD-MM-YYYY') : '-'),
    },
    {
      name: 'Start Time',
      sortable: false,
      omit: false,
      selector: (row) => fTimeString(row?.start_time),
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: 'End Time',
      sortable: false,
      omit: false,
      selector: (row) => fTimeString(row?.end_time),
      style: {
        minWidth: '0 !important',
      },
    },
    // {
    //   name: 'Appointment Status',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.appointment_status || '-',
    // },
  ];

  const pName = `${patientInfo?.first_name || ''} ${patientInfo?.middle_name || ''} ${patientInfo?.family_name || ''}`;

  return (
    <>
      {isSubmitted === 'form' ? (
        <>
          <Box
            sx={{
              backgroundColor: '#fff',
              padding: 4,
              borderRadius: 2,
              maxWidth: '1000px',
              margin: '5rem auto',
              boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
            }}
          >
            <AttTemplateHeader
              title={consentData?.template_information?.name || ''}
              buImg={apptFirstIndex?.business_unit_information?.image || ''}
            />
            <Box
              sx={{
                marginTop: '1rem',
                backgroundColor: '#f3f3f3',
                '.pTitle': {
                  padding: '5px 10px',
                  backgroundColor: '#dcdcdc',
                  fontSize: '13px',
                },
                '.pData': {
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '5px 10px',
                  fontSize: '13px',
                  '.leftText': {
                    width: { xs: '25%', md: '20%' },
                    textAlign: 'left',
                  },
                  '.centerText': {
                    width: { xs: '50%', md: '40%' },
                    textAlign: 'center',
                  },
                  '.rightText': {
                    width: { xs: '25%', md: '20%' },
                    textAlign: 'right',
                    direction: 'rtl', // Ensures Arabic text flows correctly
                  },
                },
              }}
            >
              <Box className="pTitle">
                <Typography variant="h6" fontWeight="bold">
                  Patient Information
                </Typography>
              </Box>
              <Box className="pData">
                <Typography className="leftText" component="p">
                  Patient’s Full Name:
                </Typography>
                <Typography className="centerText" component="p">
                  {pName}
                </Typography>
                <Typography className="rightText" component="p">
                  اسم المريض الكامل
                </Typography>
              </Box>
              <Box className="pData">
                <Typography className="leftText" component="p">
                  MRN:
                </Typography>
                <Typography className="centerText" component="p">
                  {patientInfo?.patient_mrn || ''}
                </Typography>
                <Typography className="rightText" component="p">
                  رقم السجل الطبي
                </Typography>
              </Box>
              <Box className="pData">
                <Typography className="leftText" component="p">
                  ID Number:
                </Typography>
                <Typography className="centerText" component="p">
                  {patientInfo?.iqama_id_no || ''}
                </Typography>
                <Typography className="rightText" component="p">
                  رقم الهوية
                </Typography>
              </Box>
              <Box className="pData">
                <Typography className="leftText" component="p">
                  Nationality:
                </Typography>
                <Typography className="centerText" component="p">
                  {patientInfo?.country_information?.name || ''}
                </Typography>
                <Typography className="rightText" component="p">
                  الجنسية
                </Typography>
              </Box>
            </Box>
            <Box mt={2}>
              <DataTable
                title=""
                columns={tableColums}
                data={consentData?.appointment_information}
                customStyles={customStyles}
              />
            </Box>

            {/* <DynamicForm attID={consentData?.id} content={consentData?.template_information?.content || []} /> */}
            {/* <Typography variant="h6" fontWeight="bold" mt={2}>
              Note:
              <Typography variant="span" fontWeight="normal" fontSize={14} color="red">
                {` This notice is proof of a visit to the center only and is not considered a sick leave report`}
              </Typography>
            </Typography> */}
            <BulkAttDynamicFields
              setIsSubmitted={setIsSubmitted}
              attID={consentData?.template_information?.id}
              content={consentData?.template_information?.content || []}
              apptsArr={consentData?.appointment_information}
              singleForm={consentData?.template_information}
            />
          </Box>
        </>
      ) : isSubmitted === 'submited' || isSubmitted === 'submit' ? (
        <SuccessBox isSubmitted={isSubmitted} />
      ) : (
        ''
      )}
    </>
  );
};

export default BulkAttForm;
