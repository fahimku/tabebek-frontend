import { Box, Grid, IconButton, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import GoBack from 'src/components/ui/GoBack';
import AddEditUniteType from './AddEditUniteType';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import DataTable from 'react-data-table-component';
import DropDown from 'src/components/ui/DropDown';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { getInventoryUnitTypes, deleteInventoryUnitType } from './configs/UniteTypeApi';
import { editSingleInventoryUnitTypes } from './configs/UniteTypeSlice';
import MuiModal from 'src/components/ui/MuiModal';
import SearchBar from '../../../../components/ui/SearchBar';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import i18n from 'src/i18n/i18n';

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
  const [isShowFilter, setIsShowFilter] = useState(false);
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
          <MoreIcon color="primary" />
        </IconButton>
        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            <MenuItem
              onClick={() => {
                dispatch(editSingleInventoryUnitTypes(row));
                setMenu(null);
                setMode('Edit');
                setShow(true);
              }}
            >
              <EditOutlinedIcon style={{ color: 'gray', paddingRight: '0.3125rem' }} size="sm" /> Edit
            </MenuItem>
            <MenuItem
              onClick={() => {
                setOpenDelete(true);
                dispatch(editSingleInventoryUnitTypes(row));
                setMenu(null);
              }}
            >
              <DeleteOutlineOutlinedIcon style={{ color: 'gray', paddingRight: '0.3125rem' }} size="sm" /> Delete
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
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <GoBack to="/services" />
              {t('Unite Types')}
            </HeadTitle>
            <Wrapper>
              <IconButton
                sx={{
                  mt: '0.5625rem',
                  p: '.62rem',
                  ml: '0.3125rem',
                  ':hover': {
                    backgroundColor: (t) => t.palette.primary.main,
                    color: (t) => t.palette.common.white,
                  },
                }}
                onClick={() => setIsShowFilter((o) => !o)}
              >
                <FilterAltIcon />
              </IconButton>
              <IconButton
                sx={{
                  mt: '0.5625rem',
                  p: '.62rem',
                  ml: '0.3125rem',
                  ':hover': {
                    backgroundColor: (t) => t.palette.primary.main,
                    color: (t) => t.palette.common.white,
                  },
                }}
                onClick={() => setClearedQuery(!clearedQuery)}
              >
                <FilterAltOffIcon />
              </IconButton>
              <Box mt={1}>
                <MuiSubmitBtn
                  text={t(`Add Unite Type`)}
                  width="8rem"
                  height="2.5rem"
                  onClick={() => {
                    setShow(true);
                    setMode('Add');
                  }}
                />
              </Box>
            </Wrapper>
          </TitleWrapper>
        </Grid>
      </Grid>

      <Box display={isShowFilter ? 'block' : 'none'}>
        <SearchBar
          onSearch={(q) => fetchList(q)}
          clearQuery={clearedQuery}
          label="Search Categories"
          sx={{ width: { xs: '100%', sm: '50%', md: '40% ' } }}
        />
      </Box>

      <Box mt={2}>
        <DataTable
          columns={tableColumns}
          data={inventoryUnitTypes}
          pagination
          progressPending={loading}
          paginationComponent={CustomTablePagination}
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
      <AddEditUniteType {...{ show, setShow, mode, fetchList, setMode }} />
    </>
  );
};

export default UniteTypeMain;
