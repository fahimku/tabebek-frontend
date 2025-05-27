import React, { useEffect, useState } from 'react';
import { Box, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle, TableInputWrapper } from 'src/services/shared/sharedStyle';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiTextField from 'src/components/form/MuiTextField';
import SettingsIcon from '@mui/icons-material/Settings';
import { fNumber } from 'src/utils/formatNumber';
import { useParams } from 'react-router-dom';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { handleSTServicesTable } from 'src/features/business-unit/Users/config/UsersSlice';
import { GetClassificationServices } from 'src/features/business-unit/Users/config/UsersApi';

const UserServiceTypeTable = ({ dataTable }) => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { selectedBU, userClassificationList, userSubClassificationList, classificationServicesList } = useSelector(
    (state) => state.UsersSlice
  );
  const { apptServiceTypeList, apptSubServiceTypeList } = useSelector((state) => state.AddUpdateApptSlice);
  // console.log({ classificationServicesList });

  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const handleQty = (newValue, index) => {
    if (newValue < 1) return;
    dispatch(
      handleSTServicesTable({
        check: 'qty',
        value: newValue,
        index,
      })
    );
  };

  const UserServiceType = ({ row, index }) => {
    const [search, setSearch] = useState('');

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
      dispatch(
        handleSTServicesTable({
          check: 'sub_service_type',
          value: null,
          index,
        })
      );
      dispatch(
        handleSTServicesTable({
          check: 'service_dropdown',
          value: {
            sub_service_type: null,
          },
          index,
        })
      );
      if (classificationServicesList?.length === 0) {
        var arr1 = userClassificationList?.map((item) => item?.parent_classifiction_id) || [];
        var arr2 = userSubClassificationList?.map((item) => item?.id) || [];

        const body = {
          buId: selectedBU?.id,
          obj: {
            search: '',
            classification_id: arr1,
            sub_classification_id: arr2,
            practitioner_id: '',
          },
        };
        dispatch(GetClassificationServices(body));
      }
    };

    return (
      <TableInputWrapper isStyle={false}>
        <MuiAutoComplete
          name="service_type"
          label=""
          list={apptServiceTypeList || []}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || ''}
          inputValue={search}
          onInputChange={(newValue) => setSearch(newValue)}
          value={row?.service_type || null}
          changehandler={(newValue) => handleSelectedSType(newValue, index)}
        />
      </TableInputWrapper>
    );
  };

  const UserSubServiceType = ({ row, index }) => {
    const [search, setSearch] = useState('');

    useEffect(() => {
      setSearch(row?.serviceObj?.sub_service_type?.name || '');
    }, [row?.serviceObj?.sub_service_type?.name]);

    const handleSelectedSType = (newValue, index) => {
      dispatch(
        handleSTServicesTable({
          check: 'sub_service_type',
          value: newValue,
          index,
        })
      );
      if (!newValue) {
        dispatch(
          handleSTServicesTable({
            check: 'service_dropdown',
            value: {
              sub_service_type: null,
            },
            index,
          })
        );
      }
    };

    const disableOption = (option) => {
      const currentServiceTypeId = row?.service_type?.id;

      // If no service type selected in current row, don't disable anything
      if (!currentServiceTypeId) return false;

      return dataTable?.some((item, i) => {
        // Skip checking the current row (to avoid disabling own selection)
        if (i === index) return false;

        const itemServiceTypeId = item?.service_type?.id;
        const itemSubServiceTypeId = item?.serviceObj?.sub_service_type?.id;

        // Match only if service_type is the same and sub_service_type matches current option
        return (
          Number(itemServiceTypeId) === Number(currentServiceTypeId) &&
          Number(itemSubServiceTypeId) === Number(option?.id)
        );
      });
    };

    return (
      <TableInputWrapper isStyle={false}>
        <MuiAutoComplete
          name="sub_service_type"
          label=""
          list={apptSubServiceTypeList || []}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionDisabled={(option) => disableOption(option)}
          // getOptionDisabled={(option) => {
          //   return dataTable?.some((item) => {
          //     return (
          //       Number(row?.service_type?.id) === Number(item?.service_type?.id) &&
          //       Number(item?.serviceObj?.sub_service_type?.id) === Number(option?.id)
          //     );
          //   });
          // }}
          getOptionLabel={(option) => option?.name || ''}
          inputValue={search}
          onInputChange={(newValue) => setSearch(newValue)}
          value={row?.serviceObj?.sub_service_type || null}
          changehandler={(newValue) => handleSelectedSType(newValue, index)}
        />
      </TableInputWrapper>
    );
  };

  const UserServiceDropdown = ({ row, index }) => {
    const [search, setSearch] = useState('');

    useEffect(() => {
      //row?.serviceObj?.code ? `${row?.serviceObj?.code || ''} -
      setSearch(row?.serviceObj?.english_description || '');
    }, [row?.serviceObj]);

    const handleOpenSBox = () => {
      var arr1 = userClassificationList?.map((item) => item?.parent_classifiction_id) || [];
      var arr2 = userSubClassificationList?.map((item) => item?.id) || [];

      const body = {
        buId: selectedBU?.id,
        obj: {
          search: '',
          classification_id: arr1,
          sub_classification_id: arr2,
          practitioner_id: '',
        },
      };
      dispatch(GetClassificationServices(body));
      // .unwrap()
      // .then(({ data }) => {
      //   if (data?.success) {
      //     setOpen(true);
      //   }
      // });
    };

    const handleSelectedService = (newValue, index) => {
      dispatch(
        handleSTServicesTable({
          check: 'service_dropdown',
          value: newValue,
          index,
        })
      );
    };

    return (
      <TableInputWrapper isStyle={false}>
        <MuiAutoComplete
          name="service_dropdown"
          label=""
          disabled={!row?.serviceObj?.sub_service_type?.id}
          list={classificationServicesList || []}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.english_description || ''}
          inputValue={search}
          onInputChange={(newValue) => setSearch(newValue)}
          value={row?.serviceObj || null}
          changehandler={(newValue) => handleSelectedService(newValue, index)}
          // onOpen={() => handleOpenSBox()}
        />
      </TableInputWrapper>
    );
  };

  const handleDeleteRow = (index) => {
    dispatch(
      handleSTServicesTable({
        check: 'delete_row',
        index,
      })
    );
  };

  const tableColums = [
    {
      name: t('Service Type'),
      sortable: false,
      omit: false,
      minWidth: '200px',
      cell: (row, index) => <UserServiceType row={row} index={index} />,
    },
    {
      name: t('Service Sub Type'),
      sortable: false,
      omit: false,
      minWidth: '200px',
      cell: (row, index) => <UserSubServiceType row={row} index={index} />,
    },
    {
      name: t('Service'),
      sortable: false,
      omit: false,
      minWidth: '200px',
      cell: (row, index) => <UserServiceDropdown row={row} index={index} />,
    },
    {
      name: t('code'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.serviceObj?.code ? `SER - ${row?.serviceObj?.code || ''}` : ''),
    },
    {
      name: t('desc'),
      sortable: false,
      omit: false,
      wrap: true,
      selector: (row) => row?.serviceObj?.english_description || '',
    },
    {
      name: t('price'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.serviceObj?.price || 0) || 0,
    },
    // {
    //   name: t('qty'),
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row?.serviceObj?.quantity || 0,
    //   cell: (row, index) => {
    //     return (
    //       <TableInputWrapper isStyle={false}>
    //         <MuiTextField
    //           inputValue={parseInt(Math.floor(row?.serviceObj?.quantity))}
    //           type="number"
    //           disabled={!row?.serviceObj?.id}
    //           changehandler={(newValue) => handleQty(parseInt(Math.floor(newValue)), index)}
    //         />
    //       </TableInputWrapper>
    //     );
    //   },
    // },
    {
      name: t('net_amt'),
      sortable: false,
      omit: false,
      selector: (row) => fNumber(row?.serviceObj?.net_amount || 0) || 0,
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      omit: false,
      cell: (row, index) => (
        <IconButton onClick={() => handleDeleteRow(index)}>
          <DeleteIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={visibleColumns}
          data={dataTable || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
        />
      </Box>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[t('Service Type'), t('Service'), t('desc'), t('price'), t('net_amt')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default UserServiceTypeTable;
