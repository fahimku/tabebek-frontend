import { Collapse, Grid, IconButton, MenuItem, Skeleton, TableCell, TableRow } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import MuiSelect from '../../../../../../components/form/MuiSelect';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import SettingsIcon from '@mui/icons-material/Settings';
import MuiSubmitBtn from '../../../../../../components/form/MuiSubmitBtn';
import MuiTable from '../../../../../../components/ui/MuiTable';
import NoData from '../../../../../../components/ui/NoData';
import { useDispatch, useSelector } from 'react-redux';
import { handleAllergies, handleClinicalReset } from 'src/features/clinical/config/ClinicalSlice';
import { GetClinicalAllergies } from 'src/features/clinical/config/ClinicalApi';
import { useLocation } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';

const AddUpdateAllergies = ({ open, loading, setLoading, setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { allergies, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const [mOpen, setMOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const { control, handleSubmit } = useForm({
    defaultValues: {
      allergy_type: '',
      allergen: '',
      reaction: '',
    },
  });
  // console.log(allergies)

  useEffect(() => {
    if (allergies.length > 0) {
      return;
    }
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    // dispatch(handleClinicalReset());
    setLoading(true);
    dispatch(GetClinicalAllergies(aptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        }
      });
  }, []);

  const handleAdd = (data) => {
    setIsDraft(true);
    dispatch(
      handleAllergies({
        item: data,
        type: 'add',
      })
    );
  };

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  const tableColumns = [
    {
      name: 'SN',
      sortable: false,
      selector: (_, index) => index + 1 || '-',

      cell: (_, index) => <CustomTableCell value={index + 1 || '-'} />,
    },

    {
      name: 'Allergen',
      sortable: false,
      selector: (row) => row?.allergy_type || '-',

      cell: (row) => <CustomTableCell value={row?.allergy_type || '-'} />,
    },
    {
      name: 'Reaction',
      sortable: false,
      selector: (row) => row?.allergen || '-',

      cell: (row) => <CustomTableCell value={row?.allergen || '-'} />,
    },
    {
      name: 'Allergy Type',
      sortable: false,
      selector: (row) => row?.reaction || '-',

      cell: (row) => <CustomTableCell value={row?.reaction || '-'} />,
    },

    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setMOpen(true);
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
      <Collapse in={open} timeout="auto" unmountOnExit>
        <Grid
          container
          spacing={2}
          marginTop
          marginBottom
          component="form"
          noValidate
          onSubmit={handleSubmit(handleAdd)}
        >
          <Grid item xs={12} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="allergy_type"
              label={t('Allergy Type')}
              required={true}
              control={control}
              rules={{
                required: false,
              }}
            >
              {allergytypeList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} md={3} xl={2}>
            <MuiSelect
              name="allergen"
              label={t('Allergen')}
              disabled={disabledStatus}
              required={true}
              control={control}
              rules={{
                required: false,
              }}
            >
              {allergenList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSelect
              disabled={disabledStatus}
              name="reaction"
              label={t('Reaction')}
              required={true}
              control={control}
              rules={{
                required: false,
              }}
            >
              {reactList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={6} sm={4} md={3} xl={2}>
            <MuiSubmitBtn text="Add" disabled={disabledStatus} />
          </Grid>

          <Grid item xs={12}>
            <DataTable
              title={''}
              columns={visibleColumns}
              data={allergies || []}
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
      </Collapse>

      <DataTableSettingModal
        open={mOpen}
        close={() => setMOpen(false)}
        tableColums={tableColumns}
        omittedColumns={omittedColumns}
        preDisabled={['Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default AddUpdateAllergies;

const tableHead = ['SN', 'Allergy Type', 'Allergen', 'reaction'];

const allergytypeList = ['drug Allergy', 'dust Allergy', 'food Allergy', 'skin Allergy'];

const allergenList = [];
const reactList = ['miled', 'fatal', 'severe'];
