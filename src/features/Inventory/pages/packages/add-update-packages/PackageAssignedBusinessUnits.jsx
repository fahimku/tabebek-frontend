import { Box, Grid, IconButton } from '@mui/material';
import React, { useCallback, useEffect, useState } from 'react';
import { StyledDataTable, boxWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import { SubClassificationBranchWise } from '../../services/config/ServicesApi';
import { AssignPackageToBranch, GetAssignPackageToBranch } from '../config/PackagesApi';
import { useParams } from 'react-router-dom';
import { toast } from 'react-toastify';

const BranchSelect = ({ row, index, branchList, handleData, data }) => {
  const [search, setSearch] = useState('');
  const [newList, setNewList] = useState([]);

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
        changehandler={(newValue) =>
          handleData({
            check: 'bu',
            newValue,
            index,
          })
        }
        onOpen={() => handleOpen()}
      />
    </Box>
  );
};

const PackageAssignedBusinessUnits = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { singlePackage } = useSelector((state) => state.PackagesSlice);
  // console.log({ singlePackage });

  const [data, setData] = useState([]);
  const [branchList, setbranchList] = useState([]);

  useEffect(() => {
    if (singlePackage?.sub_classification_id) {
      dispatch(SubClassificationBranchWise(singlePackage?.sub_classification_id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setbranchList(data?.data);
          }
        });
    }

    if (id || singlePackage?.id) {
      dispatch(GetAssignPackageToBranch(id || singlePackage?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setData(data?.data);
          }
        });
    }
  }, []);

  const handleData = useCallback(
    (payload) => {
      const arr = [...data];
      switch (payload?.check) {
        case 'bu':
          arr[payload?.index].business_unit_information = payload?.newValue;
          break;
        default:
        // code block
      }
      setData(arr);
    },
    [data]
  );

  const handleDeleteRow = (index) => {
    var newArr = data.filter((_, i) => i !== index);
    setData(newArr);
  };

  const tableColums = [
    {
      name: t('branch'),
      sortable: false,
      minWidth: '30%',
      cell: (row, index) => (
        <BranchSelect row={row} index={index} branchList={branchList} handleData={handleData} data={data} />
      ),
      selector: (row) => row?.business_unit_information?.name || '-',
    },
    {
      name: t('action'),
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
      setData([
        ...data,
        {
          business_unit_information: null,
        },
      ]);
    } else {
      if (data?.length === 0) {
        setData([
          ...data,
          {
            business_unit_information: null,
          },
        ]);
      } else {
        toast.warn('Please fill previous data first.');
      }
    }
  };

  const handleSave = () => {
    var lastObj = data[data?.length - 1];
    if (lastObj?.business_unit_information?.id) {
      var arr = [];
      data?.map((i) => {
        arr.push({
          business_unit_id: i?.business_unit_information?.id,
        });
      });
      const body = {
        package_id: id || singlePackage?.id,
        branch: arr,
      };
      dispatch(AssignPackageToBranch(body));
    } else {
      toast.warn('Please fill data first.');
    }
  };

  return (
    <>
      <Box sx={boxWrapper}>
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
              />
            </Box>
          </Grid>
          <Grid item xs={12}>
            {data?.length < branchList?.length && (
              <MuiSubmitBtn
                variant="text"
                textSize="1rem"
                marginLeft="0px"
                width="8rem"
                type="button"
                startIcon={<AddIcon />}
                text={t('add_more')}
                onClick={() => handleAddMore()}
              />
            )}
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
              text={t('save')}
              onClick={() => handleSave()}
            />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default PackageAssignedBusinessUnits;

const inputStyle = {
  width: '100%',
  '.MuiOutlinedInput-root': {
    paddingRight: '0px',
  },

  fieldset: {
    border: 'none',
  },
};
