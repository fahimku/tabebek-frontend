import React, { useEffect, useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Grid,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useSelector, useDispatch } from 'react-redux';
import { t } from 'i18next';
import { GetAccountTypesTree } from 'src/features/accounts/config/AccountsApi';
import CategoryTableAction from './CategoryTableAction';
import { useRef } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import { accountTableStyle } from 'src/features/accounts/styles';
import { styled } from '@mui/material/styles';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';

const CategoryTreeTable = () => {
  const fetchRef = useRef();
  const dispatch = useDispatch();
  const { categoryTreeList, categoryList } = useSelector((state) => state.AccountsSlice);

  const [expandedRows, setExpandedRows] = useState({});
  const [expandAll, setExpandAll] = useState(false);
  const [data, setData] = useState([]);

  useEffect(() => {
    setData(categoryTreeList);
  }, [categoryTreeList]);

  useEffect(() => {
    // if (categoryList.length === 0) {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetAccountTypesTree());
    // }
  }, []);

  const toggleRow = (rowId) => {
    setExpandedRows((prevRows) => ({
      ...prevRows,
      [rowId]: !prevRows[rowId],
    }));
  };

  useEffect(() => {
    if (expandAll) {
      const uniqueIdsArray = collectIds(data);
      const updatedRows = { ...expandedRows };
      uniqueIdsArray.forEach((e) => {
        updatedRows[e] = true;
      });
      setExpandedRows(updatedRows);
    } else {
      setExpandedRows({});
    }
  }, [expandAll]);

  const collectIds = (data) => {
    const uniqueIds = new Set();
    const recursiveCollect = (data) => {
      for (const item of data) {
        uniqueIds.add(item.id);

        if (item.children_recursive && item.children_recursive.length > 0) {
          recursiveCollect(item.children_recursive);
        }
      }
    };
    recursiveCollect(data);
    const uniqueIdsArray = Array.from(uniqueIds);
    return uniqueIdsArray;
  };

  const handleFilter = (value) => {
    let searchResult = [];
    let encounteredIds = new Set();
    const searchNodeByName = (node, searchName) => {
      if (
        node.account_category.toLowerCase().includes(searchName) ||
        node.arabic_account_category.toLowerCase().includes(searchName)
      ) {
        if (!encounteredIds.has(node.id)) {
          searchResult.push(node);
          encounteredIds.add(node.id);
        }
      }

      if (node.children_recursive) {
        for (const child of node.children_recursive) {
          searchNodeByName(child, searchName);
        }
      }
    };

    if (value === '') {
      setData(categoryTreeList);
    } else {
      searchResult = [];
      encounteredIds.clear();

      for (const node of data) {
        searchNodeByName(node, value.toString().toLowerCase());
      }
      setData(searchResult);
    }
  };

  const renderTree = (node, level = 0) => {
    var parentStyle = {
      paddingLeft: !node?.parent_category_id
        ? `1rem`
        : node?.children_recursive?.length !== 0
        ? `${level * 2}rem !important`
        : `${level * 2.5}rem !important`,
      fontWeight: !node?.parent_category_id ? 'bold' : '',
    };
    var fWeight = { fontWeight: !node?.parent_account_information?.id ? 'bold' : '' };
    return (
      <>
        <TableRow hover key={node?.id}>
          <TableCell sx={parentStyle}>
            {node?.children_recursive?.length !== 0 && (
              <IconButton onClick={() => toggleRow(node?.id)}>
                {expandedRows[node?.id] ? <ExpandMoreIcon /> : <ChevronRightIcon />}
              </IconButton>
            )}
            {`${node?.account_category} / ${node?.arabic_account_category}`}
          </TableCell>
          <TableCell sx={fWeight}>
            {(node?.parent_category_information && node?.parent_category_information.account_category) || 'Parent'}
          </TableCell>
          <TableCell align="center" sx={fWeight}>
            <CategoryTableAction row={node} />
          </TableCell>
        </TableRow>
        {expandedRows[node?.id] &&
          node?.children_recursive &&
          node?.children_recursive.map((child) => renderTree(child, level + 1))}
      </>
    );
  };

  const Button = styled(IconButton)(({ theme }) => ({
    color: theme.palette.gray.light,
    backgroundColor: `${theme.palette.primary.main} !important`,
    borderRadius: '5px',
    padding: '10px',
  }));

  return (
    <>
      <Grid item xs={10} md={11}>
        <MuiTextField
          name="name"
          label={t('Search')}
          required={false}
          rules={{
            required: false,
          }}
          changehandler={(newValue) => handleFilter(newValue)}
        />
      </Grid>
      <Grid
        item
        xs={2}
        md={1}
        sx={{
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'center',
        }}
      >
        <Button onClick={() => setExpandAll(!expandAll)} size="small">
          {expandAll ? <UnfoldLessIcon /> : <UnfoldMoreIcon />}
        </Button>
      </Grid>
      {data?.length !== 0 ? (
        <Grid item xs={12}>
          <Paper sx={accountTableStyle}>
            <TableContainer   size="small">
              <Table stickyHeader aria-label="sticky table">
                <TableHead>
                  <TableRow>
                    <TableCell>Account Type</TableCell>
                    <TableCell>Parent Account Type</TableCell>
                    <TableCell align="center">Actions</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>{data?.map((node) => renderTree(node))}</TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>
      ) : (
        ''
      )}
    </>
  );
};

export default CategoryTreeTable;

//  sx={{ paddingLeft: level * 15 + 'px' }}
