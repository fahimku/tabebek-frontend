import React, { useCallback, useRef, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, IconButton, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiTable from 'src/components/ui/MuiTable';
import MuiPagination from 'src/components/form/MuiPagination';
import NoData from 'src/components/ui/NoData';
import { BranchServices } from '../../../config/ConsentFormsApi';
import { debounceFunc } from 'src/constants/helper';
import { handleConsentServices } from '../../../config/ConsentFormsSlice';
import DeleteIcon from '@mui/icons-material/Delete';

const ConsentServicesSideModal = ({ buId, index, selectedServices }) => {
  const dispatch = useDispatch();
  const searchRef = useRef();
  const { control, reset, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { branchServicesList } = useSelector((state) => state.ConsentFormsSlice);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [show, setShow] = useState(false);

  const body = {
    business_unit_id: buId,
    search: watch('search'),
    start_point: page1,
    limit: rowsPerPage1,
  };

  const fetchList = () => {
    dispatch(BranchServices(body));
  };

  const handleSearch = useCallback(
    debounceFunc((newValue) => {
      searchRef.current = newValue;
      body.search = searchRef.current;
      return fetchList();
    }, 1000),
    []
  );

  const handlePage1 = (newValue) => {
    setPage1(newValue);
    body.start_point = newValue;
    fetchList();
  };

  const handlerowsPerPage1 = (newValue) => {
    setRowsPerPage1(newValue);
    body.start_point = 0;
    body.limit = newValue;
    fetchList();
  };

  const handleOpenModal = () => {
    dispatch(BranchServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setShow(true);
        }
      });
  };

  const handleAddService = (item) => {
    dispatch(
      handleConsentServices({
        check: 'Add',
        newValue: item,
        index,
      })
    );
  };

  const handleDeleteService = (item) => {
    dispatch(
      handleConsentServices({
        check: 'Del',
        newValue: item,
        index,
      })
    );
  };

  return (
    <>
      <MuiSubmitBtn
        text="Assign Services"
        disabled={!buId}
        type="button"
        width="9rem"
        marginLeft="0"
        textSize="16px"
        onClick={() => handleOpenModal()}
      />
      <MuiSideModal
        title="services"
        open={show}
        close={() => {
          reset();
          setShow(false);
        }}
      >
        <Grid container spacing={2} component="form" noValidate>
          <Grid item xs={12} md={6}>
            <MuiTextField
              innerRef={searchRef}
              name="search"
              label={t('search')}
              changehandler={(newValue) => handleSearch(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            {branchServicesList?.data?.length !== 0 ? (
              <>
                <MuiTable headlist={Titles}>
                  {branchServicesList?.data?.map((item) => {
                    // const index = selectedServices?.findIndex((i) => i?.service_code === item?.service_code);
                    return (
                      <TableRow key={item?.id}>
                        <TableCell>{item?.service_code}</TableCell>
                        <TableCell>{item?.service_description_english}</TableCell>
                        <TableCell align="center">
                          <IconButton onClick={() => handleAddService(item)}>
                            <AddBoxIcon />
                          </IconButton>
                          {/* {index ? (
                            <IconButton onClick={() => handleAddService(item)}>
                              <AddBoxIcon />
                            </IconButton>
                          ) : (
                            <IconButton onClick={() => handleDeleteService(item)}>
                              <DeleteIcon />
                            </IconButton>
                          )} */}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </MuiTable>
                <MuiPagination
                  page={page1}
                  rowsPerPage={rowsPerPage1}
                  setPage={(newValue) => handlePage1(newValue)}
                  setRowsPerPage={(newValue) => handlerowsPerPage1(newValue)}
                  label={t('services_per_page')}
                  count={branchServicesList?.data?.length}
                />
              </>
            ) : (
              <NoData value={t('services')} />
            )}
          </Grid>
        </Grid>
      </MuiSideModal>
    </>
  );
};

export default ConsentServicesSideModal;

const Titles = ['code', 'description', 'action'];

// import React, { useCallback, useRef, useState } from 'react';
// import AddBoxIcon from '@mui/icons-material/AddBox';
// import { Grid, IconButton } from '@mui/material';
// import { t } from 'i18next';
// import { useForm } from 'react-hook-form';
// import { useDispatch, useSelector } from 'react-redux';
// import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
// import MuiSideModal from 'src/components/ui/MuiSideModal';
// import MuiTextField from 'src/components/form/MuiTextField';
// import { BranchServices } from '../../../config/ConsentFormsApi';
// import { debounceFunc } from 'src/constants/helper';
// import { handleConsentServices } from '../../../config/ConsentFormsSlice';
// import DataTable from 'react-data-table-component';
// import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
// import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';

// const ConsentServicesSideModal = ({ buId, index }) => {
//   const dispatch = useDispatch();
//   const searchRef = useRef();
//   const { control, reset, watch } = useForm({
//     defaultValues: {
//       search: '',
//     },
//   });

//   const [show, setShow] = useState(false);
//   const [listDate, setListDate] = useState([]);

//   const body = {
//     business_unit_id: buId,
//     search: watch('search'),
//     start_point: 0,
//     limit: 10,
//   };

//   const fetchList = () => {
//     dispatch(BranchServices(body))
//       .unwrap()
//       .then(({ data }) => {
//         if (data?.success) {
//           setListDate(data?.data);
//         }
//       });
//   };

//   const handleSearch = useCallback(
//     debounceFunc((newValue) => {
//       searchRef.current = newValue;
//       body.search = searchRef.current;
//       return fetchList();
//     }, 1000),
//     []
//   );

//   const handleOpenModal = () => {
//     dispatch(BranchServices(body))
//       .unwrap()
//       .then(({ data }) => {
//         if (data?.success) {
//           setListDate(data?.data);
//           setShow(true);
//         }
//       });
//   };

//   const handleAddService = (item) => {
//     dispatch(
//       handleConsentServices({
//         check: 'Add',
//         newValue: item,
//         index,
//       })
//     );
//   };

//   const tableColums = [
//     {
//       name: 'Code',
//       sortable: false,
//       omit: false,
//       selector: (row) => row?.service_code,
//     },
//     {
//       name: 'Description',
//       sortable: false,
//       omit: false,
//       selector: (row) => row?.service_description_english,
//     },
//   ];

//   const handleRowSelected = useCallback((state) => {
//     console.log(state.selectedRows);
//     dispatch(
//       handleConsentServices({
//         check: 'Add',
//         newValue: item,
//         index,
//       })
//     );
//   }, []);

//   const isSelectedRows = (row) => row?.checkbox_status;

//   return (
//     <>
//       <MuiSubmitBtn
//         text="Assign Services"
//         disabled={!buId}
//         type="button"
//         width="9rem"
//         marginLeft="0"
//         textSize="16px"
//         onClick={() => handleOpenModal()}
//       />
//       <MuiSideModal
//         title="services"
//         open={show}
//         close={() => {
//           reset();
//           setShow(false);
//         }}
//       >
//         <Grid container spacing={2} component="form" noValidate>
//           <Grid item xs={12} md={6}>
//             <MuiTextField
//               innerRef={searchRef}
//               name="search"
//               label={t('search')}
//               changehandler={(newValue) => handleSearch(newValue)}
//               control={control}
//               rules={{
//                 required: false,
//               }}
//             />
//           </Grid>
//           <Grid item xs={12}>
//             <DataTable
//               title={filters}
//               columns={tableColums}
//               data={listDate}
//               pagination
//               paginationComponent={CustomTablePagination}
//               direction="auto"
//               fixedHeaderScrollHeight="600px"
//               responsive
//               subHeaderAlign="right"
//               subHeaderWrap
//               fixedHeader
//               highlightOnHover
//               pointerOnHover
//               onSelectedRowsChange={handleRowSelected}
//               selectableRows
//               selectableRowSelected={isSelectedRows}
//               customStyles={customStyles}
//             />
//           </Grid>
//         </Grid>
//       </MuiSideModal>
//     </>
//   );
// };

// export default ConsentServicesSideModal;
