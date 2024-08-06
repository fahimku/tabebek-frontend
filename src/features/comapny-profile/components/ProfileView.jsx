import { Box, Grid } from '@mui/material';
import React, { useEffect, useState } from 'react';
import TableCell from '@mui/material/TableCell';
import TableRow from '@mui/material/TableRow';
import { useDispatch, useSelector } from 'react-redux';
import { GetCompanyProfile } from '../config/CompanyProfileApi';
import { useNavigate } from 'react-router-dom';
import MuiPagination from '../../../components/form/MuiPagination';
import moment from 'moment';
import NoData from '../../../components/ui/NoData';
import {
  HeadTitle,
  SubTitle,
  SubTitleBox,
  TitleValue,
  TitleWrapper,
  UpdateIcon,
  ViewLogo,
  ViewPageGrid,
  boxWrapper,
} from '../../../services/shared/sharedStyle';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import MuiTable from '../../../components/ui/MuiTable';
import { t } from 'i18next';
import { DownloadDocument, GetDocuments } from '../../../services/shared/SharedApi';

const ProfileView = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const docTitles = ['document_title', 'issue_date', 'expiry_date', 'action'];
  const {
    companyProfileData: {
      account_details,
      bank_details,
      address,
      country_code,
      country_id,
      currency,
      organization_email,
      organization_name,
      other_name,
      registration_number,
      tax_applied,
      tax_number,
      time_zone,
      logo,
      id,
    },
    // companyProfileData,
  } = useSelector((state) => state.CompanyProfileSlice);
  const { documentsList } = useSelector((state) => state.SharedSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  var taxApplied = JSON.parse(tax_applied || null);
  // console.log(companyProfileData);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);

  useEffect(() => {
    let body = {
      id: userData?.id,
      type: 'company_document',
      pagination: {
        start_point: page1,
        limit: rowsPerPage1,
      },
    };
    dispatch(GetDocuments(body));
  }, [page1, rowsPerPage1]);

  useEffect(() => {
    dispatch(GetCompanyProfile());
  }, []);

  return (
    <>
      <Box sx={boxWrapper}>
        <ViewPageGrid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('profile')}</HeadTitle>
              {roleHasPermissionList?.business_unit?.edit && (
                <MuiSubmitBtn
                  text="Update"
                  variant="contained"
                  width="6rem"
                  height="2.2rem"
                  onClick={() => navigate(`/company/update/${id}`)}
                />
              )}
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} lg={7} spacing={2}>
            <Grid container>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('business_name')}</SubTitle>
                <TitleValue>{organization_name || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('other_name')}</SubTitle>
                <TitleValue>{other_name || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('registration_no')}</SubTitle>
                <TitleValue>{registration_number || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('tax_number')}</SubTitle>
                <TitleValue>{tax_number || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('tax_applied')}</SubTitle>
                <TitleValue>
                  {taxApplied?.description
                    ? `${taxApplied?.description || ''} - ${Math.floor(taxApplied?.precentage) || ''}%`
                    : ''}
                </TitleValue>
              </SubTitleBox>

              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('currency')}</SubTitle>
                <TitleValue>{currency?.name || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('org_email')}</SubTitle>
                <TitleValue>{organization_email || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('country')}</SubTitle>
                <TitleValue>{country_id?.label || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('country')}</SubTitle>
                <TitleValue>{country_code?.name || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('time_zone')}</SubTitle>
                <TitleValue>{time_zone?.timezone || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('address')}</SubTitle>
                <TitleValue>{address || '-'}</TitleValue>
              </SubTitleBox>

              <Grid item xs={12}>
                <TitleWrapper>
                  <HeadTitle>{t('account_settings')}</HeadTitle>
                </TitleWrapper>
              </Grid>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('account_start_date')}</SubTitle>
                <TitleValue>{moment(account_details?.account_start_date).format('MM-DD-YYYY') || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('account_closure_date')}</SubTitle>
                <TitleValue>{moment(account_details?.account_closure_date).format('MM-DD-YYYY') || '-'}</TitleValue>
              </SubTitleBox>

              <Grid item xs={12}>
                <TitleWrapper>
                  <HeadTitle>{t('bank_details')}</HeadTitle>
                </TitleWrapper>
              </Grid>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('account_title')}</SubTitle>
                <TitleValue>{bank_details?.bank_account_title || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('account_number')}</SubTitle>
                <TitleValue>{bank_details?.bank_account_number || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('iban')}</SubTitle>
                <TitleValue>{bank_details?.bank_account_iban || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('swift')}</SubTitle>
                <TitleValue>{bank_details?.bank_account_swift || '-'}</TitleValue>
              </SubTitleBox>
              <SubTitleBox item xs={6} sm={4} xxl={3}>
                <SubTitle>{t('account_format')}</SubTitle>
                <TitleValue>{bank_details?.bank_account_format || '-'}</TitleValue>
              </SubTitleBox>
            </Grid>
          </Grid>

          <Grid item xs={12} lg={5} height="fit-content">
            <ViewLogo src={logo} alt="logoShow" />
            <SubTitle textAlign="center">{organization_name}</SubTitle>
            <SubTitle textAlign="center">{other_name}</SubTitle>
            <SubTitle textAlign="center">{address}</SubTitle>
            <SubTitle textAlign="center">{tax_number}</SubTitle>

            {documentsList?.total_rows !== 0 ? (
              <>
                <MuiTable headlist={docTitles}>
                  {documentsList?.data?.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell>{item.title}</TableCell>
                      <TableCell>{moment(item.issue_date).format('MM-DD-YYYY')}</TableCell>
                      <TableCell>{moment(item.expiry_date).format('MM-DD-YYYY')}</TableCell>
                      <TableCell>
                        <UpdateIcon onClick={() => dispatch(DownloadDocument(item))} />
                      </TableCell>
                    </TableRow>
                  ))}
                </MuiTable>
                <MuiPagination
                  page={page1}
                  rowsPerPage={rowsPerPage1}
                  setPage={setPage1}
                  setRowsPerPage={setRowsPerPage1}
                  label={t('documents_per_page')}
                  count={documentsList?.total_rows}
                />
              </>
            ) : (
              <NoData value="Documents" />
            )}
          </Grid>
        </ViewPageGrid>
      </Box>
    </>
  );
};

export default ProfileView;
