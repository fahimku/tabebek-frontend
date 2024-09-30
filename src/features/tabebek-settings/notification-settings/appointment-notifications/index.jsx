import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { IconButton, Box } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import AddUpdateModel from './AddUpdateModel';
import AddIcon from '@mui/icons-material/Add';
import { accountTableStyle } from 'src/features/accounts/styles';
import MuiDialog from 'src/components/form/MuiDialog';
import { dataTableStyle, HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import {
  AppointmentSettings,
  PositionAppointmentSettings,
  ViewAppointmentSettings,
} from '../../appointment-settings/config/ApptSettingApi';
import DataTable from 'react-data-table-component';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import DataTablePagination from 'src/components/ui/DataTablePagination';

const AppointmentNotificationMain = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      search: '',
      status: '',
    },
  });

  const [list, setList] = useState([]);
  const [updateData, setUpdateData] = useState(null);

  const [displayData, setDisplayData] = useState([]);
  const [omittedColumns, setOmittedColumns] = useState([]);
  const [settingModal, setSettingModal] = useState(false);
  const [open, setOpen] = useState(false);

  const fetchList = () => {
    dispatch(
      AppointmentSettings({
        section: 'Appointment Status',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setList(data?.data);
          setDisplayData(data?.data);
          setValue('search', '');
          setValue('status', '');
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleFilter = useCallback(
    (data) => {
      console.log('data', data);
      const newArr = list?.filter((item) => {
        // Check if the status matches
        const isStatus = (data?.status === 'Active') === item.status;

        // Check if the name matches the search query
        const isSearchDesc =
          !data?.search || item['name'].toString().toLowerCase().includes(data.search.toString().toLowerCase());

        return !data?.status ? isSearchDesc : isSearchDesc && isStatus;
      });

      setDisplayData(newArr);
    },
    [list]
  );

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate onSubmit={handleSubmit(handleFilter)}>
      <Grid item xs={12} md={3}>
        <MuiTextField
          name="search"
          label={t('Search')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiAutoComplete
          name="status"
          label={t('Status')}
          control={control}
          list={['Active', 'Inactive']}
          getOptionLabel={(option) => option || ''}
          changehandler={(data) => {
            setValue('status', data);
          }}
        />
      </Grid>

      <Grid item xs={12} md={2} textAlign="left">
        <MuiSubmitBtn variant="outlined" marginLeft="0" text={t('filter')} />
      </Grid>
    </Grid>
  );

  const handleEdit = (id) => {
    setOpen(true);
    dispatch(ViewAppointmentSettings(id))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setUpdateData(data.data);
        }
      });
  };

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const handleNavigate = () => {};

  const tableColums = [
    {
      name: t('no'),
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleNavigate(row)}>
            {row?.order_number ? `Order - ${row?.order_number || ''}` : `DRFT - ${row?.draft_number || ''}` || '-'}
          </Box>
        );
      },
    },
    {
      name: t('no'),
      sortable: false,
      omit: false,
      selector: (row) => row?.appt_class_information || '',
    },
    {
      name: t('no'),
      sortable: false,
      omit: false,
      selector: (row) => row?.appt_class_information || '',
    },
    {
      name: t('no'),
      sortable: false,
      omit: false,
      selector: (row) => row?.appt_class_information || '',
    },
    {
      name: t('no'),
      sortable: false,
      omit: false,
      selector: (row) => row?.appt_class_information || '',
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
      // cell: (row) => <SOTableAction row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <Grid container spacing={2} marginTop={0}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Appointment Notifications')}</HeadTitle>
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
            title=""
            columns={visibleColumns}
            data={displayData}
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
        preDisabled={[t('no'), t('date'), t('appt_id'), t('patient'), t('bill_type')]}
        handleCheckboxChange={handleCheckboxChange}
      />

      {open && <AddUpdateModel {...{ open, setOpen, updateData, setUpdateData, fetchList }} />}
    </>
  );
};

export default AppointmentNotificationMain;
