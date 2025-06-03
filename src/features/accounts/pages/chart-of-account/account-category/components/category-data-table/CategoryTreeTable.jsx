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
import { useSelector } from 'react-redux';
import CategoryTableAction from './CategoryTableAction';
import { accountTableStyle } from 'src/features/accounts/styles';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import { ExpandBtn } from 'src/services/shared/sharedStyle';
import CategoryTableSearch from './CategoryTableSearch';

const CategoryTreeTable = ({ tableData, isShow, refresh, setSearchResults }) => {
  const { categoryTreeList } = useSelector((state) => state.AccountsSlice);

  const [expandedRows, setExpandedRows] = useState({});
  const [expandAll, setExpandAll] = useState(false);

  const collectIds = (data) => {
    const uniqueIds = new Set();

    const recursiveCollect = (data) => {
      for (const item of data) {
        uniqueIds.add(item.id);

        if (item?.children_recursive && item?.children_recursive?.length > 0) {
          recursiveCollect(item?.children_recursive);
        }
      }
    };
    recursiveCollect(data);
    const uniqueIdsArray = Array.from(uniqueIds);
    return uniqueIdsArray;
  };

  const toggleRow = (rowId) => {
    setExpandedRows((prevRows) => ({
      ...prevRows,
      [rowId]: !prevRows[rowId],
    }));
  };

  useEffect(() => {
    if (expandAll) {
      const uniqueIdsArray = collectIds(categoryTreeList);
      const updatedRows = { ...expandedRows };
      uniqueIdsArray.forEach((e) => {
        updatedRows[e] = true;
      });
      setExpandedRows(updatedRows);
    } else {
      setExpandedRows({});
    }
  }, [expandAll]);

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
          <TableCell sx={fWeight}>{node?.parent_category_information?.account_category || 'Parent'}</TableCell>
          <TableCell sx={fWeight}>{node?.tag || ''}</TableCell>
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

  return (
    <>
      {isShow && (
        <>
          <Grid item xs={10} md={11}>
            <CategoryTableSearch
              data={categoryTreeList}
              setSearchResults={setSearchResults}
              setExpandedRows={setExpandedRows}
              refresh={refresh}
            />
          </Grid>
          <Grid item xs={2} md={1}>
            <ExpandBtn onClick={() => setExpandAll(!expandAll)} size="small">
              {expandAll ? <UnfoldLessIcon /> : <UnfoldMoreIcon />}
            </ExpandBtn>
          </Grid>
        </>
      )}
      <Grid item xs={12}>
        <Paper sx={accountTableStyle}>
          <TableContainer size="small">
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  <TableCell>Account Type</TableCell>
                  <TableCell>Parent Account Type</TableCell>
                  <TableCell>Tag</TableCell>
                  <TableCell align="center">Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>{tableData?.map((node) => renderTree(node))}</TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>
    </>
  );
};

export default CategoryTreeTable;

//  sx={{ paddingLeft: level * 15 + 'px' }}
