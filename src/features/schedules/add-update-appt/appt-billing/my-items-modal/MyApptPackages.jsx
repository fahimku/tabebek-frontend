import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Grid, IconButton, Typography } from '@mui/material';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import moment from 'moment';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { ApptStaffPrice, GetApptMyPackages } from '../../config/AddUpdateApptApi';
import { handleMyPkgStatus } from '.';
import { handleApptBulkServices } from '../../config/AddUpdateApptSlice';
import MuiModal from 'src/components/ui/MuiModal';

const InnerPackageServices = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const { apptModalDetails } = useSelector((state) => state.AddUpdateApptSlice);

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
    if (apptModalDetails?.staff_id?.id !== item?.service_information?.staff_id) {
      const body = {
        type: item?.service_information?.type,
        service_package_id: item?.service_information?.service_package_id,
        staff_id: apptModalDetails?.staff_id?.id,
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
      selector: (row) => `SER - ${row?.code}` || '',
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
      selector: (row) => moment(row?.bulk_date).format('DD-MM-YYYY') || '-',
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
          // disabled={
          //   row?.service_information?.quantity <= 0 ||
          //   row?.service_order_information?.specialty_id !== apptModalDetails?.specialty_id?.id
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
          border: (t) => `1px solid ${t.palette.gray.light}`,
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

const MyApptPackages = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { apptModalDetails } = useSelector((state) => state.AddUpdateApptSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buID = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  const [list, setList] = useState([]);

  const body = {
    patient_id: apptModalDetails?.patient_id?.id || '',
    invoice_number: '',
    start_date: '',
    end_date: '',
    so_number: '',
    bill_type: '',
    credit_id: '',
    insurance_id: '',
    business_unit_id: buID,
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

  const MyPkgStatus = ({ row }) => {
    var grandAmt = Number(row?.net_amount); // cash service order net amt
    var sumTotal = Number(row?.paid_amount); // cash so receipt + advance
    var newStatus =
      sumTotal === 0 ? 'Unpaid' : sumTotal < grandAmt ? 'Partially Paid' : sumTotal >= grandAmt ? 'Paid' : '';
    // return 'need to work';
    return <CustomTableCell value={handleMyPkgStatus(newStatus)} />;
  };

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
      name: t('practitioner'),
      sortable: false,
      grow: '3',
      cell: (row) => <CustomTableCell value={row?.practitioners?.map((i) => i?.staff_information?.name)?.toString()} />,
      selector: (row) => row?.practitioners?.map((i) => i?.staff_information?.name)?.toString() || 0,
    },
    {
      name: t('date'),
      sortable: false,
      selector: (row) => moment(row?.bulk_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: t('status'),
      sortable: false,
      grow: '3',
      cell: (row) => <MyPkgStatus row={row} />,
      selector: (row) => handleMyPkgStatus(row?.service_order_information?.paid_status),
    },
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
            paginationComponent={CustomTablePagination}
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
