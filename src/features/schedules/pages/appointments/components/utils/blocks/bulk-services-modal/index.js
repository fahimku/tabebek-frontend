import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Grid, IconButton, Typography } from '@mui/material';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from '../../../../../../../../components/form/MuiTextField';
import { ApptStaffPrice, GetBulkAptsServices } from '../../../../config/AppointmentApi';
import {
  handleAppointmentData,
  handleApptBulkServices,
  handleBillPackageService,
  handleConsentApiCall,
} from '../../../../config/AppointmentSlice';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { toSeconds } from 'src/constants/helper';
import moment from 'moment';
import MuiChip from 'src/components/form/MuiChip';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiModal from 'src/components/ui/MuiModal';
import { toast } from 'react-toastify';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';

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
  const { bulkAptsServicesList, appointmentData } = useSelector((state) => state.AppointmentSlice);

  const [list, setList] = useState([]);
  const [cOpen, setCOpen] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  // console.log(appointmentData);

  const body = {
    start_point: 0,
    limit: 10,
    patient_id: appointmentData?.patient_id?.id || '',
    approval_number: '',
    invoice_number: '',
    start_date: '',
    end_date: '',
    receipt_number: '',
    service_order_number: '',
  };

  const fetchList = () => {
    dispatch(GetBulkAptsServices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const filterList = data?.data?.filter((i) => i?.service_information?.quantity > 0);
          // console.log({ filterList });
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
    if (appointmentData?.staff_id?.id !== item?.service_information?.staff_id) {
      const body = {
        type: item?.service_information?.type,
        service_package_id: item?.service_information?.service_package_id,
        staff_id: appointmentData?.staff_id?.id,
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
    var grandAmt = Number(row?.service_order_information?.grand_total);
    var paidAmt = Number(row?.service_order_information?.paid_total);
    var receiptAmt = Number(row?.service_order_information?.receipt_amount);
    var sumTotal = paidAmt + receiptAmt;
    var newStatus =
      sumTotal === 0 ? 'Unpaid' : sumTotal < grandAmt ? 'Partially Paid' : sumTotal >= grandAmt ? 'Paid' : '';
    return <CustomTableCell value={handleMyPkgStatus(newStatus)} />;
  };

  const tableColums = [
    {
      name: 'Code',
      sortable: false,
      grow: '0',
      selector: (row) => `SER - ${row?.service_information?.code}` || '',
    },
    {
      name: 'Description',
      sortable: false,
      grow: '3',
      cell: (row) => <CustomTableCell value={row?.service_information?.english_description} />,
      selector: (row) => row?.service_information?.english_description || '',
    },
    {
      name: 'Qty',
      sortable: false,
      selector: (row) => row?.service_information?.quantity || 0,
    },
    {
      name: 'Practitioner',
      sortable: false,
      grow: '3',
      cell: (row) => <CustomTableCell value={row?.service_information?.staff_name} />,
      selector: (row) => row?.service_information?.staff_name || 0,
    },
    {
      name: 'Date',
      sortable: false,
      selector: (row) => moment(row?.bulk_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Status',
      sortable: false,
      grow: '3',
      cell: (row) => <MyPkgStatus row={row} />,
      selector: (row) => handleMyPkgStatus(row?.service_order_information?.paid_status),
      // selector: (row) => (row?.service_information?.quantity <= 0 ? 'Completed' : 'Pending'),
    },
    // {
    //   name: 'Consumed Qty',
    //   sortable: false,
    //   selector: (row) => row?.service_information?.quantity || 0,
    // },
    {
      name: 'Action',
      cell: (row, index) => (
        <IconButton
          // disabled={
          //   row?.service_information?.quantity <= 0 ||
          //   row?.service_order_information?.specialty_id !== appointmentData?.specialty_id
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
          label={t('Search')}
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
      <MuiSideModal open={open} close={close} title="services & packages">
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
          <Typography align="center">{t('There is Difference in price for this service / package.')}</Typography>
          <Typography align="center">{t('You want to proceed?')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default BulkServicesModal;
