import React, { useEffect, useRef, useState } from 'react';
import { Checkbox, Grid } from '@mui/material';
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
import { GetNotificationList } from '../config/NotificationSettingsApi';

import TableAction from './TableAction';

const ServiceOrderNotificationMain = () => {
  const dispatch = useDispatch();
  const { serviceOrderNtsList } = useSelector((s) => s.NotificationSettingsSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const fetchRef = useRef(false);

  const [updateData, setUpdateData] = useState(null);
  const [menu, setMenu] = useState(null);

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [settingModal, setSettingModal] = useState(false);
  const [open, setOpen] = useState(false);

  const fetchList = () => {
    dispatch(
      GetNotificationList({
        section: 'Service Order',
        business_unit_id: userData?.default_login_business_unit_id || '',
      })
    );
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleEdit = (row) => {
    setOpen(true);
    setUpdateData(row);
    setMenu(null);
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
      width: '100px',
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
      selector: (row) => row?.users.map(({ name }) => ' ' + name).toString() || '',
      cell: (row, i) => <CustomTableCell value={row?.users.map(({ name }) => ' ' + name).toString() || ''} />,
    },

    {
      name: t('type'),
      sortable: false,
      omit: false,
      selector: (row) => row.type || '',
      cell: (row, i) => <CustomTableCell value={row.type || ''} />,
    },
    {
      name: t('is_linked_patient'),
      sortable: false,
      omit: false,
      selector: (row) => row.linked_patient || '',
      cell: (row, i) => (
        <Box sx={{ display: 'flex' }}>
          <Checkbox m="auto" size="small" checked={row.linked_patient || false} />
        </Box>
      ),
    },
    {
      name: t('is_linked_doctors'),
      sortable: false,
      omit: false,
      selector: (row) => row.linked_doctor || '',
      cell: (row, i) => (
        <Box sx={{ display: 'flex' }}>
          <Checkbox m="auto" size="small" checked={row.linked_doctor || false} />
        </Box>
      ),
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
      cell: (row) => <TableAction menu={menu} setMenu={setMenu} row={row} handleEdit={handleEdit} />,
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
          <DataTable
            title=""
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
