import * as XLSX from 'xlsx';
import moment from 'moment';

// Demo leafPaths with structure like '31-05-2025|BU - 1|G&A|Abdul Waheed'
const leafPaths = [
  '31-05-2025|BU - 1|G&A|Abdul Waheed',
  '31-05-2025|BU - 1|G&A|Account Manager',
  '31-05-2025|BU - 2|G&A|Abdul Waheed',
  '31-05-2025|BU - 2|G&A|Account Manager',
  '31-05-2025|total',
  '30-04-2025|BU - 1|G&A|Abdul Waheed',
  '30-04-2025|BU - 1|G&A|Account Manager',
  '30-04-2025|BU - 2|G&A|Abdul Waheed',
  '30-04-2025|BU - 2|G&A|Account Manager',
  '30-04-2025|total',
];

// Build the nested tree from paths
const buildTreeFromPaths = (paths) => {
  const root = {};
  paths.forEach((p) => {
    p.split('|').reduce((branch, key) => {
      branch[key] = branch[key] || {};
      return branch[key];
    }, root);
  });
  return root;
};

// Recursively flatten tree into header rows with colSpan and rowSpan
const buildHeaderRows = (tree, depth = 0, maxDepth = 0, path = [], rows = []) => {
  rows[depth] = rows[depth] || [];

  Object.entries(tree).forEach(([key, value]) => {
    const isLeaf = Object.keys(value).length === 0;
    const colSpan = isLeaf ? 1 : countLeaves(value);
    const rowSpan = isLeaf ? maxDepth - depth : 1;

    rows[depth].push({
      label: formatLabelForCell(key),
      colSpan,
      rowSpan,
      fullPath: [...path, key].join('|'),
    });

    buildHeaderRows(value, depth + 1, maxDepth, [...path, key], rows);
  });

  return rows;
};

const countLeaves = (node) => {
  if (Object.keys(node).length === 0) return 1;
  return Object.values(node).reduce((sum, child) => sum + countLeaves(child), 0);
};

const formatLabelForCell = (key) => {
  const m = moment(key, 'DD-MM-YYYY');
  if (m.isValid()) return m.format('MMMM YYYY');
  return key;
};

// Generate header rows
const tree = buildTreeFromPaths(leafPaths);
const maxDepth = Math.max(...leafPaths.map((p) => p.split('|').length));
const headerRows = buildHeaderRows(tree, 0, maxDepth);

// Create XLSX worksheet and merge info
const ws = {};
const merges = [];

headerRows.forEach((row, rowIndex) => {
  row.forEach((cell, colIndex) => {
    const cellRef = XLSX.utils.encode_cell({ c: colIndex, r: rowIndex });
    ws[cellRef] = { v: cell.label };

    if (cell.colSpan > 1 || cell.rowSpan > 1) {
      merges.push({
        s: { c: colIndex, r: rowIndex },
        e: { c: colIndex + cell.colSpan - 1, r: rowIndex + cell.rowSpan - 1 },
      });
    }
  });
});

ws['!merges'] = merges;
ws['!ref'] = XLSX.utils.encode_range({ s: { r: 0, c: 0 }, e: { r: headerRows.length, c: 100 } });

const wb = XLSX.utils.book_new();
XLSX.utils.book_append_sheet(wb, ws, 'Balance Sheet');
XLSX.writeFile(wb, 'balance_sheet_header_demo.xlsx');
