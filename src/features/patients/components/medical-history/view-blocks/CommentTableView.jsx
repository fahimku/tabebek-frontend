import React, { useCallback, useEffect, useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box } from '@mui/material';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';

import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useDispatch } from 'react-redux';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
// import SettingsIcon from '@mui/icons-material/Settings';
import moment from 'moment';

import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { getDoctorClinicComment } from 'src/features/clinical/config/ClinicalApi';

const CommentTableView = ({ apptId }) => {
  const dispatch = useDispatch();

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);

  const tableColums = [
    {
      name: 'No.',
      sortable: false,
      omit: false,
      grow: 0,
      selector: (_, index) => index + 1,
    },
    {
      name: 'Comment',
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <Box
          // className="styledLink"
          // onClick={() => {
          //   handleEditComment(row);
          //   setID(row.id);
          // }}
          >
            {row?.comment}
          </Box>
        );
        return (
          <HtmlTooltip title="Edit">
            <CustomTableCell value={iValue} />
          </HtmlTooltip>
        );
      },
      selector: (row) => row?.comment || '-',
    },
    {
      name: 'Create Date',
      sortable: false,
      omit: false,
      cell: (row) => moment(row?.create_date).format('DD-MM-YYYY') || '-',
      selector: (row) => moment(row?.create_date).format('DD-MM-YYYY'),
    },
    {
      name: 'Created By',
      sortable: false,
      omit: false,
      selector: (row) => row?.created_information?.name || '-',
    },
    // {
    //   name: (
    //     <>
    //       <IconButton
    //         onClick={() => {
    //           setOpen(!open);
    //         }}
    //       >
    //         <SettingsIcon />
    //       </IconButton>
    //     </>
    //   ),

    //   allowOverflow: true,
    //   button: true,
    // },
  ];

  const handleCheckboxChange = (columnName) => {
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  const fetchList = useCallback(() => {
    setLoading(true);

    dispatch(getDoctorClinicComment(apptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTableData(data.data);
        } else {
          setLoading(false);
        }
      });
  }, []);

  useEffect(() => {
    fetchList();
  }, []);
  return (
    <>
      <DataTable
        columns={tableColums}
        data={tableData}
        pagination
        paginationComponent={CustomTablePagination}
        direction="auto"
        responsive
        subHeaderAlign="right"
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
      />

      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['No.', 'Comment', 'Create Date', 'Created By']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default CommentTableView;
