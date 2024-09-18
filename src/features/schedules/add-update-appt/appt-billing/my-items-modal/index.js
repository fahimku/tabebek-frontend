import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Grid, IconButton, Typography } from '@mui/material';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import moment from 'moment';
import MuiChip from 'src/components/form/MuiChip';
import MuiModal from 'src/components/ui/MuiModal';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { ApptStaffPrice, GetBulkAptsServices } from '../../config/AddUpdateApptApi';
import { handleApptBulkServices } from '../../config/AddUpdateApptSlice';

export const handleMyPkgStatus = (status) => {
  var color = '';
  var bgColor = '';
  if (status === 'Paid') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }

  return <>{status ? <MuiChip color={color} bgColor={bgColor} label={status} /> : ''}</>;
};

const BulkServicesModal = ({ open, close }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { control, setValue, watch } = useForm({
    defaultValues: {
      search: '',
    },
  });
  const { bulkAptsServicesList, apptModalDetails } = useSelector((state) => state.AddUpdateApptSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buID = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.id;

  const [list, setList] = useState([]);
  const [cOpen, setCOpen] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const body = {
    start_point: 0,
    limit: 100000,
    patient_id: apptModalDetails?.patient_id?.id || '',
    approval_number: '',
    invoice_number: '',
    start_date: '',
    end_date: '',
    receipt_number: '',
    service_order_number: '',
    so_number: '',
    bill_type: '',
    credit_id: '',
    insurance_id: '',
    invoice_number: '',
    business_unit_id: buID,
  };

  const fetchList = () => {
    dispatch(GetBulkAptsServices(body))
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

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        handleApptBulkServices({
          check: 'addBulkService',
          item: selectedItem,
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
              setSelectedItem(item);
            } else {
              setSelectedItem(item);
              setIsConfirm(true);
            }
          }
        });
    } else {
      setSelectedItem(item);
      setIsConfirm(true);
    }
  };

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
      selector: (row) => `SER - ${row?.service_information?.code}` || '',
    },
    {
      name: t('desc'),
      sortable: false,
      grow: '3',
      cell: (row) => <CustomTableCell value={row?.service_information?.english_description} />,
      selector: (row) => row?.service_information?.english_description || '',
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

  const handleSearch = useCallback(
    (newValue) => {
      var filterList = bulkAptsServicesList
        ?.filter((item) => {
          if (newValue === '') {
            return item;
          } else if (
            item?.service_information?.code?.toString()?.toLowerCase().includes(newValue?.toString()?.toLowerCase())
          ) {
            return item;
          } else if (
            item?.service_information?.english_description
              ?.toString()
              ?.toLowerCase()
              .includes(newValue?.toString()?.toLowerCase())
          ) {
            return item;
          }
        })
        .map((i) => i);
      setList(filterList);
    },
    [list]
  );

  const filters = (
    <Grid container spacing={2} marginTop component="form" noValidate>
      <Grid item xs={12}>
        <MuiTextField
          name="search"
          label={t('search')}
          changehandler={(newValue) => handleSearch(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </Grid>
  );

  return (
    <>
      <MuiSideModal open={open} close={close} title={t('services_packages')} width={40}>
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
          customStyles={customStyles}
        />
      </MuiSideModal>
      {cOpen && (
        <MuiModal open={cOpen} text1="No" text2="Yes" close={() => setCOpen(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('there_is_diff_in_price_for_this_ser_or_pkg')}</Typography>
          <Typography align="center">{t('you_want_to_proceed')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default BulkServicesModal;
