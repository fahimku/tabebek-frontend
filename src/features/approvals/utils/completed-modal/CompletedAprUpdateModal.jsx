import { Box, Card, Grid, IconButton, MenuItem, TextField, Tooltip, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { ReviewAprStatus } from '../../config/ApprovalApi';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { handleApprovalList, handleCompletedApprovals, handleEmptyData } from '../../config/ApprovalSlice';
import { toast } from 'react-toastify';
import moment from 'moment';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { CollapseStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import ApprovalPkgServices from '../ApprovalPkgServices';
import { useNavigate } from 'react-router-dom';
import ApprovalRemarks from '../../components/ApprovalRemarks';
import { renderOption } from 'src/utils/formateStrings';

const CompletedAprUpdateModal = ({ open, close, selectedId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singleCompletedApr, completedSelectedArr } = useSelector((state) => state.ApprovalSlice);
  const buID = logedinBusinessunitList && logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  const pInfo = singleCompletedApr?.patient_information;
  const pInsInfo = singleCompletedApr?.insurance_information;
  const pPolicyInfo = singleCompletedApr?.policy_information;
  const pClassInfo = singleCompletedApr?.class_information;

  const pMrn = pInfo?.patient_mrn || '';
  const fName = pInfo?.first_name || '';
  const mName = pInfo?.middle_name || '';
  const lName = pInfo?.family_name || '';
  const pName = `${pMrn} ${fName} ${mName} ${lName}`;
  const pDOB = pInfo?.date_of_birth ? moment(pInfo?.date_of_birth).format('DD-MM-YYYY') : '';
  // const policyExpDate = pInsInfo?.expiry_date ? moment(pInsInfo?.expiry_date).format('DD-MM-YYYY') : '';
  const chiefInfo =
    singleCompletedApr?.chief_complaints?.length > 0 ? singleCompletedApr?.chief_complaints[0]?.chief_complaint : '';
  const diagnosisInfo = singleCompletedApr?.diagnosis;

  const serviceList = singleCompletedApr?.services;

  const [status, setStatus] = useState('');
  const [approval_no, setApproval_no] = useState('');
  const [approval_expiry_date, setApproval_expiry_date] = useState(null);
  const [approval_date, setApproval_date] = useState(null);
  const [preauth, setPreauth] = useState(null);
  const [remarks, setRemarks] = useState('');

  useEffect(() => {
    if (singleCompletedApr?.id) {
      const aprDate = singleCompletedApr?.approval_date
        ? moment(singleCompletedApr?.approval_date).format('DD-MM-YYYY')
        : '';
      const aprExpDate = singleCompletedApr?.approval_expiry_date
        ? moment(singleCompletedApr?.approval_expiry_date).format('DD-MM-YYYY')
        : '';
      setStatus(
        singleCompletedApr?.approval_status === 'Completed' ? 'Approved' : singleCompletedApr?.approval_status || ''
      );
      setApproval_no(singleCompletedApr?.approval_number || '');
      setApproval_date(singleCompletedApr?.approval_date || '');
      setApproval_expiry_date(singleCompletedApr?.approval_expiry_date || '');
      // setRemarks(
      //   singleCompletedApr?.remarks?.length > 0 ? singleCompletedApr?.remarks?.map((i) => i?.remarks)?.toString() : ''
      // );
    }
  }, [singleCompletedApr]);

  const handleSubmitPending = () => {
    // if (singleCompletedApr?.order_number) return toast.warn('Approval have linked service order.');
    const expDate = approval_expiry_date ? moment(approval_expiry_date).format('DD-MM-YYYY') : null;
    const aprDate = approval_date ? moment(approval_date).format('DD-MM-YYYY') : null;
    var arr1 = [];
    var arr2 = [];
    serviceList?.map((item) => {
      var isTrue = completedSelectedArr?.find((i) => i?.id === item?.id);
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
    console.log({ arr1, serviceList, completedSelectedArr });

    const body = {
      id: singleCompletedApr?.id,
      business_unit_id: buID,
      service_order_id: singleCompletedApr?.service_order_id,
      patient_id: singleCompletedApr?.patient_id,
      staff_id: singleCompletedApr?.staff_id || '',
      insurance_company_id: pInsInfo?.insurance_id || '',
      policy_id: pPolicyInfo?.id || '',
      class_id: pInsInfo?.class_id || '',
      approval_status: status === 'Approved' ? 'Completed' : status || '',
      approval_number: approval_no,
      approval_date: aprDate,
      approval_expiry_date: expDate,
      preauth: preauth || '',
      remarks: remarks,
      item_ids: arr1?.toString(),
      unCheckeServices: arr2?.toString(),
      activity_log: '',
      comment: '',
    };

    if (arr1?.length === 0) toast.warn('Please select atleast one service.');
    else {
      dispatch(ReviewAprStatus(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (serviceList?.length === arr1?.length) {
              if (status !== 'Approved') {
                dispatch(
                  handleApprovalList({
                    check: 'completed',
                    id: selectedId,
                  })
                );
                dispatch(handleEmptyData());
              }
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
  ];

  const handleRowSelected = React.useCallback(
    (state) => {
      dispatch(
        handleCompletedApprovals({
          check: 'select',
          newArr: state?.selectedRows,
        })
      );
    },
    [dispatch]
  );

  const isSelectedRows = React.useCallback((row) => row?.id, []);

  const ExpandedComponent = React.useCallback(({ data }) => <ApprovalPkgServices selectedItem={data} />, []);

  return (
    <>
      <MuiSideModal title={t('Approved Preview')} open={open} close={close}>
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
                {singleCompletedApr?.practitioners?.map((i) => (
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
                      if (singleCompletedApr?.order_number) {
                        navigate(`/billing/view-service-order/${singleCompletedApr?.service_order_id}`, {
                          state: {
                            isView: true,
                            status: 'Approved',
                          },
                        });
                      } else {
                        navigate(`/billing/update-service-order/${singleCompletedApr?.service_order_id}`, {
                          state: {
                            isView: false,
                            status: 'Draft',
                            billType: 'Insurance',
                          },
                        });
                      }
                    }}
                  >
                    {singleCompletedApr?.order_number
                      ? `SO - ${singleCompletedApr?.order_number}`
                      : `DRFT - ${singleCompletedApr?.draft_number}`}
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
                      window.open(`/insurance/policy/update/${pPolicyInfo?.id}`, '_blank');
                    }}
                  >
                    {pPolicyInfo?.policy_holder_name || '-'}
                    <sup>
                      <OpenInNewIcon fontSize="10px" />
                    </sup>
                  </Box>
                </Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('policy_number')}:</Typography>
                <Typography className="content">{pPolicyInfo?.policy_number || '-'}</Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('Member ID')}:</Typography>
                <Typography className="content">{singleCompletedApr?.member_id}</Typography>
              </CollapseStyle>
              {/* <CollapseStyle>
                <Typography className="title">{t('expiry_date')}:</Typography>
                <Typography className="content">{policyExpDate}</Typography>
              </CollapseStyle> */}
              <CollapseStyle>
                <Typography className="title">{t('class')}:</Typography>
                <Typography className="content">{pClassInfo?.class_name}</Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('co_insurance')}(%):</Typography>
                <Typography className="content">{`${pClassInfo?.coinsurance_patient_share || 0}(%)`}</Typography>
              </CollapseStyle>
              <CollapseStyle>
                <Typography className="title">{t('co_insurance_max')}:</Typography>
                <Typography className="content">{`${pClassInfo?.coinsurance_maximum || 0}(SAR)`}</Typography>
              </CollapseStyle>
            </Grid>
          </Grid>
        </Card>
        <Grid container spacing={2} marginTop>
          <Grid item xs={12} md={3}>
            <MuiSelect label={t('Status')} value={status} changeHandler={(newValue) => setStatus(newValue)}>
              <MenuItem value="">Choose</MenuItem>
              {statusList?.map((item) => (
                <MenuItem value={item || singleCompletedApr?.approval_status}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          {status !== 'Rejected' && (
            <>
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
                  selected={approval_date}
                  onChange={(date) => {
                    setApproval_date(date);
                  }}
                />
              </Grid>
              <Grid item xs={12} md={3}>
                <CustomDatePicker
                  label={t('Expiry Date')}
                  minDate={approval_date}
                  selected={approval_expiry_date || null}
                  onChange={(date) => {
                    setApproval_expiry_date(date);
                  }}
                />
              </Grid>
              <Grid item xs={12} md={2.4}>
                <Tooltip title={singleCompletedApr?.preauth?.split('Approval/')[1]}>
                  <TextField
                    fullWidth
                    size="small"
                    focused
                    label={t('Pre-auth')}
                    helperText={`${singleCompletedApr?.preauth?.split('Approval/')[1]?.slice(0, 20)}...`}
                    sx={{
                      '.MuiFormHelperText-root': {
                        margin: '0 !important',
                        textAlign: 'right !important',
                      },
                    }}
                    type="file"
                    onChange={(e) => setPreauth(e.target.files[0])}
                  />
                </Tooltip>
              </Grid>
              <Grid item xs={12} md={0.6}>
                <IconButton sx={addPatient} onClick={() => window.open(`${singleCompletedApr?.preauth}`, '_blank')}>
                  <RemoveRedEyeIcon />
                </IconButton>
              </Grid>
            </>
          )}
          <Grid item xs={12} md={9}>
            <MuiTextField
              label={t('Remarks')}
              inputValue={remarks}
              changehandler={(newValue) => setRemarks(newValue)}
            />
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
            <MuiSubmitBtn type="button" text="save" onClick={() => handleSubmitPending()} />
          </Grid>
          <ApprovalRemarks remarks={singleCompletedApr?.remarks} />
        </Grid>
      </MuiSideModal>
    </>
  );
};

export default CompletedAprUpdateModal;
const statusList = ['Approved', 'In-Process', 'Reviewed', 'Rejected'];

const addPatient = {
  borderRadius: '5px',
  border: ' 1px solid',
  padding: '7px 8px',
  color: (t) => t.palette.primary.main,
};
