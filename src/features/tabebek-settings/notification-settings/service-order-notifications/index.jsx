import React, { useEffect, useRef, useState } from 'react';
import { Autocomplete, Grid, TextField } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { IconButton, Box } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import AddUpdateModel from './AddUpdateModel';
import AddIcon from '@mui/icons-material/Add';
import { dataTableStyle, HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import DataTable from 'react-data-table-component';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { getBusinessUnits, GetNotificationList } from '../config/NotificationSettingsApi';
import { handleNotificationsFilters } from '../config/NotificationSettingsSlice';
import TableAction from './TableAction';

const ServiceOrderNotificationMain = () => {
  const dispatch = useDispatch();
  const { businessUnitList, serviceOrderNtsFilters, serviceOrderNtsList } = useSelector(
    (s) => s.NotificationSettingsSlice
  );
  const { userData } = useSelector((state) => state.AuthSlice);

  const fetchRef = useRef(false);
  const { handleSubmit } = useForm();

  const [updateData, setUpdateData] = useState(null);

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [settingModal, setSettingModal] = useState(false);
  const [open, setOpen] = useState(false);

  const fetchList = (buId) => {
    dispatch(
      GetNotificationList({
        section: 'Service Order',
        business_unit_id: serviceOrderNtsFilters?.business_unit_id?.id || buId || '',
      })
    );
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(getBusinessUnits(userData?.id || ''))
      .unwrap()
      .then(({ data }) => {
        if (!serviceOrderNtsFilters?.business_unit_id?.id) {
          dispatch(
            handleNotificationsFilters({
              module: 'serviceOrderNtsFilters',
              value: data?.data[0],
              check: 'business_unit_id',
            })
          );
        }
        fetchList(data?.data[0]?.id);
      });
  }, []);

  const handleFilters = (args) => {
    dispatch(handleNotificationsFilters({ module: 'serviceOrderNtsFilters', ...args }));
  };

  const filters = (
    <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(fetchList)}>
      <Grid item xs={12} md={4}>
        <Autocomplete
          id="business_unit_id"
          name="business_unit_id"
          size={'small'}
          options={businessUnitList || []}
          getOptionLabel={(option) => option.name || ''}
          value={serviceOrderNtsFilters.business_unit_id || ''}
          onChange={(_, value) => {
            handleFilters({
              check: 'business_unit_id',
              value,
            });
          }}
          renderInput={(params) => (
            <TextField
              {...params}
              focused
              label={t('business_unit')}
              variant="outlined"
              InputLabelProps={{
                shrink: true,
              }}
            />
          )}
        />
      </Grid>

      <Grid item xs={12} md={2} textAlign="left">
        <MuiSubmitBtn variant="outlined" marginLeft="0" text={t('filter')} />
      </Grid>
    </Grid>
  );

  const handleEdit = (row) => {
    setOpen(true);
    setUpdateData(row);
  };

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const tableColums = [
    {
      name: t('no'),
      sortable: false,
      omit: false,
      width: '70px',
      cell: (row, i) => {
        return (
          <Box className="styledLink" onClick={() => handleEdit(row)}>
            {i + 1}
          </Box>
        );
      },
    },
    {
      name: t('users'),
      sortable: false,
      omit: false,
      selector: (row) => {
        const userNames = row?.users.map(({ name }) => name) || [];
        if (userNames.length > 2) {
          return `${userNames.slice(0, 2).join(', ')}, +${userNames.length - 2}`;
        }
        return <CustomTableCell value={userNames.join(', ') || ''} />;
      },
      cell: (row) => {
        const userNames = row?.users.map(({ name }) => name) || [];
        if (userNames.length > 2) {
          return `${userNames.slice(0, 2).join(', ')}, +${userNames.length - 2}`;
        }
        return <CustomTableCell value={userNames.join(', ') || ''} />;
      },
    },
    {
      name: t('type'),
      sortable: false,
      omit: false,
      selector: (row) => row?.type || '',
    },
    {
      name: t('section'),
      sortable: false,
      omit: false,
      selector: (row) => row?.section || '',
    },
    {
      name: t('Linked Patient'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.linked_patient ? 'Yes' : 'No'),
    },
    {
      name: t('Linked Doctor'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.linked_patient ? 'Yes' : 'No'),
    },

    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setSettingModal(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      cell: (row) => <TableAction row={row} handleEdit={handleEdit} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('service_order_notifications')}</HeadTitle>
            <Wrapper>
              <MuiSubmitBtn
                text="new"
                type="button"
                width="5rem"
                height="2rem"
                textSize="16px"
                startIcon={<AddIcon />}
                onClick={() => {
                  setOpen(true);
                }}
              />
            </Wrapper>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          {filters}
        </Grid>
        <Grid item xs={12}>
          <DataTable
            title=" "
            columns={visibleColumns}
            data={serviceOrderNtsList || []}
            pagination
            paginationComponent={DataTablePagination}
            direction="auto"
            fixedHeaderScrollHeight="75vh"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            pointerOnHover
            customStyles={dataTableStyle}
          />
        </Grid>
      </Grid>

      <DataTableSettingModal
        open={settingModal}
        close={() => setSettingModal(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[t('no')]}
        handleCheckboxChange={handleCheckboxChange}
      />

      {open && <AddUpdateModel {...{ open, setOpen, updateData, setUpdateData, fetchList }} />}
    </>
  );
};

export default ServiceOrderNotificationMain;
