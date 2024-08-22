import { Box, Grid, IconButton } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useLocation, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { GetSOStaff, SOStaffSp } from '../../config/ServiceOrderApi';
import {
  handleCashMultiStaffServices,
  handlePractitioners,
  handleSOSelectedItems,
} from '../config/CashServiceOrderSlice';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { inputStyle } from 'src/features/Inventory/pages/services/add-update-services/AssignedBusinessUnits';
import DeleteIcon from '@mui/icons-material/Delete';
import { provider_types } from 'src/services/shared/SharedObjects';
import { toast } from 'react-toastify';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { t } from 'i18next';

const CashStaff = ({ row, index }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soStaffList } = useSelector((state) => state?.ServiceOrderSlice);

  const [staffSearch, setStaffSearch] = useState('');

  const handleOpenStaff = () => {
    if (soStaffList?.length === 0) {
      dispatch(GetSOStaff());
    }
  };

  const handleStaffChange = (newValue) => {
    if (!newValue) {
      dispatch(
        handlePractitioners({
          check: 'STAFF_ID',
          staff_id: null,
          staff_type: index === 0 && provider_types[0],
          list: [],
          sp: null,
          subSp: null,
          index,
        })
      );
    } else {
      dispatch(
        SOStaffSp({
          date: '',
          practitioner_id: newValue?.id,
          allow_multiple_appointments: newValue?.allow_multiple_appointments || '',
        })
      )
        .unwrap()
        .then(({ data }) => {
          var list = [];
          var sp = null;
          var subSp = null;
          if (data?.success && data?.data?.length > 0) {
            list = data?.data;
            sp = list[0];
            subSp = sp?.sub_specialities?.length > 0 ? sp?.sub_specialities[0] : null;
          }
          dispatch(
            handlePractitioners({
              check: 'STAFF_ID',
              staff_id: newValue,
              staff_type: index === 0 && provider_types[0],
              list,
              sp,
              subSp,
              index,
            })
          );
        });
    }

    dispatch(handleServiceOrderStatus(true));
    // cash
    dispatch(
      handleCashMultiStaffServices({
        check: 'EMPTY',
      })
    );

    dispatch(
      handleSOSelectedItems({
        check: 'list',
        selectedItemsList: [],
        footerTotalObj: null,
      })
    );
  };

  return (
    <Box sx={inputStyle}>
      <MuiAutoComplete
        name="staff_id"
        label=""
        isRequired={true}
        disableClearable={true}
        list={soStaffList || []}
        disabled={viewOnly || id}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.name || ''}
        inputValue={staffSearch || ''}
        onInputChange={(newValue) => setStaffSearch(newValue)}
        value={row?.staff_id}
        changehandler={(newValue) => handleStaffChange(newValue)}
        onOpen={() => handleOpenStaff()}
      />
    </Box>
  );
};

const CashSpeciality = ({ row, index }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;

  const [specialitySearch, setSpecialitySearch] = useState('');

  const handleSpChange = (newValue) => {
    if (!newValue) {
      dispatch(
        handlePractitioners({
          check: 'SPECIALITY_ID',
          sp: null,
          subSp: null,
          index,
        })
      );
    } else {
      var subSp = newValue?.sub_specialities?.length > 0 ? newValue?.sub_specialities[0] : null;
      dispatch(
        handlePractitioners({
          check: 'SPECIALITY_ID',
          sp: newValue,
          subSp,
          index,
        })
      );
    }
    dispatch(handleServiceOrderStatus(true));
    // cash
    dispatch(
      handleCashMultiStaffServices({
        check: 'EMPTY',
      })
    );
    dispatch(
      handleSOSelectedItems({
        check: 'list',
        selectedItemsList: [],
        footerTotalObj: null,
      })
    );
  };
  return (
    <Box sx={inputStyle}>
      <MuiAutoComplete
        name="specialty_id"
        label=""
        isRequired={true}
        disableClearable={true}
        disabled={viewOnly || !row?.staff_id?.id}
        list={row?.spList}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.speciality_name || option?.name || ''}
        inputValue={specialitySearch || ''}
        onInputChange={(newValue) => setSpecialitySearch(newValue)}
        value={row?.specialty_id}
        changehandler={(newValue) => handleSpChange(newValue)}
      />
    </Box>
  );
};

const CashStaffType = ({ row, index }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const [staffTypeSearch, setStaffTypeSearch] = useState('');
  return (
    <Box sx={inputStyle}>
      <MuiAutoComplete
        name="staff_type"
        label=""
        isRequired={true}
        disableClearable={true}
        disabled={viewOnly || id || !row?.staff_id?.id}
        list={provider_types}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.title || ''}
        inputValue={staffTypeSearch || ''}
        onInputChange={(newValue) => setStaffTypeSearch(newValue)}
        value={row?.staff_type}
        //   changehandler={(newValue) => handleSpChange(newValue)}
      />
    </Box>
  );
};

const CashSOPractitioners = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { practitionerList } = useSelector((state) => state?.CashServiceOrderSlice);
  const { soPatient } = useSelector((state) => state?.ServiceOrderSlice);

  const handleAddStaff = () => {
    const uniqueValues = new Set(practitionerList.map((v) => v?.staff_id?.id));
    if (uniqueValues.size < practitionerList.length) return toast.warn(t('duplicate_or_empty_row_found'));
    else {
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handlePractitioners({
          check: 'ADD_ITEM',
        })
      );
    }
  };

  const handleDeleteStaff = (row, index) => {
    dispatch(handleServiceOrderStatus(true));
    dispatch(
      handlePractitioners({
        check: 'DELETE_ITEM',
        index,
      })
    );
  };

  const tableColums = [
    {
      name: t('no'),
      sortable: false,
      omit: false,
      width: '4rem',
      cell: (_, index) => `${index + 1}.`,
    },
    {
      name: t('practitioner'),
      sortable: false,
      omit: false,
      cell: (row, index) => <CashStaff row={row} index={index} />,
    },
    {
      name: t('speciality'),
      sortable: false,
      omit: false,
      cell: (row, index) => <CashSpeciality row={row} index={index} />,
    },
    // {
    //   name: 'Type',
    //   sortable: false,
    //   omit: false,
    //   cell: (row, index) => <CashStaffType row={row} index={index} />,
    // },
    {
      name: t('action'),
      omit: !soPatient?.is_group,
      cell: (row, index) =>
        practitionerList?.length > 1 && (
          <IconButton onClick={() => handleDeleteStaff(row, index)}>
            <DeleteIcon />
          </IconButton>
        ),
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <StyledDataTable columns={tableColums} data={practitionerList} />
        </Grid>
        {soPatient?.is_group && (
          <Grid item xs={12}>
            <MuiSubmitBtn
              text={t('add_practitioner')}
              variant="text"
              type="button"
              width="9rem"
              height="2.3rem"
              startIcon={<AddIcon />}
              onClick={() => handleAddStaff()}
            />
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default CashSOPractitioners;
