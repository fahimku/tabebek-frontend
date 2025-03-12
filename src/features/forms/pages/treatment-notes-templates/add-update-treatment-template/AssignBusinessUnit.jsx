import { Autocomplete, Box, Grid, IconButton, MenuItem, TextField, Button, Typography } from '@mui/material';
import React, { useCallback, useEffect, useState } from 'react';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import {
  AssignTemplateNotePermisson,
  DeleteTreatmentNoteBU,
  GetTreatmentNoteBUApi,
  TemplateNotePermisson,
} from '../config/TreatmentNotesTemplatesApi';
import DataTable from 'react-data-table-component';
import { BranchSpeciality, BranchSpecialityUser, BranchSpecialityAllUser } from 'src/features/clinical/config/ClinicalApi';
import MultiSelectDropDown from 'src/components/ui/MuiMultiSelect';
import MuiSelect from 'src/components/form/MuiSelect';
import { handleBsPermissions, handleBsPermissionsSubTbl } from '../config/TreatmentNotesTemplatesSlice';
import MuiModal from 'src/components/ui/MuiModal';

const BranchSelect = ({ row, index, branchList, data }) => {
  const [search, setSearch] = useState('');
  const [newList, setNewList] = useState([]);
  const dispatch = useDispatch();

  const handleOpen = () => {
    var list = [];
    branchList?.map((item) => {
      const findone = data?.find((i) => i?.business_unit_information?.id === item?.id);
      if (findone?.business_unit_information?.id) {
        if (findone?.business_unit_information?.id !== row?.business_unit_information?.id) {
          list.push({
            ...item,
            status: true,
          });
        } else {
          list.push({
            ...item,
            status: false,
          });
        }
      } else {
        list.push({
          ...item,
          status: false,
        });
      }
    });
    setNewList(list);
  };

  return (
    <Box sx={inputStyle}>
      <MuiAutoComplete
        label=""
        disableClearable={true}
        list={newList || []}
        getOptionDisabled={(option) => option?.status || false}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.name || ''}
        inputValue={search}
        onInputChange={(newValue) => setSearch(newValue)}
        value={row?.business_unit_information}
        changehandler={(value) => {
          dispatch(handleBsPermissions({ index, check: 'business_unit_information', value }));
        }}
        onOpen={() => handleOpen()}
      />
    </Box>
  );
};

