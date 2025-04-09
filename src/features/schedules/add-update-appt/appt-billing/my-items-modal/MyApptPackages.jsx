import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Grid, IconButton, Typography } from '@mui/material';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';

import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import moment from 'moment';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { ApptStaffPrice, GetApptMyPackages } from '../../config/AddUpdateApptApi';
import { handleApptBulkServices, handleApptData, handleAptFrom, setApptModal } from '../../config/AddUpdateApptSlice';
import MuiModal from 'src/components/ui/MuiModal';
import { handleMyPkgStatus } from './MyApptServices';
import { useNavigate } from 'react-router-dom';

const isExpiredPkg = (row) => {
  if (row?.expiry_date) {
    const now = moment();
    const endOfExpiryDate = moment(row?.expiry_date).endOf('day');
    return endOfExpiryDate.isBefore(now);
  } else {
    return false;
  }
};

const InnerPackageServices = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { singleApptData } = useSelector((state) => state.AddUpdateApptSlice);

  const [selectedService, setSelectedService] = useState(null);
  const [cOpen, setCOpen] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const MyPkgStatus = ({ row }) => {
    var grandAmt = Number(row?.net_amount); // cash service order net amt
    var sumTotal = Number(row?.paid_amount); // cash so receipt + advance
    var newStatus =
      sumTotal === 0 ? 'Unpaid' : sumTotal < grandAmt ? 'Partially Paid' : sumTotal >= grandAmt ? 'Paid' : '';
    // return 'need to work';
    return <CustomTableCell value={handleMyPkgStatus(newStatus)} />;
  };

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        handleApptBulkServices({
          check: 'addBulkService',
          item: selectedService,
        })
      );
      setCOpen(false);
      setIsConfirm(false);
    }
  }, [isConfirm]);

  const handleAdd = (item) => {
    if (singleApptData?.staff_id?.id !== item?.service_information?.staff_id) {
      const body = {
        type: item?.service_information?.type,
        service_package_id: item?.service_information?.service_package_id,
        staff_id: singleApptData?.staff_id?.id,
      };
      dispatch(ApptStaffPrice(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (item?.service_information?.price !== data?.data?.price) {
              setCOpen(true);
              setSelectedService(item);
            } else {
              setSelectedService(item);
              setIsConfirm(true);
            }
          }
        });
    } else {
      setSelectedService(item);
      setIsConfirm(true);
    }
  };

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      grow: '0',
      selector: (row) => (row?.bill_type === 'Insurance' ? row?.code || '' : `SER - ${row?.code || ''}`),
    },
    {
      name: t('desc'),
      sortable: false,
      grow: '3',
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('qty'),
      sortable: false,
      selector: (row) => row?.unallocate_qty || 0,
    },
    {
      name: t('practitioner'),
      sortable: false,
      grow: '3',
      cell: (row) => <CustomTableCell value={row?.practitioners?.map((i) => i?.staff_information?.name)?.toString()} />,
      selector: (row) => row?.practitioners?.map((i) => i?.staff_information?.name)?.toString() || 0,
    },
    {
      name: t('date'),
      sortable: false,
      cell: (row) => <CustomTableCell value={moment(row?.create_date).format('DD-MM-YYYY')} />,
      selector: (row) => moment(row?.create_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: t('Expiry Date'),
      sortable: false,
      cell: (row) => {
        var dValue = row?.expiry_date ? (
          <Box className={isExpiredPkg(row) ? 'blinking styledLink' : 'styledLink'}>
            {moment(row?.expiry_date).format('DD-MM-YYYY')}
          </Box>
        ) : (
          'N/A'
        );
        return <CustomTableCell value={dValue} />;
      },
      selector: (row) => moment(row?.expiry_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: t('status'),
      sortable: false,
      grow: '3',
      cell: (row) => <MyPkgStatus row={row} />,
      selector: (row) => handleMyPkgStatus(row?.service_order_information?.paid_status),
    },
    {
      name: t('action'),
      cell: (row, index) => (
        <IconButton
          disabled={isExpiredPkg(row)}
          // disabled={
          //   row?.service_information?.quantity <= 0 ||
          //   row?.service_order_information?.specialty_id !== singleApptData?.specialty_id?.id
          // }
          onClick={() => handleAdd(row)}
        >
          <AddBoxIcon />
        </IconButton>
      ),
      allowOverflow: true,
      button: true,
    },
  ];
  return (
    <>
      <Box
        sx={{
          margin: '1rem',
          border: (t) => `1px solid ${t.palette.grey[300]}`,
          borderRadius: '10px',
        }}
      >
        <DataTable
          title=""
          columns={tableColums}
          data={selectedItem?.services || []}
          direction="auto"
          responsive
          subHeaderAlign="right"
          fixedHeader
          highlightOnHover
          pointerOnHover
          dense
          customStyles={customStyles}
        />
      </Box>
      {cOpen && (
        <MuiModal open={cOpen} text1="No" text2="Yes" close={() => setCOpen(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('there_is_diff_in_price_for_this_ser_or_pkg')}</Typography>
          <Typography align="center">{t('you_want_to_proceed')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

const MyApptPackages = ({ close }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const navigate = useNavigate();
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { singleApptData } = useSelector((state) => state.AddUpdateApptSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buID = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  const [list, setList] = useState([]);

  const body = {
    patient_id: singleApptData?.patient_id || '',
    invoice_number: '',
    start_date: '',
    end_date: '',
    so_number: '',
    bill_type: '',
    credit_id: '',
    insurance_id: '',
    business_unit_id: buID,
    staff_id: singleApptData?.staff_id?.id || '',
    speciality_id: singleApptData?.speciality_information?.id || '',
  };

  const fetchList = () => {
    dispatch(GetApptMyPackages(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const filterList = data?.data?.filter((i) => i?.unallocate_qty > 0);
          setList(filterList);
          setValue('search', '');
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const tableColums = [
    {
      name: t('code'),
      sortable: false,
      grow: '0',
      selector: (row) => `PKG - ${row?.code}` || '',
    },
    {
      name: t('desc'),
      sortable: false,
      grow: '3',
      cell: (row) => <CustomTableCell value={row?.english_description} />,
      selector: (row) => row?.english_description || '',
    },
    {
      name: t('qty'),
      sortable: false,
      selector: (row) => row?.unallocate_qty || 0,
    },
    {
      name: t('Order No.'),
      sortable: false,
      cell: (row) => {
        return (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/billing/view-service-order/${row?.service_order_id}`, {
                state: {
                  isView: true,
                  status: 'Approved',
                },
              });
              dispatch(handleAptFrom(''));
              dispatch(
                handleApptData({
                  check: 'reset',
                })
              );
              dispatch(setApptModal(false));
              close();
            }}
          >
            {`SO - ${row?.order_number || ''}`}
          </Box>
        );
      },
      selector: (row) => `SO - ${row?.order_number || ''}` || '-',
    },
    {
      name: t('Bill Type'),
      sortable: false,
      selector: (row) => row?.bill_type || '-',
    },
    {
      name: t('date'),
      sortable: false,
      cell: (row) => <CustomTableCell value={moment(row?.create_date).format('DD-MM-YYYY')} />,
      selector: (row) => moment(row?.create_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: t('Expiry Date'),
      sortable: false,
      cell: (row) => {
        var dValue = row?.expiry_date ? (
          <Box className={isExpiredPkg(row) ? 'blinking styledLink' : 'styledLink'}>
            {moment(row?.expiry_date).format('DD-MM-YYYY')}
          </Box>
        ) : (
          'N/A'
        );
        return <CustomTableCell value={dValue} />;
      },
      selector: (row) => moment(row?.expiry_date).format('DD-MM-YYYY') || '-',
    },
    // {
    //   name: t('status'),
    //   sortable: false,
    //   grow: '3',
    //   cell: (row) => <MyPkgStatus row={row} />,
    //   selector: (row) => handleMyPkgStatus(row?.service_order_information?.paid_status),
    // },
  ];

  const ExpandedComponent = useCallback(({ data }) => <InnerPackageServices selectedItem={data} />, [list]);

  return (
    <>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12}>
          <DataTable
            title=""
            columns={tableColums}
            data={list}
            pagination
            paginationComponent={DataTablePagination}
            direction="auto"
            responsive
            subHeaderAlign="right"
            fixedHeader
            highlightOnHover
            pointerOnHover
            expandableRows
            expandableRowsComponent={ExpandedComponent}
            customStyles={customStyles}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default MyApptPackages;
