import { Grid, IconButton, ListItemIcon, ListItemText, MenuItem } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import MuiSelect from '../../../../../../components/form/MuiSelect';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import SettingsIcon from '@mui/icons-material/Settings';
import MuiSubmitBtn from '../../../../../../components/form/MuiSubmitBtn';
import { useDispatch, useSelector } from 'react-redux';
import { handleAllergies, handleClinicalActivityLogs, handleResetAllClinical } from 'src/features/clinical/config/ClinicalSlice';
import { GetClinicalAllergies } from 'src/features/clinical/config/ClinicalApi';
import { useLocation } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { Delete, Edit, MoreVert } from '@mui/icons-material';
import DropDown from 'src/components/ui/DropDown';
import { toast } from 'react-toastify';

const AddUpdateAllergies = ({ setLoading, setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { allergies, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const [mOpen, setMOpen] = useState(false);
  const [edit, setEdit] = useState('')
  const [omittedColumns, setOmittedColumns] = useState([]);
  const { control, handleSubmit, reset, setValue } = useForm({
    defaultValues: {
      allergy_type: '',
      allergen: '',
      reaction: '',
    },
  });
  const [activityData, setActivityData] = useState('')  

  useEffect(() => {
    // if (allergies.length > 0) {
    //   return;
    // }
    // if (dataFetchRef.current) return;
    // dataFetchRef.current = true;

    setLoading(true);
    dispatch(GetClinicalAllergies(aptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setActivityData(data?.data?.allergies || "");
          setLoading(false);
        }
      });
  }, []);

  const handleAdd = (data) => {
    if (data?.allergy_type === '' && data?.reaction  === '') {
      return toast.warn('Please fill the form');
    }
    else {
      setIsDraft(true);
      if (edit === '') {
        dispatch(
          handleAllergies({
            item: data,
            type: 'add',
          })
        );
      } else {
        dispatch(
          handleAllergies({
            type: "update",
            index: edit,
            item: data
          })
        )
      }
      dispatch(
        handleClinicalActivityLogs({
          check: 'addUpdate',
          id: "Clinical Allergies",
          newLog: data || 'N/A',
          updatedBy: userData?.name || "",
          prevValue: activityData || 'N/A',
        })
      );
      reset();
      setEdit('')
    }
    
  };

  const tableColumns = [
    {
      name: 'SN',
      sortable: false,
      selector: (_, index) => index + 1 || '-',

      cell: (_, index) => <CustomTableCell value={index + 1 || '-'} />,
    },

    // {
    //   name: 'Allerge',
    //   sortable: false,
    //   selector: (row) => row?.allergy_type || '-',

    //   cell: (row) => <CustomTableCell value={row?.allergy_type || '-'} />,
    // },
    {
      name: 'Allergy Type',
      sortable: false,
      selector: (row) => row?.allergy_type || '-',

      cell: (row) => <CustomTableCell value={row?.allergy_type || '-'} />,
    },
    {
      name: 'Reaction',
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
      allowOverflow: true,
      button: true,
      cell: (row, index) => (
        <TableAction row={row} setValue={setValue} setEdit={setEdit} index={index} />
      )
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
      <Grid container spacing={2} marginTop marginBottom component="form" noValidate onSubmit={handleSubmit(handleAdd)}>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name='allergy_type'
            label={t('Allergy Type')}
            getOptionLabel={option => option || ""}
            disableClearable={false}
            isOptionEqualToValue={(option, value) => option === value}
            list={allergytypeList}
            control={control}
            rules={{
              required: false,
            }}
          />
          {/* <MuiSelect
            disabled={disabledStatus}
            name="allergy_type"
            label={t('Allergy Type')}
            placeholder="Choose..."
            required={true}
            control={control}
            rules={{
              required: true,
            }}
          >
            {allergytypeList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect> */}
        </Grid>
        {/* <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name='allergen'
            label={t('Allergen')}
            getOptionLabel={option => option || ""}
            disableClearable={false}
            isOptionEqualToValue={(option, value) => option === value}
            list={allergenList}
            control={control}
            rules={{
              required: false,
            }}
          />
          {/* <MuiSelect
            name="allergen"
            disabled={disabledStatus}
            required={true}
            placeholder="Choose..."
            control={control}
            rules={{
              required: false,
            }}
          >

            {allergenList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect> 
      </Grid> */}
        <Grid item xs={6} sm={4} md={3}>
          <MuiAutoComplete
            name='reaction'
            label={t('Reaction')}
            getOptionLabel={option => option || ""}
            disableClearable={false}
            isOptionEqualToValue={(option, value) => option === value}
            list={reactList}
            control={control}
            rules={{
              required: false,
            }}
          />
          {/* <MuiSelect
            disabled={disabledStatus}
            name="reaction"
            label={t('Reaction')}
            required={true}
            placeholder="Choose..."
            control={control}
            rules={{
              required: true,
            }}
          >
            {reactList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect> */}
        </Grid>
        <Grid item xs={6} sm={4} md={3}>
          <MuiSubmitBtn text={edit !== '' ? "Update" : "Add"} disabled={disabledStatus} />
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
      </Grid >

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


const TableAction = ({ row, setValue, setEdit, index }) => {
  const dispatch = useDispatch();
  const [anchorEl, setAnchorEl] = useState(null);
  const handleEdit = () => {
    setValue("allergy_type", row?.allergy_type);
    setValue("allergen", row?.allergen);
    setValue("reaction", row?.reaction);
    setEdit(index);
  }

  const handleDelete = () => {
    dispatch(handleAllergies({
      type: "remove",
      index
    }))
  }
  return (
    <>
      <IconButton onClick={(event) => setAnchorEl(event.currentTarget)} >
        <MoreVert />
      </IconButton>
      {anchorEl && (
        <DropDown ddlist={[]} ddWidth="6rem" control={anchorEl} setcontrol={setAnchorEl}>
          <MenuItem onClick={handleEdit}>
            <ListItemIcon >
              <Edit fontSize="small" />
            </ListItemIcon>
            <ListItemText>Edit</ListItemText>
          </MenuItem>
          <MenuItem onClick={handleDelete}>
            <ListItemIcon>
              <Delete fontSize="small" />
            </ListItemIcon>
            <ListItemText>Delete</ListItemText>
          </MenuItem>
        </DropDown>
      )}
    </>
  )
}

const allergytypeList = ['Drug Allergy', 'Dust Allergy', 'Food Allergy', 'Skin Allergy'];

const allergenList = [];
const reactList = ['Miled', 'Fatal', 'Severe'];