const AssignBusinessUnit = ({ setValue }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { businessUnitPermissions: data } = useSelector((state) => state.TreatmentNotesTemplatesSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { treatmentNoteObj } = useSelector((s) => s.TreatmentNotesTemplatesSlice);

  const [branchList, setBranchList] = useState([]);

  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [spApi, setSpApi] = useState(false);
  const [deleteRow, setDeleteRow] = useState('');

  const [openDeleteSub, setOpenDeleteSub] = useState(false);
  const [isConfirmSub, setIsConfirmSub] = useState(false);
  const [deleteRowSub, setDeleteRowSub] = useState('');

  useEffect(() => {
    if (isConfirm) {
      const body = {
        business_unit_id: deleteRow?.business_unit_information?.id || '',
        speciality_id: '',
        template_note_id: id || '',
      };
      dispatch(DeleteTreatmentNoteBU(body))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            dispatch(handleBsPermissions({ check: 'remove', index: deleteRow.index }));
            setIsConfirm(false);
            setOpenDelete(false);
            setDeleteRow('');
          }
        });
    }
  }, [isConfirm]);
  useEffect(() => {
    if (isConfirmSub) {
      const body = {
        business_unit_id: deleteRowSub.selectedItem.business_unit_information.id || '',
        speciality_id: deleteRowSub?.speciality_id?.id || '',
        template_note_id: id || '',
      };
      dispatch(DeleteTreatmentNoteBU(body))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            dispatch(
              handleBsPermissionsSubTbl({
                check: 'remove',
                mainItem: deleteRowSub.selectedItem,
                index: deleteRowSub.index,
              })
            );
            setIsConfirmSub(false);
            setOpenDeleteSub(false);
            setDeleteRowSub('');
          }
        });
    }
  }, [isConfirmSub]);

  useEffect(() => {
    dispatch(TemplateNotePermisson(id))
      .unwrap()
      .then(({ data }) => {
        data.data.length > 0 && setSpApi(true);
      });

    dispatch(GetTreatmentNoteBUApi(userData?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setBranchList(data?.data);
        }
      });
  }, []);

  useEffect(() => {
    getTempSpDocs();
    setSpApi(false);
  }, [spApi]);

  const getTempSpDocs = () => {
    if (spApi) {
      let mainIndex = 0;

      for (const bUnit of data) {
        if (!bUnit?.speciality || bUnit.speciality.length === 0) continue; // Skip if no specialities

        bUnit.speciality.forEach((sp, index) => {
          const specialityId = sp?.speciality_id?.id || '';
          const businessUnitId = bUnit.business_unit_information?.id || '';

          if (!specialityId || !businessUnitId) return; // Skip if IDs are missing

          dispatch(BranchSpecialityAllUser({ speciality_id: specialityId, business_unit_id: businessUnitId }))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                dispatch(
                  handleBsPermissionsSubTbl({
                    check: 'setDocList',
                    mainItem: bUnit,
                    index,
                    value: data?.data,
                  })
                );
              }
            }) 
            .catch((error) => {
              console.error(`Error handling BranchSpecialityUser for index ${index}:`, error);
            });
        });

        mainIndex++;
      }
    }
  };

  const handleDeleteRow = (row, index) => {
    if (row.id) {
      setDeleteRow({ ...row, index });
      setOpenDelete(true);
    } else {
      dispatch(handleBsPermissions({ check: 'remove', index }));
    }
  };

  const tableColums = [
    {
      name: t('Branch'),
      sortable: false,
      minWidth: '30%',
      cell: (row, index) => <BranchSelect row={row} index={index} branchList={branchList} data={data} />,
      selector: (row) => row?.business_unit_information?.name || '-',
    },

    {
      name: t('status'),
      sortable: false,
      minWidth: '30%',
      cell: (row, index) => (
        <MuiSelect
          value={row.status}
          changeHandler={(value) => {
            dispatch(handleBsPermissions({ index, check: 'status', value }));
          }}
        >
          {['Active', 'InActive'].map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </MuiSelect>
      ),
      selector: (row) => row?.business_unit_information?.status || '-',
    },

    {
      name: t('action'),
      cell: (row, index) => (
        <IconButton disabled={data.length === 1} onClick={() => handleDeleteRow(row, index)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const handleAddMore = () => {
    var lastObj = data[data?.length - 1];

    if (!data || lastObj?.business_unit_information?.id) {
      dispatch(handleBsPermissions({ check: 'add' }));
    } else {
      toast.warn('Please fill previous data first.');
    }
  };

  const handleSave = () => {
    // Get the last object in the data array
    const lastObj = data[data?.length - 1];

    // Check if the last object has a valid business unit ID
    if (lastObj?.business_unit_information?.id && lastObj?.speciality?.length > 0) {
      // Create an array to store the processed business units
      let err = false;
      const arr = data
        .map((i) => {
          // Check if required fields are missing
          if (!i?.business_unit_information?.id || !i?.status) {
            err = true;
            return null;
          }

          // Process the speciality array
          const specialityArr =
            i.speciality && i.speciality.length > 0
              ? i.speciality
                  .map((val) => {
                    if (!val.speciality_id?.id || !val.doctor_id || val.doctor_id.length === 0) {
                      err = true;
                      return null;
                    }

                    // Filter and map doctor IDs
                    const docIds = val.doctor_id.map((doc) => doc.id);
                    return {
                      speciality_id: val.speciality_id?.id,
                      doctor_id: docIds.toString(),
                    };
                  })
                  .filter(Boolean) // Remove any null items in the array due to missing fields
              : [];

          return {
            business_unit_id: i?.business_unit_information?.id,
            status: i?.status === 'Active', // Convert status to a boolean
            speciality: specialityArr,
          };
        })
        .filter(Boolean); // Remove any null objects in the array due to missing fields

      // Prepare the final body object to be sent to the API
      const body = {
        template_note_id: id,
        business_units: arr,
      };

      if (err) {
        return toast.warn('Please fill all required data first.');
      }

      dispatch(AssignTemplateNotePermisson(body))
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            setValue((o) => o + 1);
          }
        });
    } else {
      toast.warn('Please fill all required data first.');
    }
  };

  const InnerTable = ({ selectedItem, setIsConfirmSub, setDeleteRowSub, setOpenDeleteSub }) => {
    const bId = selectedItem?.business_unit_information?.id;    
    const handleAddSpDoc = () => {
      var lastObj = selectedItem.speciality[selectedItem.speciality.length - 1];

      if (lastObj?.speciality_id?.id) {
        dispatch(handleBsPermissionsSubTbl({ check: 'add', mainItem: selectedItem }));
      } else {
        toast.warn('Please fill previous data first.');
      }
    };
  
    const tableColums = [
      {
        name: 'Speciality',
        sortable: false,
        omit: false,
        width: '40%',
        selector: (row) => row?.speciality || '',
        cell: (row, index) => (
          <Autocomplete
            fullWidth
            name="speciality_id"
            options={row?.spList || []}
            size="small"
            disableClearable
            getOptionLabel={(option) => option?.speciality_name || option?.name || ''}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionDisabled={(option) => {
              return selectedItem.speciality.some((value) => value?.speciality_id?.id === option.id);
            }}
            value={row.speciality_id || ''}
            onOpen={() => {
              if (row?.spList.length == 0) {
                handleSpOpen(index);
              }
            }}
            onChange={(_, value) => {
              if (value) {
                handleDoctor(value, index);
              }
              dispatch(handleBsPermissionsSubTbl({ check: 'speciality_id', mainItem: selectedItem, index, value }));
              dispatch(handleBsPermissionsSubTbl({ check: 'doctor_id', mainItem: selectedItem, index, value: [] }));
              dispatch(handleBsPermissionsSubTbl({ check: 'docList', mainItem: selectedItem, index, value: [] }));
            }}
            renderInput={(params) => <TextField label={''} focused {...params} placeholder="Choose" />}
          />
        ),
      },
      {
        name: 'Doctors',
        sortable: false,
        omit: false,
        width: '40%',
        selector: (row) => row?.speciality || '',
        cell: (row, index) => (
          <MultiSelectDropDown
            label={t('')}
            hideAfter={4}
            options={
              row.docList && row.docList?.length > 0
                ? row.docList?.map(({ name }) => name)
                : []
            }
            selected={row?.doctor_id?.map((i) => i?.name || '') || []}
            // options={row.docList || []}
            // selected={row?.doctor_id || ''}
            // selected={row.doctor_id || ''}
            optionLabel={'name'}
            setSelected={(value) => {
              const updatedDoctors = row.docList.filter((doc) => value.includes(doc.name));
              dispatch(handleBsPermissionsSubTbl({ check: 'doctor_id', mainItem: selectedItem, index, value : updatedDoctors }));
            }}
          />
        ),
      },
      {
        name: 'Action',
        width: '20%',

        cell: (row, index) => (
          <IconButton
            // disabled={selectedItem?.speciality.length === 1}
            onClick={() => {
              console.log('row', row);
              if (row.id) {
                setDeleteRowSub({ ...row, selectedItem, index });
                setOpenDeleteSub(true);
              } else {
                dispatch(handleBsPermissionsSubTbl({ check: 'remove', mainItem: selectedItem, index }));
              }
            }}
          >
            <DeleteIcon />
          </IconButton>
        ),
        allowOverflow: true,
        button: true,
      },
    ];

    const handleDoctor = (newValue, index) => {
      const body = {
        speciality_id: newValue?.id || '',
        business_unit_id: bId || '',
      };

      dispatch(BranchSpecialityAllUser(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleBsPermissionsSubTbl({ check: 'docList', mainItem: selectedItem, index, value: data?.data }));
          }
        });
    };

    const handleSpOpen = (index) => {
      dispatch(BranchSpeciality(selectedItem.business_unit_information && selectedItem.business_unit_information?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleBsPermissionsSubTbl({ check: 'spList', mainItem: selectedItem, index, value: data?.data }));
          }
        });
    };

    return (
      <>
        <Box
          sx={{
            margin: '1rem',
            border: (t) => `1px solid ${t.palette.grey[300]}`,
            borderRadius: '10px',
          }}
        >
          <DataTable
            title=""
            columns={tableColums}
            data={selectedItem?.speciality || []}
            direction="auto"
            responsive
            subHeaderAlign="right"
            fixedHeader
            highlightOnHover
            pointerOnHover
            dense
          />
        </Box>
        <Box sx={{ ml: 2, mb: 2 }}>
          <MuiSubmitBtn
            variant="text"
            textSize="1rem"
            marginLeft="0px"
            width="8rem"
            type="button"
            startIcon={<AddIcon />}
            text={t('item')}
            onClick={() => handleAddSpDoc()}
          />
        </Box>
      </>
    );
  };

  const ExpandedComponent = useCallback(
    ({ data }) => {
      return <InnerTable selectedItem={data} {...{ setIsConfirmSub, setDeleteRowSub, setOpenDeleteSub }} />;
    },
    [data, spApi]
  );

  return ( 
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <Box sx={inputStyle}>
            <StyledDataTable
              title=""
              columns={tableColums}
              data={data}
              direction="auto"
              responsive
              subHeaderAlign="right"
              subHeaderWrap
              fixedHeader
              highlightOnHover
              pointerOnHover
              expandableRows
              expandableRowDisabled={(row) => !row?.business_unit_information}
              expandableRowsComponent={ExpandedComponent}
            />
          </Box>
        </Grid>
        <Grid item xs={12}>
          <MuiSubmitBtn
            variant="text"
            textSize="1rem"
            marginLeft="0px"
            width="8rem"
            type="button"
            startIcon={<AddIcon />}
            text={t('Add More')}
            onClick={() => handleAddMore()}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn
            variant="contained"
            textSize="1rem"
            marginLeft="0px"
            type="button"
            text={t('Save')}
            onClick={() => handleSave()}
          />
        </Grid>
      </Grid>
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
      {openDeleteSub && (
        <MuiModal size="xs" open={openDeleteSub} close={() => setOpenDeleteSub(false)} isdelete={setIsConfirmSub}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default AssignBusinessUnit;

const inputStyle = {
  width: '100%',
  '.MuiOutlinedInput-root': {
    paddingRight: '0px',
  },

  fieldset: {
    border: 'none',
  },
};
