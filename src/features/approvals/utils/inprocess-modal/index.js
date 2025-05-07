import { Box, Card, Grid, MenuItem, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleApprovalList } from '../../config/ApprovalSlice';
import { InprocessAprStatus } from '../../config/ApprovalApi';
import moment from 'moment';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { CollapseStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { handleInprocessApprovals } from '../../config/ApprovalSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import ApprovalPkgServices from '../ApprovalPkgServices';
import { useNavigate } from 'react-router-dom';
import { renderOption } from 'src/utils/formateStrings';

const InprocessModal = ({ open, close, selectedId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singleinProgressApr, inProcessSelectedArr } = useSelector((state) => state.ApprovalSlice);
  const buID = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;
  const pInfo = singleinProgressApr?.patient_information;
  const pInsInfo = singleinProgressApr?.patient_insurance_information;

  console.log(logedinBusinessunitList[0]);

  const pMrn = pInfo?.patient_mrn || '';
  const fName = pInfo?.first_name || '';
  const mName = pInfo?.middle_name || '';
  const lName = pInfo?.family_name || '';
  const pName = `${pMrn} ${fName} ${mName} ${lName}`;
  const pDOB = pInfo?.date_of_birth ? moment(pInfo?.date_of_birth).format('DD-MM-YYYY') : '';
  const policyExpDate = pInsInfo?.expiry_date ? moment(pInsInfo?.expiry_date).format('DD-MM-YYYY') : '';
  const chiefInfo =
    singleinProgressApr?.chief_complaints?.length > 0 ? singleinProgressApr?.chief_complaints[0]?.chief_complaint : '';
  const diagnosisInfo = singleinProgressApr?.diagnosis;

  const serviceList = singleinProgressApr?.services;

  const [status, setStatus] = useState('');
  const [aptdate, setAptDate] = useState(new Date());
  const [approval_no, setApproval_no] = useState('');
  const [approval_expiry_date, setApproval_expiry_date] = useState(null);
  const [preauth, setPreauth] = useState(null);
  const [remarks, setRemarks] = useState('');
  // console.log({ inProcessSelectedArr });

  const handleSubmitInProcess = () => {
    var apptDate = aptdate ? moment(aptdate) : moment();
    var aprlExpirtyDate = approval_expiry_date ? moment(approval_expiry_date) : moment();

    var formattedApptDate = apptDate.format('DD-MM-YYYY');
    var formattedAprlExpirtyDate = aprlExpirtyDate.format('DD-MM-YYYY');

    var arr1 = [];
    var arr2 = [];

    if (aprlExpirtyDate.isBefore(apptDate)) {
      toast.warn("Expiry date can't be before the appointment date.");
      return;
    }

    serviceList?.map((item) => {
      var isTrue = inProcessSelectedArr?.find((i) => i?.id === item?.id);
      if (isTrue) {
        if (item?.type === 'Service') {
          arr1.push(item?.id);
        }
        if (item?.type === 'Package') {
          item?.services?.map((j) => {
            arr1.push(j?.id);
          });
        }
      } else {
        if (item?.type === 'Service') {
          arr2.push(item?.id);
        }
        if (item?.type === 'Package') {
          item?.services?.map((j) => {
            arr2.push(j?.id);
          });
        }
      }
    });

    const body = {
      business_unit_id: buID,
      service_order_id: singleinProgressApr?.id,
      patient_id: singleinProgressApr?.patient_id,
      staff_id: singleinProgressApr?.practitioners?.map((i) => i?.staff_id)?.toString(),
      insurance_company_id: pInsInfo?.insurance_id,
      policy_id: pInsInfo?.policy_id,
      class_id: pInsInfo?.class_id,
      approval_status: status,
      approval_number: approval_no || '',
      approval_date: formattedApptDate || '',
      approval_expiry_date: formattedAprlExpirtyDate || '',
      item_ids: arr1?.toString(),
      unCheckeServices: arr2?.toString(),
      duplicate_approval_number: logedinBusinessunitList[0]?.setting?.duplicate_approval_number || false,
      preauth: preauth || '',
      remarks: remarks || '',
      activity_log: '',
      comment: '',
    };

    if ((!status || !approval_no || !approval_expiry_date || !preauth) && status !== 'Rejected')
      toast.warn('Please fill all fields');
    else if (arr1?.length === 0) toast.warn('Please select atleast one service.');
    else {
      // return;
      dispatch(InprocessAprStatus(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (serviceList?.length === arr1?.length) {
              dispatch(
                handleApprovalList({
                  check: 'process',
                  id: selectedId,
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
      name: 'Nphies Code',
      sortable: false,
      omit: false,
      cell: (row) => (
        <CustomTableCell
          value={
            row?.type === 'Service' || row?.type === 'Consultation'
              ? `${row?.code || ''}`
              : `PKG - ${row?.code || ''}` || ''
          }
        />
      ),
      selector: (row) => (row?.type === 'Service' ? `${row?.code}` : `PKG - ${row?.code}` || ''),
    },
    {
      name: 'Other Code',
      sortable: false,
      omit: false,
      selector: (row) => row?.other_code || '',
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
    {
      name: 'Diagnosis',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.diagnosis?.map((i) => i?.icd_description || '').toString() || ''} />,
      selector: (row) => row?.diagnosis?.map((i) => i?.icd_description || '').toString() || '',
    },
  ];

  const handleRowSelected = React.useCallback(
    (state) => {
      // if (state.selectedRows?.length > 0) {
      dispatch(
        handleInprocessApprovals({
          check: 'select',
          newArr: state.selectedRows,
        })
      );
      // }
    },
    [inProcessSelectedArr]
  );

  // const isSelectedRows = React.useCallback(
  //   (row) => inProcessSelectedArr?.find((i) => i?.id === row?.id),
  //   [inProcessSelectedArr]
  // );

  const isSelectedRows = React.useCallback((row) => row?.id, []);
  const ExpandedComponent = React.useCallback(({ data }) => <ApprovalPkgServices selectedItem={data} />, []);

  return (
    <MuiSideModal title={t('In-process Preview')} open={open} close={close}>
      <Card sx={{ padding: '1rem', backgroundColor: (t) => t?.palette.primary.lighter }}>
        <Grid container>
          <Grid item xs={12} md={6} xl={4}>
            <CollapseStyle>
              <Typography className="title">{t('name')}:</Typography>
              <Typography className="content">
                <Box
                  className="styledLink"
                  onClick={() => {
                    window.open(`/patient/update/${pInfo?.id}`, '_blank');
                    // navigate(`/payers-edit/${pInfo?.id}`);
                  }}
                >
                  {pName || '-'}
                  <sup>
                    <OpenInNewIcon fontSize="10px" />
                  </sup>
                </Box>
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('id_iqama_no')}:</Typography>
              <Typography className="content">{pInfo?.iqama_id_no || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('nationality')}:</Typography>
              <Typography className="content">{pInfo?.country_information?.name || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('Gender')}:</Typography>
              <Typography className="content">{pInfo?.gender || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('Date of birth')}:</Typography>
              <Typography className="content">{pDOB || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('practitioner')}:</Typography>
              {singleinProgressApr?.practitioners?.map((i) => (
                <Typography className="content">
                  {`${i?.staff_information?.name || ''}(${i?.practitioner_type || ''})`}
                </Typography>
              ))}
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('Order Number')}:</Typography>
              <Typography className="content">
                <Box
                  className="styledLink"
                  onClick={() => {
                    navigate(`/billing/update-service-order/${singleinProgressApr?.id}`, {
                      state: {
                        isView: false,
                        status: 'Draft',
                        billType: 'Insurance',
                      },
                    });
                  }}
                >
                  {singleinProgressApr?.order_number
                    ? `SO - ${singleinProgressApr?.order_number}`
                    : `DRFT - ${singleinProgressApr?.draft_number}`}
                </Box>
              </Typography>
            </CollapseStyle>
          </Grid>
          <Grid item xs={12} md={6} xl={4}>
            {pInsInfo?.tpa_information && (
              <CollapseStyle>
                <Typography className="title">{t('TPA')}:</Typography>
                <Typography className="content">{pInsInfo?.tpa_information?.name}</Typography>
              </CollapseStyle>
            )}
            <CollapseStyle>
              <Typography className="title">{t('insurance_company')}:</Typography>
              <Typography className="content">
                <Box
                  className="styledLink"
                  onClick={() => {
                    window.open(`/payers-edit/${pInfo?.id}`, '_blank');
                    // navigate(`/payers-edit/${pInfo?.id}`);
                  }}
                >
                  {renderOption(pInsInfo) || pInsInfo?.insurance_name || '-'}
                  <sup>
                    <OpenInNewIcon fontSize="10px" />
                  </sup>
                </Box>
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('policy_holder_name')}:</Typography>
              <Typography className="content">
                <Box
                  className="styledLink"
                  onClick={() => {
                    window.open(`/insurance/policy/update/${pInsInfo?.policy_id}`, '_blank');
                  }}
                >
                  {pInsInfo?.policy_holder_name || '-'}
                  <sup>
                    <OpenInNewIcon fontSize="10px" />
                  </sup>
                </Box>
              </Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('policy_number')}:</Typography>
              <Typography className="content">{pInsInfo?.policy_number || '-'}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('Member ID')}:</Typography>
              <Typography className="content">{pInsInfo?.member_id}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('expiry_date')}:</Typography>
              <Typography className="content">{policyExpDate}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('class')}:</Typography>
              <Typography className="content">{pInsInfo?.class_name}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('co_insurance')}(%):</Typography>
              <Typography className="content">{`${pInsInfo?.coinsurance_patient_share}(%)`}</Typography>
            </CollapseStyle>
            <CollapseStyle>
              <Typography className="title">{t('co_insurance_max')}:</Typography>
              <Typography className="content">{`${pInsInfo?.coinsurance_maximum}(SAR)`}</Typography>
            </CollapseStyle>
          </Grid>
        </Grid>
      </Card>
      <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12} md={3}>
          <MuiSelect label={t('Status')} value={status} changeHandler={(newValue) => setStatus(newValue)}>
            <MenuItem value="">Choose</MenuItem>
            {statusList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            label={t('Approval No.')}
            isRequired={true}
            inputValue={approval_no}
            changehandler={(newValue) => setApproval_no(newValue)}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <CustomDatePicker
            label={t('Date')}
            selected={aptdate}
            onChange={(date) => {
              setAptDate(date);
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <CustomDatePicker
            label={t('Expiry Date')}
            selected={approval_expiry_date}
            onChange={(date) => {
              setApproval_expiry_date(date);
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <TextField
            fullWidth
            size="small"
            focused
            label={t('Pre-auth')}
            type="file"
            // value={preauth}
            onChange={(e) => setPreauth(e.target.files[0])}
          />
        </Grid>
        <Grid item xs={12} md={9}>
          <MuiTextField label={t('Remarks')} inputValue={remarks} changehandler={(newValue) => setRemarks(newValue)} />
        </Grid>
        <Grid item xs={12}>
          <MuiTextField
            name="cheifComplaint"
            label={t('Chief Complaint')}
            disabled={true}
            type="textarea"
            rows={5}
            multiline={true}
            inputValue={chiefInfo || ''}
            placeholder="Write minimum 100 words..."
          />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Diagnosis')}</HeadTitle>
          </TitleWrapper>
          {diagnosisInfo?.map((item, i) => (
            <Box
              sx={{
                bgcolor: '#eaecf1',
                display: 'flex',
                width: '100%',
                justifyContent: 'space-between',
                borderRadius: '0.3125rem',
                p: '.5rem',
                pb: '.2rem',
                mb: i === diagnosisInfo?.length ? '0' : '.2rem',
              }}
            >
              <Typography>{`${item?.icd_code || ''} ${item?.icd_description || ''}  |  ${item?.diagnosis_type || ''} `}</Typography>
            </Box>
          ))}
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Services')}</HeadTitle>
          </TitleWrapper>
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
            expandableRows
            expandableRowDisabled={(row) => (row?.services?.length > 0 ? false : true)}
            expandableRowsComponent={ExpandedComponent}
          />
        </Grid>
        <Grid item xs={12} align="right">
          <MuiSubmitBtn variant="contained" type="button" text="save" onClick={() => handleSubmitInProcess()} />
        </Grid>
      </Grid>
    </MuiSideModal>
  );
};

export default InprocessModal;

const statusList = ['Reviewed', 'Rejected'];

// 'Approved',
// 'Approved subject to Medical/Progress note',
// 'Partially Approved',
// 'Limit Approved',
// 'Conditionally Approved',
// 'rejected',
// 'further details required',

// const calcCoInsuranceMax = () => {
//     var totalCoMax = 0;
//     serviceList?.map((item) => {
//       var oneCoMax = parseInt(item?.gross_amount) - parseInt(item?.discount_amount);
//       totalCoMax = totalCoMax + oneCoMax;
//     });
//     var coInsPatientShare = (parseInt(class_information?.coinsurance_patient_share) * totalCoMax) / 100;
//     return coInsPatientShare > class_information?.coinsurance_maximum
//       ? class_information?.coinsurance_maximum
//       : coInsPatientShare;
//   };

{
  /* <Grid item xs={12} md={3}>
            <MuiTextField
              label={t('medical aprv. no.')}
              disabled={true}
              inputValue={medication_approval_no}
              changehandler={(newValue) => setMedication_approval_no(newValue)}
            />
          </Grid> */
}
