import React, { useEffect, useRef, useState } from 'react';
import { Button, Grid, IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { DeleteReferral, ReferralList, ViewAppointmentReferral } from 'src/features/clinical/config/ClinicalApi';
import { useForm } from 'react-hook-form';
import DataTable from 'react-data-table-component';
import CustomTablePagination from 'src/features/billing-new/invoices/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import MuiModal from 'src/components/ui/MuiModal';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DeleteIcon from '@mui/icons-material/Delete';
import ReferralForm from './ReferralForm';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import moment from 'moment';
import { handleReqForQoutStatus } from 'src/features/purchases/pages/purchase-orders/request-quotation/components/AddUpdateRequestQuotation';

const Referral = ({ disabledStatus }) => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { SingleAptClinicObj, referralObject } = useSelector((state) => state.ClinicalSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
  }, []);

  const tableColums = [
    {
      name: '#',
      sortable: false,
      selector: (row, index) => `REF - ${row?.code}`,
    },
    {
      name: 'Date',
      sortable: false,
      selector: (row) => (row?.referral_date ? moment(row?.referral_date).format('DD-MM-YYYY') : '-'),
      cell: (row) => (
        <CustomTableCell value={row?.referral_date ? moment(row?.referral_date).format('DD-MM-YYYY') : '-'} />
      ),
    },
    {
      name: 'Referred To Business Unit',
      minWidth: '220px',
      sortable: false,
      selector: (row) => row?.to_business_unit_information?.name || '-',
      cell: (row) => <CustomTableCell value={row?.to_business_unit_information?.name || '-'} />,
    },
    {
      name: 'Practitioner',
      sortable: false,
      minWidth: '180px',
      selector: (row) => row?.to_staff_information?.name || '-',
      cell: (row) => <CustomTableCell value={row?.to_staff_information?.name || '-'} />,
    },
    {
      name: 'Speciality',
      sortable: false,
      minWidth: '200px',
      selector: (row) => row?.speciality_information?.name || '-',
      cell: (row) => <CustomTableCell value={row?.speciality_information?.name || '-'} />,
    },
    {
      name: 'Status',
      sortable: false,
      selector: (row) => handleReqForQoutStatus(row?.status || '-'),
    },
    // {
    //   name: 'Note',
    //   sortable: false,
    //   minWidth: '180px',
    //   selector: (row) => row?.note || '-',
    //   cell: (row) => <CustomTableCell value={row?.note || '-'} />,
    // },
    {
      name: 'Action',
      cell: (row) => <TableAction selectedItem={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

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
      dispatch(ViewAppointmentReferral(selectedItem?.id)).then(() => {
        setShowForm(true);
      });
    };
    // const isDisabled =
    // SingleAptClinicObj?.appt_status_information?.no_edit || SingleAptClinicObj?.clinic_note_status === 'Finalize';

    return (
      <>
        <IconButton disabled={disabledStatus} onClick={(event) => setMenu(event.currentTarget)}>
          <MoreVertIcon />
        </IconButton>

        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            <MenuItem disabled={selectedItem?.status === 'Approved'} onClick={() => handleEdit()}>
              <ListItemIcon>
                <EditIcon fontSize="small" sx={{ fontSize: '1.1rem' }} />
              </ListItemIcon>
              <ListItemText>{t('Edit')}</ListItemText>
            </MenuItem>
            <MenuItem disabled={selectedItem?.status === 'Approved'} onClick={() => handleDelete()}>
              <ListItemIcon>
                <DeleteIcon fontSize="small" sx={{ fontSize: '1.1rem' }} />
              </ListItemIcon>
              <ListItemText>{t('Delete')}</ListItemText>
            </MenuItem>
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
    <>
      {userData.user_settings.allow_referral ? (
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
      ) : (
        <>
          <Typography>You have no permission for referrals.</Typography>
        </>
      )}
    </>
  );
};

export default Referral;
