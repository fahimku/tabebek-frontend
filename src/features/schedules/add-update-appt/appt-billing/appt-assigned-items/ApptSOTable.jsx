import React, { useState } from 'react';
import { Box, IconButton } from '@mui/material';
import { useSelector } from 'react-redux';
import { StyledDataTable, tableInputStyle } from 'src/services/shared/sharedStyle';
import { getFixedAmount } from 'src/constants/helper';
import { t } from 'i18next';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import ServiceOrderDeleteReasonModal from 'src/features/billing-new/service-orders/service-order-table/ServiceOrderDeleteReasonModal';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleServiceOrderStatus } from 'src/features/billing-new/service-orders/config/ServiceOrderSlice';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { handleApptData, handleAptFrom, setApptModal } from '../../config/AddUpdateApptSlice';

const ApptSOTable = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { apptSoList } = useSelector((state) => state.AddUpdateApptSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;

  const [show, setShow] = useState(false);

  // console.log(apptSoList, 'apptSoList');

  const DelteFunc = ({ row }) => {
    const isDelete = row?.status === 'Draft' && roleHasPermissionList?.billing_service_order?.delete;
    return (
      <>
        <IconButton disabled={!isDelete} onClick={() => setShow(true)}>
          <DeleteIcon fontSize="small" />
        </IconButton>
        <ServiceOrderDeleteReasonModal
          selectedId={row?.id}
          setAnchorEl={() => null}
          open={show}
          close={setShow}
          isAppt={true}
        />
      </>
    );
  };

  const handleNavigate = (row) => {
    dispatch(handleServiceOrderStatus(false));
    if (billing_service_order?.edit && row?.status === 'Draft') {
      navigate(`/billing/update-service-order/${row?.id}`, {
        state: {
          isView: false,
          status: row?.status,
          billType: row?.bill_type,
        },
      });
    }
    if (billing_service_order?.view && row?.status !== 'Draft') {
      navigate(`/billing/view-service-order/${row?.id}`, {
        state: {
          isView: true,
          status: row?.status,
        },
      });
    }
    dispatch(handleAptFrom(''));
    dispatch(
      handleApptData({
        check: 'reset',
      })
    );
    dispatch(setApptModal(false));
  };

  const tableColums = [
    {
      name: t('#'),
      sortable: false,
      cell: (row) => {
        var str = row?.order_number ? `Order - ${row?.order_number}` : `DRFT - ${row?.draft_number}` || '-';
        return billing_service_order?.edit || billing_service_order?.view ? (
          <Box className="styledLink" onClick={() => handleNavigate(row)}>
            {str}
          </Box>
        ) : (
          str
        );
      },
      // selector: (row) => (row?.order_number ? `SO - ${row?.order_number}` : `SO - ${row?.draft_number}`),
    },
    {
      name: t('Net Amt.'),
      sortable: false,
      selector: (row) => getFixedAmount(row?.net_amount) || 0,
    },
    {
      name: t('Receipt Amt.'),
      sortable: false,
      selector: (row) => getFixedAmount(row?.receipt_amount) || 0,
    },
    {
      name: t('Due Amt.'),
      sortable: false,
      selector: (row) => getFixedAmount(row?.pending_amount) || 0,
    },
    {
      name: t('status'),
      sortable: false,
      cell: (row) => handleStatus(row?.status) || '',
    },
    {
      name: '',
      cell: (row) => <DelteFunc row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  // const ExpandedComponent = ({ data }) => <InnerPackageServices selectedItem={data} />;

  return (
    <>
      <Box sx={tableInputStyle}>
        <StyledDataTable
          title=""
          columns={tableColums}
          data={apptSoList}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          // expandableRows
          // expandableRowDisabled={(row) => (row.services?.length > 0 ? false : true)}
          // expandableRowsComponent={ExpandedComponent}
        />
      </Box>
    </>
  );
};

export default ApptSOTable;

// const InnerPackageServices = ({ selectedItem }) => {
//   const { apptModalDetails } = useSelector((state) => state.AddUpdateApptSlice);
//   const tableColums = [
//     {
//       name: t('code'),
//       sortable: false,
//       selector: (row) => `SER - ${row?.code}` || '',
//     },
//     {
//       name: t('qty'),
//       sortable: false,
//       selector: (row) => row?.quantity || '',
//     },
//     {
//       name: t('desc'),
//       sortable: false,
//       selector: (row) => row?.english_description || '',
//     },
//     {
//       name: t('price'),
//       sortable: false,
//       selector: (row) => row?.price || 0,
//     },
//     {
//       name: t('net_amt'),
//       sortable: false,
//       selector: (row) => getFixedAmount(row?.net_amount),
//     },
//     {
//       name: t('status'),
//       omit: apptModalDetails?.patient_type === 'Insurance' ? false : true,
//       sortable: false,
//       selector: (row) => row?.net_amount || 0,
//     },
//   ];
//   return (
//     <>
//       <DataTable
//         title=""
//         columns={tableColums}
//         data={selectedItem?.services}
//         direction="auto"
//         responsive
//         subHeaderAlign="right"
//         fixedHeader
//         highlightOnHover
//         pointerOnHover
//         dense
//       />
//     </>
//   );
// };
