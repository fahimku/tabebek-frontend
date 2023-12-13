import React from 'react';
import DataTable from 'react-data-table-component';
import { IconButton, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AddBoxIcon from '@mui/icons-material/AddBox';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import SearchPatientInput from './SearchPatientInput';
import styled from 'styled-components';

const AssignedPatientsTable = ({ data }) => {
  const dispatch = useDispatch();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { invoice_add_service } = roleHasPermissionList;

  const handleAdd = (item) => {
    console.log(item);
    // if (invoice_add_service?.add) {
    //   dispatch(
    //     handleCreateInvTable({
    //       check: 'add',
    //       item,
    //       listType: 'Service',
    //     })
    //   );
    //   dispatch(
    //     handleCreateInvTable({
    //       check: invType,
    //     })
    //   );
    // }
  };

  const tableColums = [
    {
      name: 'Patient',
      sortable: false,
      minWidth: '10rem',
      maxWidth: '20rem',
      cell: (row) => <SearchPatientInput fetchData={(value) => console.log(value)} />,
      selector: (row) => row?.service_code,
    },
    {
      name: 'Desc.',
      sortable: false,
      selector: (row) => 345435,
    },
    {
      name: 'price',
      sortable: false,
      selector: (row) => 456456,
    },
    {
      name: 'Net Amount',
      sortable: false,
      selector: (row) => 456456 || '-',
    },
  ];

  return (
    <>
      <StyledDataTable
        title=""
        columns={tableColums}
        data={data}
        direction="auto"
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

export default AssignedPatientsTable;

// export const customStyles = {
//   header: {
//     style: {
//       display: 'block',
//       overflow: 'scroll',
//       paddingLeft: '0 !important',
//       paddingRight: '0 !important',
//       paddingBottom: '10px !important',
//     },
//   },
//   headRow: {
//     style: {
//       borderTopStyle: 'solid',
//       borderTopWidth: '0px',
//       borderColor: '#fff',
//       backgroundColor: '#F4F6F8',
//       color: '#000',
//       minHeight: '52px',
//       borderRadius: '10px 10px 0 0',
//       fontWeight: '600',
//       fontSize: '14px',
//     },
//     denseStyle: {
//       minHeight: '32px',
//     },
//   },
// };

const StyledDataTable = styled(DataTable)`
  // Add your custom styles here
  && {
    .rdt_Table {
    //   border: 1px solid #ccc;
      border-radius: 10px 10px 0 0;
    }

    .rdt_TableHeader {
      border-bottom: 1px solid #ccc;
      background-color: #f4f6f8;
      font-size: 14px;
      fontWeight: 600;
      color: #000;
    }

    .rdt_TableRow {
      border-bottom: 1px solid #eee;
    }

    .rdt_TableCell {
      border-right: 1px solid #eee;
    }

    .rdt_TableRow:last-child .rdt_TableCell {
      border-right: none;
    }
  }
`;
