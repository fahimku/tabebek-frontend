import React from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import TreeView from '@mui/lab/TreeView';
import TreeItem from '@mui/lab/TreeItem';
import Typography from '@mui/material/Typography';
import { ArrowDropDown, ArrowRight } from '@mui/icons-material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { IconButton, TextField } from '@mui/material';

const options = [
  {
    label: 'Assets',
    children: [
      {
        label: 'current asset',
        children: [
          {
            label: 'banck 1',
            children: [
              {
                label: 'alragi bank',
              },
              {
                label: 'snb bank',
              },
            ],
          },
          {
            label: 'Grandchild 1.1.2',
          },
        ],
      },
      {
        label: 'fixed assest',
      },
    ],
  },
  {
    label: 'Parent 2',
    children: [
      {
        label: 'Child 2.1',
      },
      {
        label: 'Child 2.2',
      },
    ],
  },
];

const CustomAutocomplete = () => {
  const [expanded, setExpanded] = React.useState([]);
  const [selected, setSelected] = React.useState(null);
  const [search, setSearch] = React.useState('');
  console.log(selected);

  const handleToggle = (event, nodeIds) => {
    setExpanded(nodeIds);
  };

  const handleSelect = (event, nodeIds) => {
    console.log(nodeIds);
    setSelected(nodeIds);
    setSearch(nodeIds);
  };

  const treeRecursive = (option) => {
    return (
      <>
        <TreeItem
          nodeId={option?.label}
          label={
            <Typography variant="body2" color="textSecondary">
              {option?.label}
            </Typography>
          }
        >
          {option?.children && option?.children?.map((item) => treeRecursive(item))}
        </TreeItem>
      </>
    );
  };

  return (
    <Autocomplete
      id="tree-view-autocomplete"
      disableCloseOnSelect={true}
      options={options}
      getOptionLabel={(option) => option.label}
      inputValue={search}
      onInputChange={(_, value) => {
        setSearch(value);
        console.log(value);
      }}
      value={selected}
      onChange={(_, data) => {
        console.log(data);
        setSelected(data);
      }}
      renderOption={(props, option, { selected }) => {
        return (
          <li {...props}>
            <TreeView
              defaultCollapseIcon={<ExpandMoreIcon />}
              defaultExpandIcon={<ChevronRightIcon />}
              expanded={expanded}
              selected={selected}
              onNodeToggle={handleToggle}
              onNodeSelect={handleSelect}
            >
              {treeRecursive(option)}
            </TreeView>
          </li>
        );
      }}
      renderInput={(params) => {
        // params.inputProps.value = selected;
        return <TextField {...params} label="Movie" />;
      }}
    />
  );
};

export default CustomAutocomplete;
