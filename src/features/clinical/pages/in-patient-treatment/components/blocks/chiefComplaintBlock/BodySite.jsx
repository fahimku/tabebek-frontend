import { Box, Grid, IconButton, MenuItem, Skeleton } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { PatientHistoryBox } from 'src/features/clinical/styles';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import { handleBodySiteList } from 'src/features/clinical/config/ClinicalSlice';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';

const BodySite = ({ loading, setIsDraft }) => {
  const dispatch = useDispatch();
  const { body_sites, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);
  const { control, handleSubmit, watch, reset } = useForm({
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
    reset();
  };

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  const tableColumns = [
    {
      name: 'No',
      sortable: false,
      selector: (_, index) => index + 1 || '-',

      cell: (_, index) => <CustomTableCell value={index + 1 || '-'} />,
    },

    {
      name: 'Body Site',
      sortable: false,
      selector: (row) => row?.body_site || '-',

      cell: (row) => <CustomTableCell value={row?.body_site || '-'} />,
    },
    {
      name: 'Laterality',
      sortable: false,
      selector: (row) => row?.laterality || '-',

      cell: (row) => <CustomTableCell value={row?.laterality || '-'} />,
    },
    {
      name: 'Onset',
      sortable: false,
      selector: (row) => row?.onset || '-',

      cell: (row) => <CustomTableCell value={row?.onset || '-'} />,
    },
    {
      name: 'Onset Type',
      sortable: false,
      selector: (row) => row?.onset_type || '-',

      cell: (row) => <CustomTableCell value={row?.onset_type || '-'} />,
    },
    {
      name: 'Pain Score',
      sortable: false,
      selector: (row) => row?.pain_score || '-',

      cell: (row) => <CustomTableCell value={row?.pain_score || '-'} />,
    },

    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(true);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
    },
  ];
  const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  return (
    <>
      <PatientHistoryBox>
        <Box className="head">{t('Body Site')}</Box>
        <Box className="body">
          <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleBodySite)}>
            <Grid item xs={12} md={4}>
              {loading ? (
                <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
              ) : (
                <MuiAutoComplete
                  name="body_site"
                  disabled={disabledStatus}
                  label={t('Body Site')}
                  disableClearable={true}
                  placeholder={'Choose...'}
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
            <Grid item xs={12} md={4}>
              {loading ? (
                <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
              ) : (
                <MuiTextField
                  disabled={disabledStatus}
                  name="laterality"
                  label={t('Laterailty')}
                  required={true}
                  control={control}
                  placeholder={'Enter Value...'}
                  rules={{
                    required: true,
                  }}
                />
              )}
            </Grid>
            <Grid item xs={12} md={4}>
              {loading ? (
                <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
              ) : (
                <MuiTextField
                  disabled={disabledStatus}
                  name="onset"
                  label={t('On Set')}
                  placeholder={'Enter Value...'}
                  required={true}
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              )}
            </Grid>
            <Grid item xs={12} md={4}>
              {loading ? (
                <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
              ) : (
                <MuiSelect
                  name="onset_type"
                  disabled={disabledStatus}
                  label={t('Type')}
                  required={true}
                  placeholder={'Choose'}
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
            <Grid item xs={12} md={4}>
              {loading ? (
                <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
              ) : (
                <MuiSelect
                  disabled={disabledStatus}
                  name="pain_score"
                  label={t('Pain Score')}
                  placeholder={'Choose'}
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
            <Grid item xs={12} md={4}>
              {loading ? (
                <Skeleton variant="text" width="5rem" sx={{ fontSize: '2.5rem' }} />
              ) : (
                <MuiSubmitBtn disabled={disabledStatus} text={t('add')} width="5rem" />
              )}
            </Grid>
            <Grid item xs={12}>
              <DataTable
                title={''}
                columns={visibleColumns}
                data={body_sites || []}
                pagination
                paginationComponent={DataTablePagination}
                direction="auto"
                responsive
                subHeaderAlign="right"
                fixedHeader
                highlightOnHover
                pointerOnHover
                customStyles={customStyles}
              />
            </Grid>
          </Grid>
        </Box>
      </PatientHistoryBox>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColumns}
        omittedColumns={omittedColumns}
        preDisabled={['Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default BodySite;

const bodySiteList = ['Abdomen', 'Mouth', 'Eye', 'hand'];
