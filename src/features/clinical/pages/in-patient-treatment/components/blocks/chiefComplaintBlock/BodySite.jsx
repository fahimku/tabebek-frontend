import { Box, Grid, MenuItem, Skeleton, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { PatientHistoryBox } from 'src/features/clinical/styles';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import { handleBodySiteList } from 'src/features/clinical/config/ClinicalSlice';

const BodySite = ({ loading, setIsDraft }) => {
  const dispatch = useDispatch();
  const { body_sites, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const { control, handleSubmit, watch } = useForm({
    defaultValues: {
      body_site: '',
      laterality: '',
      onset: '',
      onset_type: '',
      pain_score: '',
    },
  });

  const handleBodySite = (data) => {
    setIsDraft(true);
    dispatch(
      handleBodySiteList({
        type: 'add',
        newObj: data,
      })
    );
  };

  const tableSkeleton = (
    <MuiTable headlist={tableHead}>
      {[1, 2, 3]?.map((_, index) => (
        <TableRow key={index}>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
        </TableRow>
      ))}
    </MuiTable>
  );

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  return (
    <PatientHistoryBox>
      <Box className="head">{t('Body Site')}</Box>
      <Box className="body">
        <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleBodySite)}>
          <Grid item xs={12} md={2}>
            {loading ? (
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            ) : (
              <MuiAutoComplete
                name="body_site"
                disabled={disabledStatus}
                label={t('body site')}
                disableClearable={true}
                required={true}
                list={bodySiteList}
                getOptionLabel={(option) => option}
                control={control}
                rules={{
                  required: true,
                }}
              />
            )}
          </Grid>
          <Grid item xs={12} md={2}>
            {loading ? (
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            ) : (
              <MuiTextField
                disabled={disabledStatus}
                name="laterality"
                label={t('laterailty')}
                required={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            )}
          </Grid>
          <Grid item xs={12} md={2}>
            {loading ? (
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            ) : (
              <MuiTextField
                disabled={disabledStatus}
                name="onset"
                label={t('on set')}
                required={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            )}
          </Grid>
          <Grid item xs={12} md={2}>
            {loading ? (
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            ) : (
              <MuiSelect
                name="onset_type"
                disabled={disabledStatus}
                label={t('type')}
                required={true}
                control={control}
                rules={{
                  required: true,
                }}
              >
                {[1, 2, 3, 4].map((item, index) => (
                  <MenuItem value={item} key={index}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            )}
          </Grid>
          <Grid item xs={12} md={2}>
            {loading ? (
              <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
            ) : (
              <MuiSelect
                disabled={disabledStatus}
                name="pain_score"
                label={t('pain score')}
                required={true}
                control={control}
                rules={{
                  required: true,
                }}
              >
                {[1, 2, 3, 4].map((item, index) => (
                  <MenuItem value={item} key={index}>
                    {item}
                  </MenuItem>
                ))}
              </MuiSelect>
            )}
          </Grid>
          <Grid item xs={12} md={2}>
            {loading ? (
              <Skeleton variant="text" width="5rem" sx={{ fontSize: '2.5rem' }} />
            ) : (
              <MuiSubmitBtn disabled={disabledStatus} text={t('add')} width="5rem" />
            )}
          </Grid>
          <Grid item xs={12}>
            {loading ? (
              tableSkeleton
            ) : body_sites?.length !== 0 ? (
              <>
                <MuiTable headlist={tableHead}>
                  {body_sites?.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell>{item?.body_site}</TableCell>
                      <TableCell>{item?.laterality}</TableCell>
                      <TableCell>{item?.onset}</TableCell>
                      <TableCell>{item?.onset_type}</TableCell>
                      <TableCell>{item?.pain_score}</TableCell>
                    </TableRow>
                  ))}
                </MuiTable>
              </>
            ) : (
              <NoData value={t('body sites')} />
            )}
          </Grid>
        </Grid>
      </Box>
    </PatientHistoryBox>
  );
};

export default BodySite;
const tableHead = ['body site', 'laterality', 'onset', 'onset type', 'pain score'];
const bodySiteList = ['Abdomen', 'Mouth', 'Eye', 'hand'];
