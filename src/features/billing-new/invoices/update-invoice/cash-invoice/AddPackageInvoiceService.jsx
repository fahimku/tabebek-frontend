import React from 'react';
import DataTable from 'react-data-table-component';
import { IconButton, Tooltip } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { handleInvoiceStatus, handleInvoiceTable } from 'src/features/billing/config/BillingSlice';
import { LinearIndeterminate, customStyles } from '../invoice-table/InvoiceTable';
import CustomTablePagination from '../../invoice-table/CustomTablePagination';
import { SinglePackageData } from 'src/features/billing/config/BillingApi';
import { isInvoiceType } from 'src/features/billing/utils/UpdateCashInvoice';

const AddPackageInvoiceService = ({
  data,
  filters,
  handlePerRowsChange,
  handlePageChange,
  totalRows,
  loading,
  invType,
}) => {
  const dispatch = useDispatch();
  const { invoiceViewObj } = useSelector((state) => state.BillingSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { invoice_add_package } = roleHasPermissionList;

  const handleAdd = (item) => {
    if (invoice_add_package?.add) {
      const body = {
        patient_id: {
          id: invoiceViewObj?.patient_id,
        },
        bill_type: isInvoiceType(invoiceViewObj?.invoice_type),
        package_id: item.id,
      };

      dispatch(SinglePackageData(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleInvoiceTable({
                check: 'add',
                item,
                listType: 'Package',
              })
            );
            dispatch(handleInvoiceStatus(true));
            dispatch(
              handleInvoiceTable({
                check: invType,
              })
            );
          }
        });
    }
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      fixed: true,
      selector: (row) => row?.package_code,
    },
    {
      name: 'Desc.',
      sortable: false,
      fixed: true,
      selector: (row) => row?.package_description_english,
    },
    {
      name: 'price',
      sortable: false,
      fixed: true,
      selector: (row) => row?.price,
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <Tooltip placement="left" title={invoice_add_package?.add ? 'add' : "you don't have permission"}>
          <IconButton
            onClick={() => handleAdd(row)}
            sx={{
              ':hover': {
                color: (t) => t.palette.primary.main,
              },
            }}
          >
            <AddBoxIcon size="small" row={row} />
          </IconButton>
        </Tooltip>
      ),
      allowOverflow: true,
      button: true,
      fixed: true,
    },
  ];

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={data}
        pagination
        paginationServer
        paginationTotalRows={totalRows}
        paginationComponent={CustomTablePagination}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        progressPending={loading}
        progressComponent={<LinearIndeterminate />}
    //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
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

export default AddPackageInvoiceService;

// const index = invoiceViewObj?.services?.findIndex((o) => o?.service_code === item?.service_code);
// if (index === -1) {
//   dispatch(SinglePackageData(body))
//     .unwrap()
//     .then(({ data }) => {
//       if (data?.success) {
//         data?.data?.map((item) => {
//           const objFormat = {
//             id: '',
//             newId: item?.id,
//             service_id: item?.id,
//             package_id: '',
//             service_type: 'Service',
//             service_code: item?.service_code,
//             other_code: item?.other_code,
//             service_description_english: item?.service_description_english,
//             service_description_arabic: item?.service_description_arabic,
//             service_type: item?.service_type,
//             classification: item?.classification,
//             price: item?.price,
//             quantity: item?.quantity,
//             gross_amount: 0,
//             approved_qty: 0,
//             approved_unit_price: 0,
//             approved_gross_price: 0,
//             discount: item?.discount,
//             max_discount: item?.max_discount,
//             discount_amount: item?.discount_amount,
//             before_vat_amt: 0,
//             deductible_co_insurance_amount: 0,
//             deductible_credit_insurance_amount: 0,
//             tax: item?.tax,
//             vat_amount: item?.vat_amount,
//             net_amount: item?.net_amount,
//             no_of_session: item?.no_of_session,
//             service_duration: item?.service_duration,
//             invoice_type: item?.invoice_type,
//             dummyDiscAmt: item?.discount_amount,
//             dummyDisc: item?.discount,
//           };
//           dispatch(
//             handleInvoiceTable({
//               check: 'add',
//               newItem: objFormat,
//               listType: 'Service',
//             })
//           );
//         });
//       }
//     });
//     dispatch(
//       handleInvActivityLogs({
//         id: `add_item_${item?.package_code}`,
//         newLog: `New package ${item?.package_code} added.`,
//       })
//     );
// }
//  else {
//   dispatch(
//     handleInvoiceTable({
//       check: 'qty',
//       index,
//       newValue: invoiceViewObj?.services[index]?.quantity + 1,
//     })
//   );
//   dispatch(
//     handleInvActivityLogs({
//       id: `update_item_${item?.package_code}`,
//       newLog: `service ${item?.package_code} Updated. qty changed from ${
//         logPurposeObj?.services[index]?.quantity
//       } to ${invoiceViewObj?.services[index]?.quantity + 1}`,
//     })
//   );
// }
