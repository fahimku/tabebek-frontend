import { Box, Grid, IconButton, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetSOStaff, SOStaffSp } from '../../config/ServiceOrderApi';
import { provider_types } from 'src/services/shared/SharedObjects';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { handleInsSOItemsWithDocs } from '../config/ServiceOrderInsuranceSlice';
import InsuranceSOSideModal from '../insurance-service-order-side-modal';
import InsSOMultipleTable from './InsSOMultipleTable';
import { handleCreditMultiPractitioners } from '../../credit-service-order/config/CreditServiceOrderSlice';

const InsStaff = ({ row, index }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soStaffList } = useSelector((state) => state?.ServiceOrderSlice);
  const { insDocsWithItems } = useSelector((state) => state?.ServiceOrderInsuranceSlice);
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);

  const [staffSearch, setStaffSearch] = useState('');

  const handleOpenStaff = () => {
    if (soStaffList?.length === 0) {
      dispatch(GetSOStaff());
    }
  };

  const handleStaffChange = (newValue) => {
    const isDupValue = insDocsWithItems?.find((i) => i?.staff_id?.id === newValue?.id);
    if (isDupValue?.staff_id?.id) {
      toast.warn('Practitioner already selected.');
      setStaffSearch('');
      dispatch(
        handleInsSOItemsWithDocs({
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
        handleInsSOItemsWithDocs({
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
            handleInsSOItemsWithDocs({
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
      handleInsSOItemsWithDocs({
        check: 'EMPTY_INDEXED_ARR',
        index,
      })
    );
  };

  const isDisabled = !soPatient?.patient_id?.assign || soPatient?.patient_id?.expired;

  return (
    <Box>
      <MuiAutoComplete
        name="staff_id"
        label="Practitioner"
        isRequired={true}
        disableClearable={true}
        list={soStaffList || []}
        disabled={viewOnly || isDisabled}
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

const InsSpeciality = ({ row, index }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { soPatient } = useSelector((state) => state?.ServiceOrderSlice);

  const [specialitySearch, setSpecialitySearch] = useState('');

  const handleSpChange = (newValue) => {
    if (!newValue) {
      dispatch(
        handleCreditMultiPractitioners({
          check: 'SPECIALITY_ID',
          sp: null,
          subSp: null,
          index,
        })
      );
    } else {
      var subSp = newValue?.sub_specialities?.length > 0 ? newValue?.sub_specialities[0] : null;
      dispatch(
        handleCreditMultiPractitioners({
          check: 'SPECIALITY_ID',
          sp: newValue,
          subSp,
          index,
        })
      );
    }

    dispatch(
      handleInsSOItemsWithDocs({
        check: 'EMPTY_INDEXED_ARR',
        index,
      })
    );
  };

  return (
    <Box>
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

const InsStaffType = ({ row, index }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const [staffTypeSearch, setStaffTypeSearch] = useState('');

  const handleStaffTypeChange = (newValue) => {
    dispatch(
      handleInsSOItemsWithDocs({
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
        label=""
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

const InsuranceAssignedItemsWithDocs = ({ handleInsSOView }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { insDocsWithItems } = useSelector((state) => state?.ServiceOrderInsuranceSlice);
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
        handleInsSOItemsWithDocs({
          check: 'DELETE_ITEM',
          index: actionId,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
      setActionId(null);

      dispatch(
        handleInsSOItemsWithDocs({
          check: 'INS_MULTI_CALC',
          c_id: soPatient?.patient_id?.country_id,
          coInsMax: selectedPatientInsurance?.coinsurance_maximum,
          coInsPatientShare: selectedPatientInsurance?.coinsurance_patient_share,
          type: soPatient?.patient_id?.id_type,
        })
      );
    }
  }, [isConfirm]);

  const handleAddStaff = () => {
    const uniqueValues = new Set(insDocsWithItems.map((v) => v?.staff_id?.id));
    if (uniqueValues.size < insDocsWithItems.length) return toast.warn('Duplicate or empty row found.');
    else if (insDocsWithItems.srAndPkgList && insDocsWithItems.srAndPkgList.length === 0) {
      return toast.warn('Please select Service or Package.');
    } else {
      dispatch(
        handleInsSOItemsWithDocs({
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
          {insDocsWithItems &&
            insDocsWithItems?.length > 0 &&
            insDocsWithItems?.map((row, index, arr) => (
              <Box border="1px solid #dcdcdc" borderRadius={1} my={2} pt={2}>
                <Grid container spacing={2} p={1}>
                  <Grid item md={3} xs={5}>
                    <InsStaff row={row} index={index} />
                  </Grid>
                  <Grid item md={3} xs={5}>
                    <InsSpeciality row={row} index={index} />
                  </Grid>
                  <Grid item md={3} xs={5}>
                    <InsStaffType row={row} index={index} />
                  </Grid>
                  {!viewOnly && (
                    <Grid item xs={2} display="flex" alignItems="center">
                      <IconButton disabled={arr.length === 1} onClick={() => handleDeleteStaff(index)}>
                        <DeleteIcon />
                      </IconButton>
                    </Grid>
                  )}
                  <Grid item xs={12}>
                    <InsSOMultipleTable
                      tableData={row?.srAndPkgList || []}
                      mainIndex={index}
                      handleInsSOView={handleInsSOView}
                    />
                  </Grid>
                  {!viewOnly && (
                    <Grid item xs={12}>
                      <MuiSubmitBtn
                        text="Item"
                        variant="text"
                        type="button"
                        width="7rem"
                        height="2.3rem"
                        disabled={!row?.staff_id?.id || !row?.specialty_id?.id}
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
        <InsuranceSOSideModal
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

export default InsuranceAssignedItemsWithDocs;
