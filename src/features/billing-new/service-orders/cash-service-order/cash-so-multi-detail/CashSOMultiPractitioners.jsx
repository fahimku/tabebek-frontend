import { Box, Grid, IconButton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleCashMultiStaffServices } from '../config/CashServiceOrderSlice';
import ServiceOrderSideModal from '../cash-service-order-side-modal';
import { toast } from 'react-toastify';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetSOStaff, SOStaffSp } from '../../config/ServiceOrderApi';
import { provider_types } from 'src/services/shared/SharedObjects';
import CashSOMultipleTable from './CashSOMultipleTable';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';

const CashStaff = ({ row, index }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soStaffList } = useSelector((state) => state?.ServiceOrderSlice);
  const { cashMultiStaffList } = useSelector((state) => state?.CashServiceOrderSlice);
  const { soPatient } = useSelector((state) => state?.ServiceOrderSlice);

  const [staffSearch, setStaffSearch] = useState('');

  const handleOpenStaff = () => {
    if (soStaffList?.length === 0) {
      dispatch(GetSOStaff());
    }
  };

  const handleStaffChange = (newValue) => {
    const isDupValue = cashMultiStaffList?.find((i) => i?.staff_id?.id === newValue?.id);
    if (isDupValue?.staff_id?.id) {
      toast.warn('Practitioner already selected.');
      setStaffSearch('');
      dispatch(
        handleCashMultiStaffServices({
          check: 'STAFF_ID',
          staff_id: null,
          staff_type: index === 0 && provider_types[0],
          list: [],
          sp: null,
          subSp: null,
          index,
        })
      );
    } else if (!newValue) {
      dispatch(
        handleCashMultiStaffServices({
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
            handleCashMultiStaffServices({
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
      setStaffSearch(newValue?.name);
    }

    dispatch(
      handleCashMultiStaffServices({
        check: 'EMPTY_INDEXED_ARR',
        index,
        type: soPatient?.patient_id?.id_type,
      })
    );
    dispatch(
      handleCashMultiStaffServices({
        check: 'CASH_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        type: soPatient?.patient_id?.id_type,
      })
    );
  };

  return (
    <Box>
      <MuiAutoComplete
        name="staff_id"
        label="Practitioner"
        isRequired={true}
        disableClearable={true}
        list={soStaffList || []}
        disabled={viewOnly}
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
  const { soPatient } = useSelector((state) => state?.ServiceOrderSlice);

  const [specialitySearch, setSpecialitySearch] = useState('');

  const handleSpChange = (newValue) => {
    if (!newValue) {
      dispatch(
        handleCashMultiStaffServices({
          check: 'SPECIALITY_ID',
          sp: null,
          subSp: null,
          index,
        })
      );
    } else {
      var subSp = newValue?.sub_specialities?.length > 0 ? newValue?.sub_specialities[0] : null;
      dispatch(
        handleCashMultiStaffServices({
          check: 'SPECIALITY_ID',
          sp: newValue,
          subSp,
          index,
        })
      );
    }

    dispatch(
      handleCashMultiStaffServices({
        check: 'EMPTY_INDEXED_ARR',
        type: soPatient?.patient_id?.id_type,
        index,
      })
    );
    dispatch(
      handleCashMultiStaffServices({
        check: 'CASH_MULTI_CALC',
        c_id: soPatient?.patient_id?.country_id,
        type: soPatient?.patient_id?.id_type,
      })
    );
  };

  return (
    <Box>
      <MuiAutoComplete
        name="specialty_id"
        label="Speciality"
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
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const [staffTypeSearch, setStaffTypeSearch] = useState('');

  const handleStaffTypeChange = (newValue) => {
    dispatch(
      handleCashMultiStaffServices({
        check: 'STAFF_TYPE',
        staff_type: newValue,
        index,
      })
    );
  };
  return (
    <Box>
      <MuiAutoComplete
        name="staff_type"
        label="Type"
        isRequired={true}
        disableClearable={true}
        disabled={viewOnly || !row?.staff_id?.id}
        list={provider_types}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.title || ''}
        inputValue={staffTypeSearch || ''}
        onInputChange={(newValue) => setStaffTypeSearch(newValue)}
        value={row?.staff_type}
        changehandler={(newValue) => handleStaffTypeChange(newValue)}
      />
    </Box>
  );
};

const CashSOMultiPractitioners = ({ handleSOView }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { cashMultiStaffList } = useSelector((state) => state?.CashServiceOrderSlice);
  const { soPatient } = useSelector((state) => state?.ServiceOrderSlice);

  const [show, setShow] = useState(false);
  const [mainArrIndex, setMainArrIndex] = useState();
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [actionId, setActionId] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(handleServiceOrderStatus(true));
      dispatch(
        handleCashMultiStaffServices({
          check: 'DELETE_ITEM',
          index: actionId,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
      setActionId(null);

      dispatch(
        handleCashMultiStaffServices({
          check: 'CASH_MULTI_CALC',
          c_id: soPatient?.patient_id?.country_id,
          type: soPatient?.patient_id?.id_type,
        })
      );
    }
  }, [isConfirm]);

  const handleAddStaff = () => {
    const uniqueValues = new Set(cashMultiStaffList.map((v) => v?.staff_id?.id));
    if (uniqueValues.size < cashMultiStaffList.length) return toast.warn('Duplicate or empty row found.');
    else if (cashMultiStaffList.srAndPkgList && cashMultiStaffList.srAndPkgList.length === 0) {
      return toast.warn('Please select Service or Package.');
    } else {
      dispatch(
        handleCashMultiStaffServices({
          check: 'ADD_ITEM',
        })
      );
    }
  };

  const handleAddserviceBtn = (row, i) => {
    setShow(true);
    setMainArrIndex(i);
    setSelectedStaff(row);
  };

  const handleDeleteStaff = (index) => {
    setOpenDelete(true);
    setActionId(index);
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          {cashMultiStaffList &&
            cashMultiStaffList?.length > 0 &&
            cashMultiStaffList?.map((row, index, arr) => (
              <Box border="1px solid #dcdcdc" borderRadius={1} my={2} pt={2}>
                <Grid container spacing={2} p={1}>
                  <Grid item md={3} xs={5}>
                    <CashStaff row={row} index={index} />
                  </Grid>
                  <Grid item md={3} xs={5}>
                    <CashStaffType row={row} index={index} />
                  </Grid>
                  <Grid item md={3} xs={5}>
                    <CashSpeciality row={row} index={index} />
                  </Grid>
                  {!viewOnly && (
                    <Grid item xs={2} display="flex" alignItems="center">
                      <IconButton disabled={arr.length === 1} onClick={() => handleDeleteStaff(index)}>
                        <DeleteIcon />
                      </IconButton>
                    </Grid>
                  )}
                  <Grid item xs={12}>
                    <CashSOMultipleTable
                      tableData={row.srAndPkgList || row?.bill_services}
                      mainIndex={index}
                      handleSOView={handleSOView}
                    />
                  </Grid>
                  {!viewOnly && (
                    <Grid item xs={12}>
                      <MuiSubmitBtn
                        text="Item"
                        variant="text"
                        disabled={!row?.staff_id?.id && !row?.specialty_id?.id}
                        type="button"
                        width="7rem"
                        height="2.3rem"
                        startIcon={<AddIcon />}
                        onClick={() => handleAddserviceBtn(row, index)}
                      />
                    </Grid>
                  )}
                </Grid>
              </Box>
            ))}
        </Grid>
        {soPatient?.so_type === 'Multiple' && !viewOnly && (
          <Grid item xs={12}>
            <MuiSubmitBtn
              text="Add Practitioner"
              variant="text"
              type="button"
              width="10rem"
              height="2.3rem"
              startIcon={<AddIcon />}
              onClick={() => handleAddStaff()}
            />
          </Grid>
        )}
      </Grid>
      {show && (
        <ServiceOrderSideModal
          open={show}
          close={() => setShow(false)}
          doctorList={[selectedStaff]}
          mainArrIndex={mainArrIndex}
        />
      )}
      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>
    </>
  );
};

export default CashSOMultiPractitioners;
