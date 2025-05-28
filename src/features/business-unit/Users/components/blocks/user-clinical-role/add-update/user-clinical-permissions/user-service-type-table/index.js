import React, { useEffect, useState } from 'react';
import { Box, Button, Grid, IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import { useDispatch, useSelector } from 'react-redux';
import { handleSTServicesTable } from '../../../../../../config/UsersSlice';
import UserSTServicePkgs from './UserSTServicePkgs';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import UserItemsSideModal from '../user-items-side-modal';

const UserServiceTypeTab = () => {
  const dispatch = useDispatch();
  const { serviceTypeServicesList } = useSelector((state) => state.UsersSlice);
  const { apptServiceTypeList } = useSelector((state) => state.AddUpdateApptSlice);

  const [show, setShow] = useState(false);
  const [mainArrIndex, setMainArrIndex] = useState();
  const [selectedItem, setSelectedItem] = useState(null);

  const handleAddRow = () => {
    dispatch(
      handleSTServicesTable({
        check: 'ADD_ITEM',
      })
    );
  };

  const handleDeleteRow = (index) => {
    dispatch(
      handleSTServicesTable({
        check: 'DELETE_ITEM',
        index,
      })
    );
  };

  const handleAddBtn = (row, index) => {
    setShow(true);
    setMainArrIndex(index);
    setSelectedItem(row);
  };

  const UserSTDropdown = ({ row, index }) => {
    const [search, setSearch] = useState(row?.service_type?.name || '');

    useEffect(() => {
      setSearch(row?.service_type?.name || '');
    }, [row?.service_type?.name]);

    const handleSelectedSType = (newValue, index) => {
      dispatch(
        handleSTServicesTable({
          check: 'service_type',
          value: newValue,
          index,
        })
      );
    };

    const disableOption = (option) => {
      return serviceTypeServicesList?.some((item, i) => {
        if (i === index) return false;
        return Number(item?.service_type?.id) === Number(option?.id);
      });
    };

    return (
      <MuiAutoComplete
        name="service_type"
        label="Service Type"
        disableClearable={true}
        list={apptServiceTypeList || []}
        isOptionEqualToValue={(option, value) => option?.id === value?.id}
        getOptionLabel={(option) => option?.name || ''}
        getOptionDisabled={(option) => disableOption(option)}
        inputValue={search}
        onInputChange={(newValue) => setSearch(newValue)}
        value={row?.service_type || null}
        changehandler={(newValue) => handleSelectedSType(newValue, index)}
      />
    );
  };

  return (
    <>
      <Grid container my={2} spacing={2}>
        <Grid item xs={12}>
          {serviceTypeServicesList &&
            serviceTypeServicesList?.length > 0 &&
            serviceTypeServicesList?.map((row, index, arr) => (
              <Box border="1px solid #dcdcdc" borderRadius={1} my={2} pt={2}>
                <Grid container spacing={2} p={1}>
                  <Grid item md={3} xs={5}>
                    <UserSTDropdown row={row} index={index} />
                  </Grid>
                  {/* {!viewOnly && ( */}
                  <Grid item xs={2} display="flex" alignItems="center">
                    <IconButton
                      // disabled={arr?.length === 1}
                      onClick={() => handleDeleteRow(index)}
                    >
                      <DeleteIcon />
                    </IconButton>
                  </Grid>
                  {/* )} */}
                  <Grid item xs={12}>
                    <UserSTServicePkgs tableData={row.srAndPkgList} mainIndex={index} />
                  </Grid>
                  {/* {!viewOnly && ( */}
                  <Grid item xs={12}>
                    <MuiSubmitBtn
                      text="Item"
                      variant="text"
                      disabled={!row?.service_type?.id}
                      type="button"
                      width="7rem"
                      height="2.3rem"
                      startIcon={<AddIcon />}
                      onClick={() => handleAddBtn(row, index)}
                    />
                  </Grid>
                  {/* )} */}
                </Grid>
              </Box>
            ))}
        </Grid>
        <Grid item xs={12}>
          <MuiSubmitBtn
            text="Row"
            variant="text"
            type="button"
            height="2.3rem"
            startIcon={<AddIcon />}
            onClick={() => handleAddRow()}
          />
        </Grid>
      </Grid>
      <UserItemsSideModal open={show} close={() => setShow(false)} mainArrIndex={mainArrIndex} />
    </>
  );
};

export default UserServiceTypeTab;
