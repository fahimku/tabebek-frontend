import { Box, IconButton } from '@mui/material';
import { useCallback, useState } from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AssignPackagesModal from './AssignPackagesModal';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { useSelector } from 'react-redux';
import PackagesServiceTable from './PackagesServiceTable';
import { Delete, Settings } from '@mui/icons-material';
import { useDispatch } from 'react-redux';
import { handleAddpackages } from './config/ReferralSettingSlice';
const AssignPackages = () => {
  const dispatch = useDispatch();
  const { selectedpackages } = useSelector((state) => state.ReferralSettingSlice);

  const [open, setOpen] = useState(false);

  const handleDeletePackage = (row) => {
    dispatch(
      handleAddpackages({
        check: 'DELETE',
        newValue: row,
      })
    );
  };

  const tableColumns = [
    {
      name: 'Code',
      sortable: false,
      omit: false,
      selector: (row) => `PKG - ${row?.code || row?.package_information?.code}` || '',
    },
    {
      name: 'Desc.',
      sortable: false,
      omit: false,
      selector: (row) => row?.english_description || row?.package_information?.english_description || '',
    },
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.classification_information?.name || row?.package_information?.classification_information?.name || '',
    },
    {
      name: 'Price',
      sortable: false,
      maxWidth: '10%',
      cell: (row) => row?.price || 0,
      align: 'right',
    },
    {
      name: (
        <IconButton>
          <Settings />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
      cell: (row) => (
        <IconButton onClick={() => handleDeletePackage(row)}>
          <Delete />
        </IconButton>
      ),
    },
  ];

  const ExpandedComponent = useCallback(
    ({ data }) => (
      <PackagesServiceTable selectedItem={data} rowIndex={selectedpackages.findIndex((pkg) => pkg.id === data.id)} />
    ),
    [selectedpackages]
  );
  const tableData = selectedpackages.map((pkg, index) => ({
    ...pkg,
    index, // Add index to each row's data
  }));
  const ExpandedComponentWithIndex = useCallback(
    ({ data }) => (
      <PackagesServiceTable
        selectedItem={data}
        rowIndex={data.index} // Now available directly from data
      />
    ),
    []
  );

  return (
    <Box marginTop={2} marginBottom={1}>
      <MuiSubmitBtn variant="text" type="button" marginLeft="0" text="Assign Packages" onClick={() => setOpen(true)} />
      <Box marginTop={2}>
        <StyledDataTable
          title={''}
          columns={tableColumns}
          data={tableData}
          pagination
          paginationComponent={DataTablePagination}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          expandableRows
          expandableRowsComponent={ExpandedComponentWithIndex}
        />
      </Box>
      <AssignPackagesModal open={open} close={() => setOpen(false)} />
    </Box>
  );
};

export default AssignPackages;
