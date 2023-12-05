import React, { useEffect, useState } from 'react';
import { Grid, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiPagination from '../../../../components/form/MuiPagination';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import VisibilityIcon from '@mui/icons-material/Visibility';
import MuiTable from '../../../../components/ui/MuiTable';
import MuiTextField from '../../../../components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import NoData from '../../../../components/ui/NoData';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import PowerSettingsNewIcon from '@mui/icons-material/PowerSettingsNew';
import MuiIcon from '../../../../components/ui/MuiIcon';
import MuiModal from '../../../../components/ui/MuiModal';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper } from '../../../../services/shared/sharedStyle';
import { ChangeCustomerStatus, DeleteCustomer, GetCustomers } from './config/CustomerApi';
import { ExportFile } from '../../../../services/shared/SharedApi';
import DropDown from '../../../../components/ui/DropDown';
import ImportModal from '../../../../components/ui/ImportModal';
import PermissionsGate from '../../../../routes/permissions/PermissionsGate';

const CustomersMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { customersList } = useSelector((state) => state.CustomerSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { customers } = roleHasPermissionList;
  // console.log(customersList);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [show1, setShow1] = useState(false);
  const [menu1, setMenu1] = useState(null);
  // const [serviceType, setServiceType] = useState("Active");
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const serviceTitles = [
    t('name'),
    t('organization_name'),
    t('customer_code'),
    t('email'),
    t('performa balance'),
    t('invoice balance'),
    t('status'),
    t('action'),
  ];

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
    search: '',
  };

  useEffect(() => {
    dispatch(GetCustomers(body));
    // dispatch(handleServiceClone(null));
  }, [page1, rowsPerPage1]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteCustomer(actionId)).then(() => {
        dispatch(GetCustomers(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleFilter = (data) => {
    body.search = data.search || '';
    dispatch(GetCustomers(body));
  };

  const handleCustomerStatus = (statusId) => {
    dispatch(ChangeCustomerStatus(statusId)).then(() => {
      dispatch(GetCustomers(body));
    });
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('customers')}</HeadTitle>
        <Wrapper>
          {customers?.add && <MuiSubmitBtn text={t('new_customer')} onClick={() => navigate('/customers/create')} />}
          <MuiIcon statusImage={<MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />} />
          <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
            <MenuItem onClick={() => setShow1(true)}>import</MenuItem>
            <MenuItem onClick={() => dispatch(ExportFile('customer'))}>export</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>
      <PermissionsGate access={customers?.view}>
        <Grid container spacing={2} marginBottom component="form" noValidate onSubmit={handleSubmit(handleFilter)}>
          <Grid item xs={6} md={3}>
            <MuiTextField
              name="search"
              label={t('search')}
              placeholder="Code/Name/Org. Name/Email.."
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={2}>
            <MuiSubmitBtn text={t('filter')} />
          </Grid>
        </Grid>
        {customersList?.total_rows !== 0 ? (
          <>
            <MuiTable headlist={serviceTitles}>
              {customersList?.data?.map((item) => (
                <TableRow key={item?.id}>
                  <TableCell
                    sx={{
                      ':hover': {
                        color: (t) => t.palette.primary.main,
                        cursor: 'pointer',
                      },
                    }}
                    onClick={() => navigate(`/customers/update/${item?.main_id}`)}
                  >
                    {item?.name}
                  </TableCell>
                  <TableCell>{item?.organization_name}</TableCell>
                  <TableCell>{item?.customer_code}</TableCell>
                  <TableCell>{item?.primary_email_id}</TableCell>
                  <TableCell>{item?.balance}</TableCell>
                  <TableCell>{item?.overdue}</TableCell>
                  <TableCell
                    sx={{
                      color: (t) => (item?.status === 'Active' ? t.palette.success.light : t.palette.error.main),
                    }}
                  >
                    {item?.status}
                  </TableCell>
                  <TableCell align="center">
                    {customers?.edit && (
                      <MuiIcon
                        statusImage={<BorderColorIcon onClick={() => navigate(`/customers/update/${item?.main_id}`)} />}
                      />
                    )}
                    {customers?.delete && (
                      <MuiIcon
                        statusImage={
                          <DeleteIcon
                            onClick={() => {
                              setActionId(item?.id);
                              setOpenDelete(true);
                            }}
                          />
                        }
                      />
                    )}
                    {customers?.view && (
                      <MuiIcon
                        statusImage={<VisibilityIcon onClick={() => navigate(`/customers/view/${item?.id}`)} />}
                      />
                    )}
                    <MuiIcon statusImage={<PowerSettingsNewIcon onClick={() => handleCustomerStatus(item?.id)} />} />
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t('services_per_page')}
              count={customersList?.total_rows}
            />
          </>
        ) : (
          <NoData value={t('active_services')} />
        )}
      </PermissionsGate>
      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>
      <ImportModal open={show1} close={() => setShow1(false)} name="customers" type="customer" />
    </>
  );
};

export default CustomersMain;

{
  /* <Grid item xs={6} md={2}>
          <MuiTextField
            name="organization_name"
            label={t("organization_name")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="name"
            label={t("name")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="primary_email_id"
            label={t("email_id")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="status"
            label={t("status")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="customer_code"
            label={t("customer_code")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="overdue"
            label={t("overdue")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="balance"
            label={t("balance")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid> */
}
