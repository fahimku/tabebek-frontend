import { Box, Card, Grid, IconButton, MenuItem, TextField, Tooltip, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { ReviewAprStatus } from '../../config/ApprovalApi';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { handleApprovalList, handleEmptyData } from '../../config/ApprovalSlice';
import { toast } from 'react-toastify';
import moment from 'moment';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { CollapseStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { handleReviewedApprovals } from '../../config/ApprovalSlice';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import ApprovalPkgServices from '../ApprovalPkgServices';
import { useNavigate } from 'react-router-dom';
import ApprovalRemarks from '../../components/ApprovalRemarks';
import AutoSOInvApprovedModal from './AutoSOInvApprovedModal';
import ReviewedUnApprovedSerModal from './ReviewedUnApprovedSerModal';
import { renderOption } from 'src/utils/formateStrings';

const ReviewedModal = ({ open, close, selectedId }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { singleReviewApr, reviewedSelectedArr } = useSelector((state) => state.ApprovalSlice);
  const logedInBUObj = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];

  const pInfo = singleReviewApr?.patient_information;
  const pInsInfo = singleReviewApr?.patient_insurance_information;

  const pMrn = pInfo?.patient_mrn || '';
  const fName = pInfo?.first_name || '';
  const mName = pInfo?.middle_name || '';
  const lName = pInfo?.family_name || '';
  const pName = `${pMrn} ${fName} ${mName} ${lName}`;
  const pDOB = pInfo?.date_of_birth ? moment(pInfo?.date_of_birth).format('DD-MM-YYYY') : '';
  const policyExpDate = pInsInfo?.expiry_date ? moment(pInsInfo?.expiry_date).format('DD-MM-YYYY') : '';
  const chiefInfo =
    singleReviewApr?.chief_complaints?.length > 0 ? singleReviewApr?.chief_complaints[0]?.chief_complaint : '';
  const diagnosisInfo = singleReviewApr?.diagnosis;

  const serviceList = singleReviewApr?.services;

  const [status, setStatus] = useState('');
  const [approval_no, setApproval_no] = useState('');
  const [approval_expiry_date, setApproval_expiry_date] = useState(null);
  const [approval_date, setApproval_date] = useState(null);
  const [preauth, setPreauth] = useState(null);
  const [remarks, setRemarks] = useState('');
  const [popup, setPopup] = useState(false);
  const [showSerPopup, setShowSerPopup] = useState(false);

  useEffect(() => {
    if (singleReviewApr?.id) {
      const aprDate = singleReviewApr?.approval_date ? moment(singleReviewApr?.approval_date).format('DD-MM-YYYY') : '';
      const aprExpDate = singleReviewApr?.approval_expiry_date
        ? moment(singleReviewApr?.approval_expiry_date).format('DD-MM-YYYY')
        : '';
      setStatus(singleReviewApr?.approval_status || '');
      setApproval_no(singleReviewApr?.approval_number || '');
      setApproval_date(singleReviewApr?.approval_date || '');
      setApproval_expiry_date(singleReviewApr?.approval_expiry_date || '');
      // setRemarks(
      //   singleReviewApr?.remarks?.length > 0 ? singleReviewApr?.remarks?.map((i) => i?.remarks)?.toString() : ''
      // );
    }
  }, [singleReviewApr]);

  const handleSubmitPending = () => {
    const expDate = approval_expiry_date ? moment(approval_expiry_date) : null;
    const aprDate = approval_date ? moment(approval_date) : null;

    const formattedExpDate = expDate ? expDate.format('DD-MM-YYYY') : '';
    const formattedAprDate = aprDate ? aprDate.format('DD-MM-YYYY') : '';

    if (!status || !approval_no || !approval_expiry_date) {
      toast.warning('Please, fill all fields');
      return;
    }
    if (expDate.isBefore(aprDate)) {
      toast.warn("Expiry date can't be before the approval date.");
      return;
    }

    let selectedServices = new Set();
    let unselectedServices = new Set();

    serviceList?.forEach((item) => {
      const isSelected = reviewedSelectedArr?.some((i) => i?.id === item?.id);

      if (isSelected) {
        if (item?.type === 'Service') {
          selectedServices.add(item?.id);
        } else if (item?.type === 'Package') {
          item?.services?.forEach((j) => selectedServices.add(j?.id));
        }
      } else {
        if (item?.type === 'Service') {
          unselectedServices.add(item?.id);
        } else if (item?.type === 'Package') {
          item?.services?.forEach((j) => unselectedServices.add(j?.id));
        }
      }
    });

    const body = {
      id: singleReviewApr?.id,
      business_unit_id: logedInBUObj?.id,
      service_order_id: singleReviewApr?.service_order_id,
      patient_id: singleReviewApr?.patient_id,
      staff_id: singleReviewApr?.staff_id || '',
      insurance_company_id: pInsInfo?.insurance_id || '',
      policy_id: pInsInfo?.policy_id || '',
      class_id: pInsInfo?.class_id || '',
      approval_status: status === 'Approved' ? 'Completed' : status || '',
      approval_number: approval_no,
      approval_date: formattedAprDate,
      approval_expiry_date: formattedExpDate,
      duplicate_approval_number: logedinBusinessunitList[0]?.setting?.duplicate_approval_number || false,
      preauth: preauth || '',
      remarks: remarks,
      item_ids: Array.from(selectedServices).toString(),
      unCheckeServices: Array.from(unselectedServices).toString(),
      activity_log: '',
      comment: '',
      so_create: logedInBUObj?.setting?.auto_invoices_on_approvals ? 'Yes' : 'No',
    };

    // console.log({ body, selectedServices, unselectedServices });

    if (selectedServices.size === 0) return toast.warn('Please select at least one service.');
    if (status === 'Reviewed') return toast.warn('Approval is already in reviewed stage.');
    dispatch(ReviewAprStatus(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          console.log(data?.data);
          if (data?.data) {
            if (status === 'Approved' && data?.data?.success) {
              setPopup(true);
              console.log('Auto SO Inv Approved');
            } else {
              setShowSerPopup(true);
            }
          }
          if (serviceList?.length === selectedServices.size) {
            dispatch(handleApprovalList({ check: 'reviewed', id: selectedId }));
            dispatch(handleEmptyData());
          }
          // close();
        }
      });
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
        handleReviewedApprovals({
          check: 'select',
          newArr: state.selectedRows,
        })
      );
    },
    [reviewedSelectedArr]
  );

  const isSelectedRows = React.useCallback((row) => row?.id, []);

  const ExpandedComponent = React.useCallback(({ data }) => <ApprovalPkgServices selectedItem={data} />, []);

  return (
    <>
      <MuiSideModal title={t('Reviewed Preview')} open={open} close={close}>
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
                {singleReviewApr?.practitioners?.map((i) => (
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
                      navigate(`/billing/update-service-order/${singleReviewApr?.service_order_id}`, {
                        state: {
                          isView: singleReviewApr?.order_number ? true : false,
                          status: singleReviewApr?.order_number ? 'Approve' : 'Draft',
                          billType: 'Insurance',
                        },
                      });
                    }}
                  >
                    {singleReviewApr?.order_number
                      ? `SO - ${singleReviewApr?.order_number || ''}`
                      : `DRFT - ${singleReviewApr?.draft_number || ''}`}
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
        <Grid container spacing={2} marginTop>
          <Grid item xs={12} md={3}>
            <MuiSelect label={t('Status')} value={status} changeHandler={(newValue) => setStatus(newValue)}>
              <MenuItem value="">Choose</MenuItem>
              {statusList?.map((item) => (
                <MenuItem value={item || singleReviewApr?.approval_status}>{item}</MenuItem>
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
                <Tooltip title={singleReviewApr?.preauth?.split('Approval/')[1]}>
                  <TextField
                    fullWidth
                    size="small"
                    focused
                    label={t('Pre-auth')}
                    helperText={`${singleReviewApr?.preauth?.split('Approval/')[1]?.slice(0, 20)}...`}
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
                <IconButton sx={addPatient} onClick={() => window.open(`${singleReviewApr?.preauth}`, '_blank')}>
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
          <ApprovalRemarks remarks={singleReviewApr?.remarks} />
        </Grid>
      </MuiSideModal>
      {popup && (
        <AutoSOInvApprovedModal open={popup} close={() => setPopup(false)} mainClose={close} aprlDate={approval_date} />
      )}
      {showSerPopup && (
        <ReviewedUnApprovedSerModal open={showSerPopup} close={() => setShowSerPopup(false)} mainClose={close} />
      )}
    </>
  );
};

export default ReviewedModal;
const statusList = ['Approved', 'In-Process', 'Reviewed', 'Rejected'];

const addPatient = {
  borderRadius: '5px',
  border: ' 1px solid',
  padding: '7px 8px',
  color: (t) => t.palette.primary.main,
};
// if (singleReviewApr?.preauth) {
//   const fileName = singleReviewApr?.preauth?.split('Approval/')[1];
//   const fileInput = document.querySelector('input[type="file"]');
//   const myFile = new File(['Hello World!'], fileName, {
//     type: 'text/plain',
//     lastModified: new Date(),
//   });
//   const dataTransfer = new DataTransfer();
//   dataTransfer?.items?.add(myFile);
//   if (fileInput) {
//     fileInput.files = dataTransfer?.files;
//   }
// }
