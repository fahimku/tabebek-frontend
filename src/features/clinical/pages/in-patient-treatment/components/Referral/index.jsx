import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, Grid, IconButton, MenuItem, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { handleChangeDocument, handleClinicalReset, handleSoapNote } from 'src/features/clinical/config/ClinicalSlice';
import {
  DeleteClinicDocument,
  GetClinicDocument,
  UploadClinicDocument,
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
    // dispatch(handleClinicalReset());
    // if (title) {
    //   return;
    // }
    // setLoading(true);
    dispatch(GetClinicDocument(aptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        }
      });
  }, []);
  console.log(watch('document'), 'isril');

  const handleChange = (newValue, type) => {
    setIsDraft(true);
    dispatch(
      handleChangeDocument({
        value: newValue,
        type,
      })
    );
  };

  const columns = [
    {
      name: 'Title',
      sortable: false,
      selector: (row) => row?.title || '',
    },
    {
      name: 'Document',
      sortable: false,
      cell: (row) => <>hlo</>,
      allowOverflow: true,
      button: true,
    },

    {
      name: 'Action',
      cell: (row) => <TableAction selectedItem={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  const TableAction = ({ selectedItem, index, fetchList }) => {
    const [menu, setMenu] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);

    useEffect(() => {
      if (isConfirm) {
        dispatch(DeleteClinicDocument(selectedItem.id))
          .unwrap()
          .then((data) => {
            if (data.status === 200) {
              setIsConfirm(false);
              setOpenDelete(false);
              dispatch(GetClinicDocument(aptId));
            }
          });
      }
    }, [isConfirm]);

    const handleClone = () => {
      dispatch(handlePackageClone(selectedItem?.id));
      navigate(`/services/packages/list/create`);
      setMenu(null);
    };

    const handleDelete = () => {
      setOpenDelete(true);
      setMenu(null);
    };

    const handleEdit = () => {
      setMenu(null);
      setCustomerDoc(selectedItem.document);
      setTitleDocument(selectedItem.title);
      setRecordID(selectedItem.id);
      // console.log('title', selectedItem.document);
      // const arr = selectedItem.document.split('/');
      // document.querySelector('input[type="file"]').value = ;
    };

    return (
      <>
        <IconButton onClick={(event) => setMenu(event.currentTarget)}>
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

  return (
    <Grid container spacing={2}>
      {showForm ? (
        <Grid item xs={12}>
          <ReferralForm />
        </Grid>
      ) : (
        <>
          <Grid item xs={12} display={'flex'}>
            <MuiSubmitBtn
              disabled={disabledStatus}
              text="Referral"
              variant="outlined"
              width="6rem"
              type="button"
              marginLeft="auto"
              startIcon={<AddIcon />}
              onClick={() => setShowForm(true)}
            />
          </Grid>
          <Grid item xs={12}>
            <DataTable
              title={''}
              columns={columns}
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
