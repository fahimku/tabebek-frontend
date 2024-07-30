import { Box, Grid, IconButton } from '@mui/material';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useLocation, useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { GetSOStaff, SOStaffSp } from '../../../config/ServiceOrderApi';
import {
  handleCreditMultiPractitioners,
  handleSOCreditMultiDocSelectedItems,
} from '../../config/CreditServiceOrderSlice';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { inputStyle } from 'src/features/Inventory/pages/services/add-update-services/AssignedBusinessUnits';
import DeleteIcon from '@mui/icons-material/Delete';
import { provider_types } from 'src/services/shared/SharedObjects';
import { toast } from 'react-toastify';
import CreditSOMultipleTable from './CreditSOMultipleTable';
import CreditSOMultiDocSideModal from './credit-services-model';

const CreditStaff = ({ row, index }) => {
  let { multiPractitionerList } = useSelector((state) => state?.CreditServiceOrderSlice);

  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { soStaffList } = useSelector((state) => state?.ServiceOrderSlice);

  const [staffSearch, setStaffSearch] = useState(row?.staff_id?.name || '');

  const handleOpenStaff = () => {
    if (soStaffList?.length === 0) {
      dispatch(GetSOStaff());
    }
  };

  const handleStaffChange = (newValue) => {
    let emptyDoc = false;

    multiPractitionerList &&
      multiPractitionerList.length > 0 &&
      multiPractitionerList.map((v, i) => {
        if (i === multiPractitionerList.length) {
          return;
        }
        if (v?.staff_id?.id === newValue?.id) {
          if (emptyDoc === false) {
            emptyDoc = true;
          }
        }
      });

    if (emptyDoc) {
      return toast.warn('Please select another Doctor.');
    }

    if (!newValue) {
      dispatch(
        handleCreditMultiPractitioners({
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
            handleCreditMultiPractitioners({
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
    setStaffSearch(newValue.name || '');
  };

  return (
    <Box>
      <MuiAutoComplete
        name="staff_id"
        label="Select Doctor"
        isRequired={true}
        disableClearable={true}
        list={soStaffList || []}
        disabled={viewOnly || id}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.name || ''}
        inputValue={staffSearch || ''}
        onInputChange={(newValue) => setStaffSearch(newValue)}
        value={row?.staff_id || ''}
        changehandler={(newValue) => handleStaffChange(newValue)}
        onOpen={() => handleOpenStaff()}
      />
    </Box>
  );
};

const CreditSpeciality = ({ row, index }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;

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
    // dispatch(
    //   handleSOSelectedItems({
    //     check: 'empty',
    //   })
    // );
  };

  return (
    <Box>
      <MuiAutoComplete
        name="specialty_id"
        label=""
        isRequired={true}
        disableClearable={true}
        disabled={viewOnly || id || !row?.staff_id?.id}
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

const CreditSOMultiPractitioners = () => {
  const { multiPractitionerSrAndPkgList, multiPractitionerList } = useSelector(
    (state) => state?.CreditServiceOrderSlice
  );
  // const { soStaffList } = useSelector((state) => state?.CreditOrderSlice);
  const dispatch = useDispatch();
  const { id } = useParams();

  const { soPatient } = useSelector((state) => state?.ServiceOrderSlice);
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);

  const { state } = useLocation();
  const viewOnly = state?.isView;
  const [staffSearch, setStaffSearch] = useState('');
  const [show, setShow] = useState(false);
  const [docId, setDocId] = useState();

  const handleAddStaff = () => {
    const uniqueValues = new Set(multiPractitionerList.map((v) => v?.staff_id?.id));
    const emptyDoc = [...uniqueValues].some((v) => !v);

    if (emptyDoc) {
      toast.warn('Please select Doctor.');
    } else if (uniqueValues.size < multiPractitionerList.length) {
      toast.warn('Duplicate or empty row found.');
    } else if (multiPractitionerSrAndPkgList && multiPractitionerSrAndPkgList.length === 0) {
      return toast.warn('Please select Service or Package.');
    } else {
      dispatch(
        handleCreditMultiPractitioners({
          check: 'ADD_ITEM',
        })
      );
    }
  };
  const handleAddserviceBtn = (staff_id) => {
    setShow(true);
    setDocId(staff_id);
    // if (!soPatient?.patient_id?.id) return toast.warn('Please select patient first.');
    // // else if (!fetchObj?.staff_id?.id) return toast.warn('Please select doctor first.');
    // else setShow(true);
  };

  const handleDeleteStaff = (row, index) => {
    dispatch(
      handleCreditMultiPractitioners({
        check: 'DELETE_ITEM',
        index,
      })
    );
  };

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      width: '4rem',
      cell: (_, index) => `${index + 1}.`,
    },
    {
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row, index) => <CreditStaff row={row} index={index} multiPractitionerList={multiPractitionerList} />,
    },
    {
      name: 'Speciality',
      sortable: false,
      omit: false,
      cell: (row, index) => <CreditSpeciality row={row} index={index} />,
    },
    // {
    //   name: 'Type',
    //   sortable: false,
    //   omit: false,
    //   cell: (row, index) => <CashStaffType row={row} index={index} />,
    // },
    {
      name: 'Action',
      omit: !soPatient?.is_group,
      cell: (row, index) =>
        multiPractitionerList?.length > 1 && (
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
          {multiPractitionerList &&
            multiPractitionerList.length > 0 &&
            multiPractitionerList.map((row, index) => (
              <Box
                sx={{
                  border: '1px solid #dcdcdc',
                }}
                my={1}
                borderRadius={1}
                pt={1}
              >
                <Grid container spacing={2} p={1}>
                  <Grid item md={3} xs={5}>
                    <CreditStaff row={row} index={index} />
                  </Grid>
                  <Grid item md={3} xs={5}>
                    <CreditSpeciality row={row} index={index} />
                  </Grid>
                  <Grid item xs={2}>
                    <IconButton
                      disabled={multiPractitionerList.length === 1}
                      onClick={() => {
                        // dispatch(
                        //   handleCreditMultiPractitioners({
                        //     check: 'DELETE_ITEM',
                        //     index,
                        //   })
                        // );
                        dispatch(
                          handleSOCreditMultiDocSelectedItems({
                            docId: row?.staff_id?.id,
                            check: 'removeDoc',
                            index,
                          })
                        );
                        row?.staff_id?.id &&
                          dispatch(
                            handleSOCreditMultiDocSelectedItems({
                              docId: row?.staff_id?.id,
                              check: 'calc',
                              c_id: soPatient?.patient_id?.country_id,
                              coInsMax: selectedPatientCredit?.maximum_payable,
                              coInsPatientShare: selectedPatientCredit?.patient_share,
                            })
                          );
                      }}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Grid>
                  <Grid item xs={12}>
                    <CreditSOMultipleTable viewOnly={viewOnly} docId={row?.staff_id?.id} />
                  </Grid>
                  <Grid item xs={12}>
                    <MuiSubmitBtn
                      text="Item"
                      variant="text"
                      type="button"
                      width="7rem"
                      height="2.3rem"
                      startIcon={<AddIcon />}
                      onClick={() => {
                        if (!row?.staff_id || !row?.staff_id?.id) {
                          return toast.warn('Please Select Doctor.');
                        }
                        handleAddserviceBtn(row?.staff_id?.id);
                      }}
                    />
                  </Grid>
                </Grid>
              </Box>
            ))}
          {/* <StyledDataTable columns={tableColums} data={multiPractitionerList} /> */}
        </Grid>
        {soPatient?.is_multiple && (
          <Grid item xs={12}>
            <MuiSubmitBtn
              text="Add Practitioner"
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
      {show && (
        <CreditSOMultiDocSideModal
          open={show}
          docId={docId}
          setDocId={setDocId}
          close={() => {
            setShow(false);
            setDocId('');
          }}
        />
      )}
    </>
  );
};

export default CreditSOMultiPractitioners;
