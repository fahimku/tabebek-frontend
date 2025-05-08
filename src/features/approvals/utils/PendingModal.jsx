import { Box, Card, Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import { PendingAprStatus } from '../config/ApprovalApi';
import { handleApprovalList, handlePendingApprovals } from '../config/ApprovalSlice';
import { toast } from 'react-toastify';
import moment from 'moment';
import { CollapseStyle, HeadTitle, StyledDataTable, TitleWrapper } from 'src/services/shared/sharedStyle';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiTextField from 'src/components/form/MuiTextField';
import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import ApprovalPkgServices from './ApprovalPkgServices';
import { useNavigate } from 'react-router-dom';
import { renderOption } from 'src/utils/formateStrings';

const PendingModal = ({ open, close, id }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { singlePendingApr, pendingSelectedArr } = useSelector((state) => state.ApprovalSlice);
  const pInfo = singlePendingApr?.patient_information;
  const pInsInfo = singlePendingApr?.patient_insurance_information;

  const pMrn = pInfo?.patient_mrn || '';
  const fName = pInfo?.first_name || '';
  const mName = pInfo?.middle_name || '';
  const lName = pInfo?.family_name || '';
  const pName = `${pMrn} ${fName} ${mName} ${lName}`;
  const pDOB = pInfo?.date_of_birth ? moment(pInfo?.date_of_birth).format('DD-MM-YYYY') : '';

  const policyExpDate = pInsInfo?.expiry_date ? moment(pInsInfo?.expiry_date).format('DD-MM-YYYY') : '';
  const chiefInfo =
    singlePendingApr?.chief_complaints?.length > 0 ? singlePendingApr?.chief_complaints[0]?.chief_complaint : '';
  const diagnosisInfo = singlePendingApr?.diagnosis;
  const serviceList = singlePendingApr?.services;
  // const medicineList = [];
  const expiryDate = pInsInfo?.expiry_date;
  const currentDate = moment();
  const isDateExpired = moment(expiryDate).isBefore(currentDate);
  const isInsExpired = pInsInfo?.insurance_id === singlePendingApr?.insurance_information;

  const handleSubmitPending = () => {
    var arr = [];
    pendingSelectedArr?.map((item) => {
      if (item?.type === 'Service') {
        arr.push(item?.id);
      }
      if (item?.type === 'Package') {
        item?.services?.map((j) => {
          arr.push(j?.id);
        });
      }
    });
    if (arr?.length === 0) toast.warn('Please select atleast one service.');
    else {
      dispatch(
        PendingAprStatus({
          item_ids: arr,
          // medicineList: [],
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (serviceList?.length === arr?.length) {
              dispatch(
                handleApprovalList({
                  check: 'pending',
                  id,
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
      dispatch(
        handlePendingApprovals({
          check: 'select',
          newArr: state.selectedRows,
        })
      );
    },
    [pendingSelectedArr]
  );

  const isSelectedRows = React.useCallback((row) => row?.id, []);

  const ExpandedComponent = useCallback(({ data }) => <ApprovalPkgServices selectedItem={data} />, []);

  return (
    <MuiSideModal title={t('Pending Preview')} open={open} close={close}>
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
              {singlePendingApr?.practitioners?.map((i) => (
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
                    navigate(`/billing/update-service-order/${singlePendingApr?.id}`, {
                      state: {
                        isView: false,
                        status: 'Draft',
                        billType: 'Insurance',
                      },
                    });
                  }}
                >
                  {singlePendingApr?.order_number
                    ? `SO - ${singlePendingApr?.order_number}`
                    : `DRFT - ${singlePendingApr?.draft_number}`}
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
                  className={isInsExpired ? 'blinking styledLink' : 'styledLink'}
                  onClick={() => {
                    window.open(`/payers-edit/${pInfo?.id}`, '_blank');
                    // navigate(`/payers-edit/${pInfo?.id}`);
                  }}
                >
                  {renderOption(pInsInfo) || pInsInfo?.insurance_name || '-'} {isInsExpired && 'Insurance Expired.'}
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
                  className={isDateExpired ? 'blinking styledLink' : 'styledLink'}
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
              <Typography className={isDateExpired ? 'blinking content' : 'content'}>
                {policyExpDate} {isDateExpired && 'Policy Expired.'}
              </Typography>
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
        <Grid item xs={12}>
          <MuiTextField
            name="cheifComplaint"
            label={t('Chief Complaint')}
            disabled={true}
            type="textarea"
            inputValue={chiefInfo || ''}
            placeholder="Write minimum 100 words..."
            multiline={true}
            rows={5}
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
        {serviceList?.length !== 0 && (
          <>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('Services')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12} marginTop={3}>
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
          </>
        )}
        <Grid item xs={12} align="right">
          <MuiSubmitBtn
            variant="contained"
            disabled={isDateExpired}
            type="button"
            text="save"
            onClick={() => handleSubmitPending()}
          />
        </Grid>
      </Grid>
    </MuiSideModal>
  );
};

export default PendingModal;

{
  /* {medicineList?.length !== 0 && (
          <>
            <Grid
              item
              xs={12}
              sx={{
                textDecoration: 'underline',
              }}
            >
              Medicines:
            </Grid>
            <Grid item xs={12}>
              <MuiTable headlist={titles}>
                {medicineList?.map((item, index) => {
                  return (
                    <TableRow key={item?.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell align="center">
                        <MuiCheckBox
                          value={item?.checkbox_status}
                          changehandler={(newValue) => {
                            dispatch(
                              handlePendingApprovals({
                                selectedIndex: index,
                                value: newValue,
                              })
                            );
                          }}
                        />
                      </TableCell>
                      <TableCell>{item?.service_code}</TableCell>
                      <TableCell>{item?.service_description_english}</TableCell>
                      <TableCell>{item?.quantity}</TableCell>
                      <TableCell>{item?.unit_price}</TableCell>
                      <TableCell>{item?.gross_amount}</TableCell>
                      <TableCell>{item?.discount_amount}</TableCell>
                      <TableCell>{item?.vat_amount}</TableCell>
                      <TableCell>{item?.net_amount}</TableCell>
                    </TableRow>
                  );
                })}
              </MuiTable>
            </Grid>
          </>
        )} */
}
