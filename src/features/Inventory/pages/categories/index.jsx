import {
  Autocomplete,
  Box,
  Grid,
  IconButton,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  MenuItem,
  TextField,
  Typography,
  Button,
} from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import AddIcon from '@mui/icons-material/Add';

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
import { accountTableStyle } from 'src/features/accounts/styles';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import StaticSearchBar from 'src/components/ui/StaticSearchBar';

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
  const [searchResults, setSearchResults] = useState([]);
  const [expandedRows, setExpandedRows] = useState({});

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
          <MoreIcon />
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
              Edit
            </MenuItem>
            <MenuItem
              onClick={() => {
                setOpenDelete(true);
                dispatch(editSingleCategory(row));
                setMenu(null);
              }}
            >
              Delete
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

  const renderTree = (node, level = 0) => {
    return (
      <>
        <TableRow hover key={node?.id}>
          <TableCell
            sx={{
              paddingLeft: !node?.parent_category_id
                ? ``
                : node?.children_recursive?.length !== 0
                ? `${level * 2}rem !important`
                : `${level * 2.5}rem !important`,
              ...((level === 0 || node?.children_recursive?.length > 0) && { fontWeight: 'bold' }),
              pl: `${level === 0 ? 10 : 35 * level}px !important`,
            }}
          >
            {node?.children_recursive?.length !== 0 && (
              <IconButton
                onClick={() => toggleRow(node?.id)}
                sx={{
                  padding: '0 !important',
                }}
              >
                {expandedRows[node?.id] ? <ExpandMoreIcon /> : <ChevronRightIcon />}
              </IconButton>
            )}
            {node.code}
            {' - '}
            {node.name} {' / '} {node.other_name}
          </TableCell>
          <TableCell
            sx={{
              ...(level === 0 && { fontWeight: 'bold' }),
            }}
          >
            {level === 0
              ? 'Parent'
              : node?.parent_category_information &&
                node?.parent_category_information[i18n.dir() === 'ltr' ? 'name' : 'other_name']}
          </TableCell>
          <TableCell align="center">
            <Actions row={node} />
          </TableCell>
        </TableRow>
        {expandedRows[node?.id] &&
          node?.children_recursive &&
          node?.children_recursive.map((child) => renderTree(child, level + 1))}
      </>
    );
  };

  const toggleRow = (rowId) => {
    setExpandedRows((prevRows) => ({
      ...prevRows,
      [rowId]: !prevRows[rowId],
    }));
  };

  const renderData = searchResults.length > 0 ? searchResults : inventoryCategories;

  const handleSearch = (results) => {
    setSearchResults(results);

    if (results.length > 0) {
      const updatedRows = { ...expandedRows };

      results.forEach((result) => {
        const grandparentId = result?.id;
        if (grandparentId) {
          updatedRows[grandparentId] = true;
        }
      });

      setExpandedRows(updatedRows);
    }
  };

  return (
    <Box sx={boxWrapper}>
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
                <Button
                  variant="outlined"
                  startIcon={<AddIcon />}
                  onClick={() => {
                    setShow(true);
                    setMode('Add');
                  }}
                >
                  New
                </Button>
              </Box>
            </Wrapper>
          </TitleWrapper>
        </Grid>
      </Grid>

      <Box display={isShowFilter ? 'flex' : 'none'} sx={{ width: '100%', mt: 2 }}>
        <StaticSearchBar
          setExpandedRows={setExpandedRows}
          data={inventoryCategories}
          onSearch={handleSearch}
          sx={{ width: '100%', my: '.5rem' }}
          placeholder={'Search Locations...'}
        />
      </Box>

      <Box mt={2}>
        <Grid item xs={12}>
          <Paper sx={accountTableStyle}>
            <TableContainer size="small">
              <Table stickyHeader aria-label="sticky table">
                <TableHead>
                  <TableRow>
                    <TableCell>Category Name</TableCell>
                    <TableCell>Parent Category</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {renderData && renderData.length > 0 && renderData?.map((node) => renderTree(node))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* <DataTable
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
        /> */}
      </Box>
      <AddEditCategory {...{ show, setShow, mode, fetchList, setMode }} />
    </Box>
  );
};

export default InventoryCategoryMain;

const serviceTitles = ['name', 'description', 'parient category', 'action'];
