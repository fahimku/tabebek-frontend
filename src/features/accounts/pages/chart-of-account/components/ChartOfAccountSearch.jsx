import React, { useEffect, useState } from 'react';
import MuiTextField from 'src/components/form/MuiTextField';

export const searchAccountsTree = (tree, searchTerm) => {
  const lowerSearch = searchTerm.toLowerCase();
  const matchingIds = new Set(); // to store expanded row ids

  const recursiveSearch = (nodes, parentPath = []) => {
    const result = [];

    for (const node of nodes) {
      const valuesToSearch = [
        node.account_code,
        node.english_name,
        node.description,
        node?.account_category_information?.account_category,
      ];

      const isMatch = valuesToSearch.some((val) =>
        String(val || '')
          .toLowerCase()
          .includes(lowerSearch)
      );

      const children = node.children_recursive || [];
      const matchedChildren = recursiveSearch(children, [...parentPath, node.id]);

      if (isMatch || matchedChildren.length > 0) {
        result.push({
          ...node,
          children_recursive: matchedChildren,
        });

        // Expand current and parent path if there's a match
        [...parentPath, node.id].forEach((id) => matchingIds.add(id));
      }
    }

    return result;
  };

  const filteredData = recursiveSearch(tree);
  return {
    filteredData,
    expandedIds: Array.from(matchingIds),
  };
};

const ChartOfAccountSearch = ({ data, setSearchResults, setExpandedRows, refresh }) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (refresh) {
      setQuery('');
      setSearchResults(data); // Reset search results to full data
      setExpandedRows({}); // Reset expanded rows
    }
  }, [refresh, data, setSearchResults, setExpandedRows]);

  const handleSearch = (newValue) => {
    const searchTerm = newValue?.toString() || ''; // Ensure it's a string
    setQuery(searchTerm);
    if (!searchTerm || searchTerm.trim() === '') {
      setSearchResults([]);
      setExpandedRows({});
      return;
    }

    const { filteredData, expandedIds } = searchAccountsTree(data, searchTerm);

    const updatedExpanded = {};
    expandedIds.forEach((id) => {
      updatedExpanded[id] = true;
    });

    setSearchResults(filteredData); // show only matching tree
    setExpandedRows(updatedExpanded); // expand all matched paths
  };

  return (
    <>
      <MuiTextField
        name="search"
        label="Search"
        placeholder="Search accounts by name, code or description..."
        inputValue={query}
        changehandler={(newValue) => handleSearch(newValue)}
      />
    </>
  );
};

export default ChartOfAccountSearch;
