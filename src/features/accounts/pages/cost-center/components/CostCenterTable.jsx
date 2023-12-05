import React, { useEffect, useState, useRef } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  IconButton,
  Chip,
  Grid,
  Paper,
  TableContainer,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useSelector, useDispatch } from 'react-redux';
import { GetAllCostCenterTree } from 'src/features/accounts/config/AccountsApi';
import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import CostCenterTableAction from './CostCenterTableAction';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import { accountTableStyle } from 'src/features/accounts/styles';
import { styled } from '@mui/material/styles';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';

const CostCenterTable = () => {
  const ref = useRef();
  const dispatch = useDispatch();

  const [expandedRows, setExpandedRows] = useState({});
  const { costCenterTreeList } = useSelector((state) => state.AccountsSlice);
  const [data, setData] = useState([]);
  const [expandAll, setExpandAll] = useState(false);

  useEffect(() => {
    if (ref.current) return;
    ref.current = true;
    dispatch(GetAllCostCenterTree());
  }, []);

  const toggleRow = (rowId) => {
    setExpandedRows((prevRows) => ({
      ...prevRows,
      [rowId]: !prevRows[rowId],
    }));
  };

  useEffect(() => {
    setData(costCenterTreeList);
  }, [costCenterTreeList]);

  useEffect(() => {
    if (expandAll) {
      const uniqueIdsArray = collectIds(costCenterTreeList);
      const updatedRows = { ...expandedRows };
      uniqueIdsArray.forEach((e) => {
        updatedRows[e] = true;
      });
      setExpandedRows(updatedRows);
    } else {
      setExpandedRows({});
    }
  }, [expandAll]);

  function collectIds(data) {
    const uniqueIds = new Set();
    function recursiveCollect(data) {
      for (const item of data) {
        uniqueIds.add(item.id);

        if (item.children_recursive && item.children_recursive.length > 0) {
          recursiveCollect(item.children_recursive);
        }
      }
    }

    recursiveCollect(data);
    const uniqueIdsArray = Array.from(uniqueIds);
    return uniqueIdsArray;
  }

  const handleFilter = (value) => {
    let searchResult = [];
    let encounteredIds = new Set();

    function searchNodeByName(node, searchName) {
      if (
        node.cost_center_name.toLowerCase().includes(searchName) ||
        node.cost_center_other_name.toLowerCase().includes(searchName)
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
    }

    if (value === '') {
      setData(costCenterTreeList);
    } else {
      searchResult = [];
      encounteredIds.clear();

      for (const node of costCenterTreeList) {
        searchNodeByName(node, value.toString().toLowerCase());
      }
      setData(searchResult);
    }
  };

  const renderTree = (node, level = 0) => {
    var parentStyle = {
      paddingLeft: !node?.parent_cost_center_id
        ? `1rem`
        : node?.children_recursive?.length !== 0
        ? `${level * 2}rem !important`
        : `${level * 2.5}rem !important`,
      fontWeight: !node?.parent_cost_center_id ? 'bold' : '',
    };
    var fWeight = { fontWeight: !node?.parent_cost_center_id ? 'bold' : '' };
    return (
      <>
        <TableRow hover key={node.id}>
          <TableCell sx={parentStyle}>
            {node?.children_recursive?.length !== 0 && (
              <IconButton onClick={() => toggleRow(node.id)}>
                {expandedRows[node.id] ? <ExpandMoreIcon /> : <ChevronRightIcon />}
              </IconButton>
            )}
            {`${node?.cost_center_number} - ${node?.cost_center_name} / ${node?.cost_center_other_name}`}
          </TableCell>
          <TableCell sx={fWeight}>{node?.parent_cost_center_information?.cost_center_name || '-'}</TableCell>
          <TableCell sx={fWeight}>{node?.is_parent ? 'Parent' : 'Child'}</TableCell>
          {/* <TableCell width={'500px'}>{node?.description}</TableCell> */}
          <TableCell sx={fWeight}>
            {node?.enable_status ? (
              <Chip fontSize="10px" icon={<CheckIcon size="sm" fontSize="10px" />} label="Disabled" />
            ) : (
              <Chip fontSize="10px" icon={<CloseIcon CheckIcon size="sm" fontSize="10px" />} label="Enabled" />
            )}
          </TableCell>
          <TableCell textAlign="center">
            <CostCenterTableAction row={node} />
          </TableCell>
        </TableRow>
        {expandedRows[node.id] &&
          node.children_recursive &&
          node.children_recursive.map((child) => renderTree(child, level + 1))}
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
      <Grid item xs={12}>
        <Paper sx={accountTableStyle}>
          <TableContainer   size="small">
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow key={0}>
                  <TableCell>Cost Center Name</TableCell>
                  <TableCell>Parent Cost Center</TableCell>
                  <TableCell>Type</TableCell>
                  {/* <TableCell>Description</TableCell> */}
                  <TableCell>Status</TableCell>
                  <TableCell>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>{data?.map((node) => renderTree(node))}</TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Grid>
    </>
  );
};

export default CostCenterTable;
