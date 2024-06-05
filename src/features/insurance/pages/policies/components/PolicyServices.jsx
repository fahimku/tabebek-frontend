import React, { useState } from 'react';
import { Box, Grid, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import NoData from '../../../../../components/ui/NoData';
import DeleteIcon from '@mui/icons-material/Delete';
import { HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import PolicyServicesModal from './utils/PolicyServicesModal';
import MuiTable from '../../../../../components/ui/MuiTable';
import { HandlePolicyServices } from '../config/PolicySlice';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import { PolicyAllServices } from '../config/PolicyApi';
import AddIcon from '@mui/icons-material/Add';

const PolicyServices = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { selectedPolicyServicesList, singlePolicy } = useSelector((state) => state.PolicySlice);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [open, setOpen] = useState(false);

  const body = {
    id: id || singlePolicy?.id,
    obj: {
      classification_id: {},
      sub_classification_id: {},
      search: '',
      start_point: page1,
      limit: rowsPerPage1,
      service_type_id: {},
    },
  };

  return (
    <>
      <TitleWrapper>
        <PolicyServicesModal title="select_services" open={open} close={() => setOpen(false)} />
      </TitleWrapper>
      {/* <Grid
        container
        spacing={2}
        marginBottom
      >
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="search"
            label={t("search")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={2}>
          <MuiTextField
            name="search"
            label={t("corporate_type")}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={2}>
          <MuiSubmitBtn type="button" text={t("filter")} />
        </Grid>
      </Grid> */}
      {selectedPolicyServicesList?.length !== 0 ? (
        <>
          <MuiTable headlist={Titles}>
            {selectedPolicyServicesList?.map((item, index) => (
              <TableRow key={item?.id}>
                <TableCell>{item?.service_code}</TableCell>
                <TableCell>{item?.other_code}</TableCell>
                <TableCell>{item?.service_description_english}</TableCell>
                <TableCell>{item?.service_type}</TableCell>
                <TableCell>{item?.classification}</TableCell>
                <TableCell>{item?.net_amount}</TableCell>
                <TableCell>{item?.discount_amount}</TableCell>
                <TableCell>{item?.discount}</TableCell>
                <TableCell>Yes</TableCell>
                <TableCell align="center">
                  <MuiIcon
                    statusImage={
                      <DeleteIcon
                        onClick={() => {
                          dispatch(
                            HandlePolicyServices({
                              check: 'delete',
                              actionId: item?.id,
                            })
                          );
                        }}
                      />
                    }
                  />
                </TableCell>
              </TableRow>
            ))}
          </MuiTable>
          {/* <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t("services_per_page")}
              count={selectedPolicyServicesList?.length}
            /> */}
        </>
      ) : (
        <NoData value={t('active_insurance_services')} />
      )}
      <Box pt={1}>
        <MuiSubmitBtn
          variant="outlined"
          textSize="1rem"
          marginLeft="0px"
          width="7rem"
          type="button"
          startIcon={<AddIcon />}
          text={t('Item')}
          onClick={() => {
            if (id || singlePolicy?.id) {
              dispatch(PolicyAllServices(body));
            }
            setOpen(true);
          }}
        />
      </Box>
    </>
  );
};

export default PolicyServices;

const Titles = [
  'service_code',
  'other_code',
  'service_description',
  'service_type',
  'classification',
  'price',
  'discount_amount',
  'discoun%',
  'approval',
  'action',
];
