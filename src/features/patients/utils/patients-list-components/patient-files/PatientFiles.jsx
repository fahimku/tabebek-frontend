import { Tooltip, Typography } from '@mui/material';
import React from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import PatientFilesAction from './PatientFilesAction';

const PatientFiles = ({
  fileType,
  loading,
  filters,
  totalRows,
  tableData,
  handlePageChange,
  handlePerRowsChange,
  fetchList,
}) => {
  const navigate = useNavigate();
  const tableColums = [
    {
      name: 'Patient',
      sortable: false,
      omit: false,
      width: '30%',
      cell: (row) => {
        const mrn = fileType === 'temporaryFile' ? row?.patient_temp_mrn : row?.patient_mrn;
        return (
          <Typography
            sx={{
              ':hover': {
                color: (t) => t.palette.primary.main,
                cursor: 'pointer',
              },
            }}
            onClick={() => navigate(`update/${row?.id}`)}
          >
            <Tooltip placement="left" title={`${mrn} - ${row?.name || ''}`}>
              <span>{`${mrn} - ${row?.name || ''}`}</span>
            </Tooltip>
          </Typography>
        );
      },
      selector: (row) => row?.name,
    },
    {
      name: 'Gender',
      sortable: false,
      omit: false,
      selector: (row) => row?.gender,
    },
    {
      name: 'Phone',
      sortable: false,
      omit: false,
      selector: (row) => row?.phone,
    },
    {
      name: 'Nationality',
      sortable: false,
      omit: false,
      selector: (row) => row?.nationality,
    },
    {
      name: 'Date Of Birth',
      sortable: false,
      omit: false,
      selector: (row) => row?.date_of_birth,
    },
    {
      name: 'Action',
      sortable: false,
      omit: false,
      cell: (row) => <PatientFilesAction size="small" row={row} fetchList={fetchList} />,
    },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={tableData}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="600px"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default PatientFiles;

// {patientsList?.total_rows !== 0 ? (
//     <>
//       <MuiTable headlist={patientTableHeadList}>
//         {patientsList?.data?.map((item, index) => {
//           const mrn = fileType === 'temporaryFile' ? item?.patient_temp_mrn : item?.patient_mrn;
//           return (
//             <TableRow hover key={item?.id}>
//               <TableCell
//                 sx={{
//                   ':hover': {
//                     color: (t) => t.palette.primary.main,
//                     cursor: 'pointer',
//                   },
//                 }}
//                 onClick={() => navigate(`update/${item?.id}`)}
//               >
//                 {`${mrn} - ${item?.name}`}
//               </TableCell>
//               <TableCell>{item?.gender}</TableCell>
//               <TableCell>{item?.phone}</TableCell>
//               <TableCell>{item?.nationality}</TableCell>
//               <TableCell>{item?.date_of_birth}</TableCell>
//               <TableCell align="center">
//                 {patient?.edit && (
//                   <MuiIcon statusImage={<BorderColorIcon onClick={() => navigate(`update/${item?.id}`)} />} />
//                 )}
//                 {patient?.delete && (
//                   <MuiIcon
//                     statusImage={
//                       <DeleteIcon
//                         onClick={() => {
//                           setActionId(item?.id);
//                           setOpenDelete(true);
//                         }}
//                       />
//                     }
//                   />
//                 )}
//               </TableCell>
//             </TableRow>
//           );
//         })}
//       </MuiTable>
//     </>
//   ) : (
//     <NoData
//       value={
//         fileType === 'patinetFile'
//           ? t('patient files')
//           : fileType === 'temporaryFile'
//           ? t('temporary Files')
//           : t('deletion requests')
//       }
//     />
//   )}
