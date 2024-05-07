import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, Grid, IconButton, MenuItem, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleChangeDocument, handleClinicalReset, handleSoapNote } from 'src/features/clinical/config/ClinicalSlice';
import {
  DeleteClinicDocument,
  DeleteReferral,
  GetClinicDocument,
  ReferralList,
  UploadClinicDocument,
  ViewAppointmentReferral,
} from 'src/features/clinical/config/ClinicalApi';
import { Controller, useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import MuiModal from 'src/components/ui/MuiModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import SystemUpdateAltIcon from '@mui/icons-material/SystemUpdateAlt';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { DownloadImageLink } from 'src/constants/helper';
import ReferralForm from './ReferralForm';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { set_fs } from 'xlsx';
import moment from 'moment';

const Referral = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { SingleAptClinicObj, referralObject } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [customerDoc, setCustomerDoc] = useState(null);
  const [titleDocument, setTitleDocument] = useState('');
  const [recordID, setRecordID] = useState('');
  const { control, reset, watch } = useForm({});

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
  }, []);
  console.log(watch('document'), 'isril');

  const tableColums = [
    {
      name: 'Patient',
      sortable: false,
      minWidth: '200px',
      selector: (row) =>
        `${row?.patient_information?.patient_mrn} - ${row?.patient_information?.first_name} ${row?.patient_information?.middle_name} ${row?.patient_information?.family_name}` ||
        '-',
    },
    {
      name: 'Speciality ',
      sortable: false,
      minWidth: '200px',
      selector: (row) => row?.speciality_information?.name || '-',
    },
    {
      name: 'Sub Speciality',
      sortable: false,
      minWidth: '200px',
      selector: (row) => row?.sub_speciality_information?.name || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      minWidth: '180px',
      selector: (row) => row?.to_staff_information?.name || '-',
    },
    {
      name: 'Referred To Business Unit',
      minWidth: '220px',
      sortable: false,
      selector: (row) => row?.to_business_unit_information?.name || '-',
    },
    {
      name: 'Status',
      sortable: false,
      selector: (row) => row?.status || '-',
    },
    {
      name: 'Note',
      sortable: false,
      minWidth: '180px',
      selector: (row) => row?.note || '-',
    },
    {
      name: 'Action',
      cell: (row) => <TableAction selectedItem={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  const TableAction = ({ selectedItem }) => {
    const [menu, setMenu] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);

    useEffect(() => {
      if (isConfirm) {
        dispatch(DeleteReferral(selectedItem.id))
          .unwrap()
          .then((data) => {
            if (data.status === 200) {
              setIsConfirm(false);
              setOpenDelete(false);
              dispatch(ReferralList(aptId));
            }
          });
      }
    }, [isConfirm]);

    const handleDelete = () => {
      setOpenDelete(true);
      setMenu(null);
    };

    const handleEdit = () => {
      dispatch(ViewAppointmentReferral(selectedItem.id)).then(() => {
        setShowForm(true);
      });
    };

    return (
      <>
        <IconButton disabled={disabledStatus} onClick={(event) => setMenu(event.currentTarget)}>
          <MoreVertIcon />
        </IconButton>

        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
            <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>
          </DropDown>
        )}

        {openDelete && (
          <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
            <Typography align="center">{t('delete_confirmation_msg')}</Typography>
          </MuiModal>
        )}
      </>
    );
  };

  useEffect(() => {
    dispatch(ReferralList(aptId));
  }, []);

  return (
    <Grid container spacing={2}>
      {showForm ? (
        <Grid item xs={12}>
          <ReferralForm {...{ ReferralList, aptId, setShowForm }} />
        </Grid>
      ) : (
        <>
          <Grid item xs={12} display={'flex'}>
            <Button
              size="small"
              disabled={disabledStatus}
              text="Referral"
              variant="outlined"
              width="6rem"
              type="button"
              startIcon={<AddIcon />}
              onClick={() => setShowForm(true)}
              sx={{ textTransform: 'capitalize', marginLeft: 'auto' }}
            >
              Referral
            </Button>
          </Grid>
          <Grid item xs={12}>
            <DataTable
              title={''}
              columns={tableColums}
              data={referralObject?.referralList}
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
          </Grid>
        </>
      )}
    </Grid>
  );
};

export default Referral;
