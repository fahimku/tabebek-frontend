import { useRef } from 'react';
import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { debounceFunc } from 'src/constants/helper';
import { useCallback } from 'react';
import { GetArchivedTemplateNotes } from '../config/TreatmentNotesTemplatesApi';
import ArchiveTempNoteTable from './ArchiveTempNoteTable';
import { boxWrapper } from 'src/services/shared/sharedStyle';

const ArchiveTempNoteList = () => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const fetchRef = useRef(false);
  const { control, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { archivedTemplateNotesList } = useSelector((state) => state.TreatmentNotesTemplatesSlice);
  // console.log(archivedTemplateNotesList);

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_point: 0,
    limit: 10,
    search: '',
    status: 'Archive',
    template_type: "",
    assign_template: ''
  };

  const fetchList = () => {
    setLoading(true);
    body.search = watch('search');
    dispatch(GetArchivedTemplateNotes(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleSearchChange = useCallback(
    debounceFunc((newValue) => {
      searchRef.current = newValue;
      body.search = searchRef.current;
      return fetchList();
    }, 1000),
    []
  );

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, _) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
  }, []);

  const filters = (
    <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
      <Grid item xs={12} sx={6} md={6}>
        <MuiTextField
          innerRef={searchRef}
          name="search"
          label={t('Search')}
          required={false}
          changehandler={(newValue) => handleSearchChange(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={boxWrapper}>
        {filters}
        <ArchiveTempNoteTable
          tableData={archivedTemplateNotesList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
          fetchList={fetchList}
        />
      </Box>
    </>
  );
};

export default ArchiveTempNoteList;
