import { Button, Grid, IconButton, MenuItem } from '@mui/material';
import React, { useEffect } from 'react';
import MuiSelect from 'src/components/form/MuiSelect';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import { t } from 'i18next';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import { useDispatch, useSelector } from 'react-redux';
import { handleChartOffAccountsList } from 'src/features/accounts/config/AccountsSlice';
import { useState } from 'react';

function ChartOfAccountsFilter({ setExpandAll, expandAll, data, setData }) {
  const dispatch = useDispatch();
  const { levelList, accountsTreeList, accountsTreeListCopy } = useSelector((state) => state.AccountsSlice);
  const { control, handleSubmit, watch } = useForm({
    defaultValues: {
      name: '',
      level: '',
    },
  });

  const handeleSearch = (value, field) => {
    console.log(field, value);
    let searchResult = [];
    let encounteredIds = new Set();

    function searchNodeByName(node, searchName) {
      if (node.english_name.toLowerCase().includes(searchName) || node.arabic_name.toLowerCase().includes(searchName)) {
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
    function searchNodeByLevel(node, searchLevel) {
      if (node.level === searchLevel) {
        searchResult.push(node);
      }

      if (node.children_recursive) {
        for (const child of node.children_recursive) {
          searchNodeByLevel(child, searchLevel);
        }
      }
    }
    if (value === '') {
      setData(accountsTreeList);
    } else {
      searchResult = [];
      encounteredIds.clear();
      if (field === 'search') {
        for (const node of data) {
          searchNodeByName(node, value.toString().toLowerCase());
        }
      } else {
        for (const node of data) {
          searchNodeByLevel(node, value);
        }
      }
      setData(searchResult);
    }
  };

  const handleExpandReduce = (value) => {
    setExpandAll(value);
  };

  const handleFilter = (data) => {
    dispatch(
      handleChartOffAccountsList({
        check: 'filter',
        item: data,
      })
    );
  };

  return (
    <Grid
      container
      spacing={2}
      marginTop
      marginBottom
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => handleFilter(data))}
    >
      <Grid key={1} item md={6}>
        <MuiTextField
          name="name"
          label={t('Search')}
          required={false}
          changehandler={(value) => handeleSearch(value, 'search')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid key={2} item xs={6} md={3}>
        <MuiSubmitBtn text="Filter" />
      </Grid>
      {/* <Grid key={2} item xs={6} md={3}>
        <MuiSelect
          clear
          name="level"
          label={t('Levels')}
          control={control}
          rules={{
            required: false,
          }}
          changeHandler={(newValue) => handeleSearch(newValue, 'level')}
        >
          <MenuItem value="">No Choose</MenuItem>
          {level.map((item) => (
            <MenuItem value={item.id}>{item.level}</MenuItem>
          ))}
        </MuiSelect>
      </Grid> */}
      <Grid item xs={12} md={6}>
        <IconButton onClick={() => handleExpandReduce(!expandAll)} size="small">
          {expandAll ? <UnfoldLessIcon /> : <UnfoldMoreIcon />}
        </IconButton>
      </Grid>
    </Grid>
  );
}

export default ChartOfAccountsFilter;

// const [level, setLevel] = useState([]);

// useEffect(() => {
//   setData(accountsTreeList);
//   const uniqueLevels = collectLevels(accountsTreeList);
//   setLevel(
//     uniqueLevels.map((e) => {
//       return {
//         id: e,
//         level: `Level ${e}`,
//       };
//     })
//   );
// }, [accountsTreeList]);

// function collectLevels(data) {
//   const uniqueLevels = new Set();

//   function recursiveCollect(data) {
//     for (const item of data) {
//       uniqueLevels.add(item.level);

//       if (item.children_recursive && item.children_recursive.length > 0) {
//         recursiveCollect(item.children_recursive);
//       }
//     }
//   }

//   recursiveCollect(data);

//   const uniqueLevelsArray = Array.from(uniqueLevels);

//   return uniqueLevelsArray;
// }
