import { Autocomplete, Box, Grid, IconButton, MenuItem, TextField } from '@mui/material';
import React, { useCallback, useEffect, useState } from 'react';
import { StyledDataTable, boxWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import { SubClassificationBranchWise } from 'src/features/Inventory/pages/services/config/ServicesApi';
import {
  AssignPackageToBranch,
  GetAssignPackageToBranch,
} from 'src/features/Inventory/pages/packages/config/PackagesApi';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import { AssignTemplateNotePermisson, GetTreatmentNoteBUApi } from '../config/TreatmentNotesTemplatesApi';
import DataTable from 'react-data-table-component';
import { BranchSpeciality, BranchSpecialityUser } from 'src/features/clinical/config/ClinicalApi';
import MultiSelectDropDown from 'src/components/ui/MuiMultiSelect';
import MuiSelect from 'src/components/form/MuiSelect';
import { handleBsPermissions, handleBsPermissionsSubTbl } from '../config/TreatmentNotesTemplatesSlice';
import { Dialpad } from '@mui/icons-material';
import { displayName } from 'react-quill';

const BranchSelect = ({ row, index, branchList, handleData, data }) => {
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
        changehandler={(value) => dispatch(handleBsPermissions({ index, check: 'business_unit_information', value }))}
        onOpen={() => handleOpen()}
      />
    </Box>
  );
};

const AssignBusinessUnit = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { businessUnitPermissions: data } = useSelector((state) => state.TreatmentNotesTemplatesSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [, setData] = useState([]);
  const [branchList, setBranchList] = useState([]);

  useEffect(() => {
    dispatch(GetTreatmentNoteBUApi(userData?.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setBranchList(data?.data);
        }
      });
  }, []);

  // const handleData = useCallback(
  //   (payload) => {
  //     const arr = [...data];
  //     switch (payload?.check) {
  //       case 'bu':
  //         arr[payload?.index].business_unit_information = payload?.newValue;
  //         break;
  //       default:
  //       // code block
  //     }
  //     setData(arr);
  //   },
  //   [data]
  // );

  const handleDeleteRow = (index) => {
    dispatch(handleBsPermissions({ check: 'remove', index }));
  };

  const tableColums = [
    {
      name: 'Branch',
      sortable: false,
      minWidth: '30%',
      cell: (row, index) => <BranchSelect row={row} index={index} branchList={branchList} data={data} />,
      selector: (row) => row?.business_unit_information?.name || '-',
    },

    {
      name: 'Status',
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
      name: 'Action',
      cell: (_, index) => (
        <IconButton onClick={() => handleDeleteRow(index)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const handleAddMore = () => {
    var lastObj = data[data?.length - 1];
    if (lastObj?.business_unit_information?.id) {
      dispatch(handleBsPermissions({ check: 'add' }));
      // setData([
      //   ...data,
      //   {
      //     business_unit_information: null,
      //     status: 'Active',
      //     speciality: [
      //       {
      //         speciality_id: null,
      //         doctor_id: [],
      //         docList: [],
      //         spList: [],
      //       },
      //     ],
      //   },
      // ]);
    } else {
      toast.warn('Please fill previous data first.');
    }

    // else {
    //   if (data?.length === 0) {
    //     setData([
    //       ...data,
    //       {
    //         business_unit_information: null,
    //         status: 'Active',

    //         speciality: [
    //           {
    //             speciality_id: null,
    //             doctor_id: [],
    //             docList: [],
    //             spList: [],
    //           },
    //         ],
    //       },
    //     ]);
    //   } else {
    //     toast.warn('Please fill previous data first.');
    //   }
    // }
  };

  const handleSave = () => {
    // Get the last object in the data array
    const lastObj = data[data?.length - 1];

    // Check if the last object has a valid business unit ID
    if (lastObj?.business_unit_information?.id) {
      // Create an array to store the processed business units
      const arr = data.map((i) => {
        console.log('Processing Speciality Array:', i.speciality);

        // Return the formatted object for each business unit
        return {
          business_unit_id: i?.business_unit_information?.id,
          status: i?.status === 'Active', // Convert status to a boolean

          // Process the speciality array
          speciality:
            i.speciality && i.speciality.length > 0
              ? i.speciality.map((val) => {
                  console.log('Processing Speciality:', val);

                  // Filter the doctor IDs and include only those after the first one
                  const docIds =
                    val.doctor_id && val.doctor_id.length > 0
                      ? val.doctor_id
                          .filter((_, idx) => idx > 1) // Keep doctors only if their index is greater than 1
                          .map((doc) => doc.id) // Map to include only doctor IDs
                      : [];

                  return {
                    speciality_id: val.speciality_id?.id, // Use the speciality_id property if it exists
                    doctor_id: docIds.toString(), // Convert the array of IDs to a comma-separated string
                  };
                })
              : [],
        };
      });

      // Prepare the final body object to be sent to the API
      const body = {
        template_note_id: id,
        business_units: arr,
      };

      // Dispatch the API call with the prepared body
      dispatch(AssignTemplateNotePermisson(body));
    } else {
      // Show a warning if the data is incomplete
      toast.warn('Please fill data first.');
    }
  };

  const InnerTable = ({ selectedItem }) => {
    const bId = selectedItem?.business_unit_information?.id;

    // data.map((val, i) => {
    //   if (bId === val?.business_unit_information?.id) {
    //     mainIdx = i;
    //   }
    // });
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
            getOptionLabel={(option) => option?.speciality_name || ''}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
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
            options={row.docList || []}
            // options={
            //   [
            //     {
            //       id: 279945,
            //       name: 'DR Zaid',
            //     },
            //     {
            //       id: 21491,
            //       name: 'Dr. Test',
            //     },
            //   ] || []
            // }
            selected={row.doctor_id || ''}
            setSelected={(value) => {
              dispatch(handleBsPermissionsSubTbl({ check: 'doctor_id', mainItem: selectedItem, index, value }));
            }}
          />
        ),
      },

      {
        name: 'Action',
        width: '20%',

        cell: (_, index) => (
          <IconButton
            disabled={selectedItem?.speciality.length === 1}
            onClick={() => {
              dispatch(handleBsPermissionsSubTbl({ check: 'remove', mainItem: selectedItem, index }));
            }}
          >
            <DeleteIcon />
          </IconButton>
        ),
        allowOverflow: true,
        button: true,
      },
    ];

    // const handleDoctor = (newValue) => {
    //   const body = {
    //     speciality_id: newValue?.id || '',
    //     business_unit_id: bId || '',
    //   };
    //   dispatch(BranchSpecialityUser(body))
    //     .unwrap()
    //     .then(({ data }) => {
    //       if (data?.success) {
    //         console.log('data?.data', data?.data);
    //         // setDocList(data?.data && data?.data.length > 0 && data?.data.filter((doc) => doc.id !== userData.id));
    //         setDocList(data?.data);
    //         console.log('; docList ;', docList);
    //       }
    //     });
    // };

    const handleDoctor = (newValue, index) => {
      const body = {
        speciality_id: newValue?.id || '',
        business_unit_id: bId || '',
      };

      dispatch(BranchSpecialityUser(body))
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
            border: (t) => `1px solid ${t.palette.gray.light}`,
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

  const ExpandedComponent = useCallback(({ data }) => <InnerTable selectedItem={data} />, [data]);

  return (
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
        {/* <MuiSubmitBtn
              variant="contained"
              textSize="1rem"
              marginLeft="0px"
              width="8rem"
              type="button"
              startIcon={<AddIcon />}
              text={t('Refresh')}
              onClick={() => handleAddMore()}
            /> */}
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
