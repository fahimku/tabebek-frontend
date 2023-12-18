import { Autocomplete, Box, Grid, IconButton, MenuItem, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { editSingleCategory } from './configs/ProductCategorySlice';
import {
  getInventoryCategory,
  deleteInventoryCategory,
  getInventoryParentCategories,
} from './configs/ProductCategoryApi';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import DataTable from 'react-data-table-component';
import DropDown from 'src/components/ui/DropDown';
import MuiModal from 'src/components/ui/MuiModal';
import GoBack from 'src/components/ui/GoBack';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddEditCategory from './AddEditCategory';
import SearchBar from '../../../../components/ui/SearchBar';
import i18n from 'src/i18n/i18n';

const InventoryCategoryMain = () => {
  const dispatch = useDispatch();
  const { inventoryCategories, editSingleCategory: singleCategoryData } = useSelector(
    (state) => state.InventoryCategoriesSlice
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
  const [parentCatList, setParentCatList] = useState([]);

  const formik = useFormik({
    initialValues: {
      parent_category_id: null,
    },
    validationSchema: Yup.object({
      parent_category_id: Yup.mixed().nullable().label('Parent Category'),
    }),
  });

  useEffect(() => {
    fetchList();
  }, [page, rowsPerPage, formik.values.parent_category_id]);

  const tableColumns = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      selector: (row) => row.code,
    },
    {
      name: 'Name',
      sortable: false,
      omit: false,
      selector: (row) => row[i18n.dir() === 'ltr' ? 'name' : 'other_name'],
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      selector: (row) => row[i18n.dir() === 'ltr' ? 'description' : 'other_description'],
    },
    {
      name: 'Parent',
      sortable: false,
      omit: false,
      selector: (row) =>
        (row?.parent_category_information?.code || '') + ' - ' + (row?.parent_category_information?.name || ''),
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
      dispatch(deleteInventoryCategory(singleCategoryData?.id)).then(({ payload: { status } }) => {
        if (status) {
          fetchList();
          dispatch(editSingleCategory(null));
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
                dispatch(editSingleCategory(row));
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
                dispatch(editSingleCategory(row));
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
      getInventoryCategory({
        search: query,
        start_point: page,
        limit: rowsPerPage,
        parent_category_id: formik.values.parent_category_id?.id || '',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
    dispatch(getInventoryParentCategories())
      .unwrap()
      .then(({ data: { data, success } }) => {
        if (success) {
          setParentCatList(data);
        }
      });
  };

  console.log('fori', formik);

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <GoBack to="/services" />
              {t('Categories')}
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
                onClick={() => {
                  formik.setFieldValue('parent_category_id', null);
                  setClearedQuery(!clearedQuery);
                }}
              >
                <FilterAltOffIcon />
              </IconButton>
              <Box mt={1}>
                <MuiSubmitBtn
                  text={t(`Add Category`)}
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

      <Box display={isShowFilter ? 'flex' : 'none'} sx={{ width: '100%', justifyContent: 'space-between', mt: 2 }}>
        <Box sx={{ width: '48%' }}>
          <SearchBar
            onSearch={(q) => fetchList(q)}
            clearQuery={clearedQuery}
            label="Search Categories"
            sx={{ width: { xs: '100%' } }}
          />
        </Box>
        <Box sx={{ width: '48%' }}>
          <Autocomplete
            name="parent_category_id"
            size="small"
            options={parentCatList || []}
            getOptionLabel={(option) => option.name || ''}
            value={formik.values.parent_category_id || ''}
            onChange={(event, newValue) => formik.setFieldValue('parent_category_id', newValue)}
            renderInput={(params) => (
              <TextField
                {...params}
                fullWidth
                placeholder="choose"
                value={formik.values.parent_category_id || ''}
                InputLabelProps={{ shrink: true }}
                label={t('Category')}
              />
            )}
          />
        </Box>
      </Box>

      <Box mt={2}>
        <DataTable
          // title={filters}
          columns={tableColumns}
          data={inventoryCategories}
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
          // expandableRows
          // expandableRowsComponent={ExpandedCmpnt}
          pointerOnHover
          customStyles={customStyles}
          // selectableRowSelected={rowSelectCritera}
        />
      </Box>
      <AddEditCategory {...{ show, setShow, mode, fetchList, setMode }} />
    </>
  );
};

export default InventoryCategoryMain;

const serviceTitles = ['name', 'description', 'parient category', 'action'];
