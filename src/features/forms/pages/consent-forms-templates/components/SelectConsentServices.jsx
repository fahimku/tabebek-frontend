import React, { useEffect, useState } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { Grid, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { SvgIconStyle } from '../../../../../services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import {
  BUServiceClassification,
  BUServiceSubClassification,
  SharedServiceTable,
} from 'src/features/Inventory/pages/services/config/ServicesApi';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTable from 'src/components/ui/MuiTable';
import MuiPagination from 'src/components/form/MuiPagination';
import NoData from 'src/components/ui/NoData';

const SelectConsentServices = ({ handleConsentServices }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { serviceClassificationList, serviceSubClassificationList, sharedServiceTableList } = useSelector(
    (state) => state.ServiceSlice
  );

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [show, setShow] = useState(false);

  const body = {
    classification_id: {},
    sub_classification_id: {},
    search: '',
    start_point: page1,
    limit: rowsPerPage1,
    group_id: '',
  };

  //   useEffect(() => {
  //     dispatch(SharedServiceTable(body));
  //   }, [page1, rowsPerPage1]);

  const handleFilter = (data) => {
    const body = {
      classification_id: data?.classification_id,
      sub_classification_id: data?.sub_classification_id,
      search: data?.search,
      start_point: page1,
      limit: rowsPerPage1,
      group_id: '',
    };
    dispatch(SharedServiceTable(body));
  };
  const handleOpenModal = () => {
    dispatch(SharedServiceTable(body));
    setShow(true);
  };

  return (
    <>
      <MuiSubmitBtn type="button" marginLeft="0" text={t('add_service')} onClick={() => handleOpenModal()} />
      <MuiSideModal
        title="services"
        open={show}
        close={() => {
          reset();
          setShow(false);
        }}
      >
        <Grid container spacing={2} marginTop component="form" noValidate onSubmit={handleSubmit(handleFilter)}>
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="search"
              label={t('search')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="classification_id"
              label={t('classification')}
              control={control}
              list={serviceClassificationList}
              getOptionLabel={(option) => option.name || ''}
              changehandler={(data) => {
                setValue('sub_classification_id', {});
                dispatch(BUServiceSubClassification(data?.id));
              }}
              onOpen={() => {
                if (serviceClassificationList?.length === 0) {
                  dispatch(BUServiceClassification());
                }
              }}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="sub_classification_id"
              label={t('sub_classification')}
              control={control}
              list={serviceSubClassificationList}
              getOptionLabel={(option) => option.name || ''}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiSubmitBtn type="buttonn" text={t('filters')} />
          </Grid>
          <Grid item xs={12}>
            {sharedServiceTableList?.total_rows !== 0 ? (
              <>
                <MuiTable headlist={Titles}>
                  {sharedServiceTableList?.data?.map((item) => (
                    <TableRow key={item?.id}>
                      <TableCell>{item?.service_code}</TableCell>
                      <TableCell>{item?.service_description_english}</TableCell>
                      <TableCell>{item?.price}</TableCell>
                      <TableCell>{item?.net_amount}</TableCell>
                      <TableCell align="center">
                        <AddBoxIcon
                          sx={SvgIconStyle}
                          onClick={() => {
                            handleConsentServices(item, 'add');
                          }}
                        />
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
                  count={sharedServiceTableList?.total_rows}
                />
              </>
            ) : (
              <NoData value={t('services')} />
            )}
          </Grid>
        </Grid>
      </MuiSideModal>
    </>
  );
};

export default SelectConsentServices;

const Titles = ['code', 'description', 'price', 'net_amount', 'action'];
