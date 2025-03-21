import { Box, Button, Grid, IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import GoBack from 'src/components/ui/GoBack';
import AddEditUniteType from './AddEditUniteType';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

import DataTable from 'react-data-table-component';
import DropDown from 'src/components/ui/DropDown';

import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import { getInventoryUnitTypes, deleteInventoryUnitType } from './configs/UniteTypeApi';
import { editSingleInventoryUnitTypes } from './configs/UniteTypeSlice';
import MuiModal from 'src/components/ui/MuiModal';
import SearchBar from '../../../../components/ui/SearchBar';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import i18n from 'src/i18n/i18n';
import AddIcon from '@mui/icons-material/Add';
import DataTablePagination from 'src/components/ui/DataTablePagination';

const UniteTypeMain = () => {
  const dispatch = useDispatch();
  const { inventoryUnitTypes, editSingleInventoryUnitTypes: singleUniteType } = useSelector(
    (state) => state.InventoryUnitTypesSlice
  );
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [show, setShow] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState('');
  const [totalRows, setTotalRows] = useState(0);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [clearedQuery, setClearedQuery] = useState(false);

  useEffect(() => {
    fetchList();
  }, [page, rowsPerPage]);

  const tableColumns = [
    {
      name: 'Unit Type',
      sortable: false,
      omit: false,
      selector: (row) => row[i18n.dir() === 'ltr' ? 'unit_type' : 'unit_type_arabic'],
      cell: (row) => (
        <Box
          className="styledLink"
          onClick={() => {
            dispatch(editSingleInventoryUnitTypes(row));
            setMode('Edit');
            setShow(true);
          }}
        >
          {row[i18n.dir() === 'ltr' ? 'unit_type' : 'unit_type_arabic']}
        </Box>
      ),
    },
    {
      name: 'Representation',
      sortable: false,
      omit: false,
      selector: (row) => row[i18n.dir() === 'ltr' ? 'representation' : 'representation_arabic'],
    },
    {
      name: 'Unit Kind',
      sortable: false,
      omit: false,
      selector: (row) => row[i18n.dir() === 'ltr' ? 'unit_kind' : 'unit_kind_arabic'],
    },
    {
      name: 'Action',
      cell: (row) => <Actions {...{ row }} />,
      allowOverflow: true,
      button: true,
      width: '3.5rem',
    },
  ];
  useEffect(() => {
    if (isConfirm) {
      dispatch(deleteInventoryUnitType(singleUniteType?.id)).then(({ payload: { status } }) => {
        if (status) {
          fetchList();
          dispatch(editSingleInventoryUnitTypes(null));
          setIsConfirm(false);
        }
      });
    }
  }, [isConfirm]);

  const Actions = ({ row }) => {
    const [menu, setMenu] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);

    return (
      <div>
        <IconButton onClick={(event) => setMenu(event.currentTarget)}>
          <MoreIcon />
        </IconButton>
        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            <MenuItem
              onClick={() => {
                dispatch(editSingleInventoryUnitTypes(row));
                // setMenu(null);
                setMode('Edit');
                setShow(true);
              }}
            >
              <ListItemIcon>
                <EditIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{t('edit')}</ListItemText>
            </MenuItem>
            <MenuItem
              onClick={() => {
                setOpenDelete(true);
                // dispatch(editSingleInventoryUnitTypes(row));
                // setMenu(null);
              }}
            >
              <ListItemIcon>
                <DeleteIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{t('delete')}</ListItemText>
            </MenuItem>
          </DropDown>
        )}
        {openDelete && (
          <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
            <Typography align="center">{t('delete_confirmation_msg')}</Typography>
          </MuiModal>
        )}
      </div>
    );
  };

  const fetchList = (query = '') => {
    setLoading(true);
    dispatch(
      getInventoryUnitTypes({
        search: query,
        start_point: page,
        limit: rowsPerPage,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/services" />
          {t('Unit Types')}
        </HeadTitle>
        <Wrapper>
          <IconButton
            sx={{
              backgroundColor: (t) => (isShowFilter ? t.palette.grey[300] : ''),
              color: (t) => (isShowFilter ? t.palette.secondary.main : ''),
            }}
            onClick={() => setIsShowFilter((o) => !o)}
          >
            <FilterAltIcon />
          </IconButton>
          <IconButton onClick={() => setClearedQuery(!clearedQuery)}>
            <FilterAltOffIcon />
          </IconButton>
          <Box>
            <MuiSubmitBtn
              text={t('new')}
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => {
                setShow(true);
                setMode('Add');
              }}
            />
          </Box>
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Box display={isShowFilter ? 'block' : 'none'} mt={1}>
          <SearchBar
            onSearch={(q) => fetchList(q)}
            clearQuery={clearedQuery}
            label="Search Unit Type"
            placeholder="Search here..."
            sx={{ width: { xs: '100%', sm: '50%', md: '40% ' } }}
          />
        </Box>

        <Box mt={2}>
          <DataTable
            columns={tableColumns}
            data={inventoryUnitTypes}
            pagination
            progressPending={loading}
            paginationComponent={DataTablePagination}
            progressComponent={<LinearIndeterminate />}
            paginationServer
            paginationTotalRows={totalRows}
            onChangeRowsPerPage={(newPerPage, _) => {
              setPage(0);
              setRowsPerPage(newPerPage);
            }}
            onChangePage={(page) => {
              setPage(page - 1);
            }}
            direction="auto"
            fixedHeaderScrollHeight="600px"
            responsive
            subHeaderAlign="right"
            subHeaderWrap
            fixedHeader
            highlightOnHover
            pointerOnHover
            customStyles={customStyles}
          />
        </Box>
      </Box>
      <AddEditUniteType {...{ show, setShow, mode, fetchList, setMode }} />
    </>
  );
};

export default UniteTypeMain;
