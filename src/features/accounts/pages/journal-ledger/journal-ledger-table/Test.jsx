import React, { useState } from 'react';
import { dataTableStyle, StyledDataTable } from 'src/services/shared/sharedStyle';

const TreeDataTable = () => {
  // Sample hierarchical data
  const [data, setData] = useState([
    {
      id: 1,
      accountName: '1 - Assets',
      type: 'Assets',
      description:
        'A present economic resource controlled by the entity as a result of past events to produce economic benefits',
      children: [
        {
          id: 11,
          accountName: '11 - Current Assets',
          type: 'Current Asset',
          description: "An asset expected to be realised in the entity's normal financial year",
        },
        {
          id: 12,
          accountName: '12 - Non-current Assets',
          type: 'Fixed Asset',
          description: 'Asset includes tangible, intangible and financial assets of a long-term nature.',
        },
      ],
    },
    {
      id: 2,
      accountName: '2 - Liability',
      type: 'Liability',
      description:
        'A present obligation of the entity arising from past events, the settlement of which is expected to result in an outflow of resources',
      children: [
        {
          id: 11,
          accountName: '11 - Current Assets',
          type: 'Current Asset',
          description: "An asset expected to be realised in the entity's normal financial year",
        },
        {
          id: 12,
          accountName: '12 - Non-current Assets',
          type: 'Fixed Asset',
          description: 'Asset includes tangible, intangible and financial assets of a long-term nature.',
        },
      ],
    },
    {
      id: 3,
      accountName: '3 - Equity',
      type: 'Equity',
      description:
        "The value that would be returned to a company's shareholders if all of the assets were liquidated and all of the company's debts were paid off",
      children: [
        {
          id: 11,
          accountName: '11 - Current Assets',
          type: 'Current Asset',
          description: "An asset expected to be realised in the entity's normal financial year",
          children: [
            {
              id: 11,
              accountName: '11 - Current Assets',
              type: 'Current Asset',
              description: "An asset expected to be realised in the entity's normal financial year",
            },
            {
              id: 12,
              accountName: '12 - Non-current Assets',
              type: 'Fixed Asset',
              description: 'Asset includes tangible, intangible and financial assets of a long-term nature.',
              children: [
                {
                  id: 11,
                  accountName: '11 - Current Assets',
                  type: 'Current Asset',
                  description: "An asset expected to be realised in the entity's normal financial year",
                },
                {
                  id: 12,
                  accountName: '12 - Non-current Assets',
                  type: 'Fixed Asset',
                  description: 'Asset includes tangible, intangible and financial assets of a long-term nature.',
                },
              ],
            },
          ],
        },
        {
          id: 12,
          accountName: '12 - Non-current Assets',
          type: 'Fixed Asset',
          description: 'Asset includes tangible, intangible and financial assets of a long-term nature.',
        },
      ],
    },
    {
      id: 4,
      accountName: '4 - Revenue',
      type: 'Revenue',
      description: 'Increase in net asset that an entity has from its normal activities',
    },
    {
      id: 5,
      accountName: '5 - Expenses',
      type: 'Expenses',
      description: 'The cost of operations that a company incurs to generate revenue',
    },
  ]);

  const [expandedRows, setExpandedRows] = useState({});

  // Toggle row expansion
  const toggleRow = (id) => {
    setExpandedRows((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  // Recursive function to flatten data and handle indentation
  const flattenData = (items, level = 0) => {
    let result = [];
    items.forEach((item) => {
      result.push({ ...item, level });
      if (item.children && expandedRows[item.id]) {
        result = result.concat(flattenData(item.children, level + 1));
      }
    });
    return result;
  };

  const flattenedData = flattenData(data);

  // Columns definition
  const columns = [
    {
      name: 'Account Name',
      cell: (row) => (
        <div style={{ paddingLeft: `${row.level * 20}px` }}>
          {row.children && (
            <button
              onClick={() => toggleRow(row.id)}
              style={{
                marginRight: '8px',
                cursor: 'pointer',
                background: 'none',
                border: 'none',
              }}
            >
              {expandedRows[row.id] ? '▼' : '▶'}
            </button>
          )}
          {row.accountName}
        </div>
      ),
      sortable: true,
    },
    {
      name: 'Type',
      selector: (row) => row.type,
      sortable: true,
    },
    {
      name: 'Description',
      selector: (row) => row.description,
    },
  ];

  return (
    <div>
      <h2>Tree-like Data Table</h2>
      <StyledDataTable
        columns={columns}
        data={flattenedData}
        defaultSortField="accountName"
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={dataTableStyle}
      />
    </div>
  );
};

export default TreeDataTable;
