import React, { useEffect, useRef } from 'react';
import ConsentServicesForm from './AssignServicesForm';
import { Box, Grid } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { handleConsentJson } from '../../../config/ConsentFormsSlice';
import { useParams } from 'react-router-dom';
import { AddUpdateConsentServices, ViewConsentServices } from '../../../config/ConsentFormsApi';

const AssignServices = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const dataRef = useRef(false);
  const { consentServiceJson, singleConsentData } = useSelector((state) => state.ConsentFormsSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

  useEffect(() => {
    if (dataRef.current) return;
    dataRef.current = true;
    if (singleConsentData?.id || id) {
      dispatch(ViewConsentServices(singleConsentData?.id || id));
    }
  }, []);

  const renderList = (item, index) => {
    var newArr = [];
    logedinBusinessunitList?.map((item) => {
      var index = consentServiceJson?.find((i) => i?.business_unit_id?.id === item?.id);
      newArr.push({
        ...item,
        status: index?.business_unit_id?.id ? true : false,
      });
    });

    return (
      <Box
        key={`${item?.business_unit_id?.id}_${index}`}
        sx={{
          borderBottom: (t) => `1px solid ${t.palette.gray.light}`,
          paddingBottom: '1rem',
          marginBottom: '1rem',
        }}
      >
        <ConsentServicesForm field={item} index={index} buList={newArr} />
      </Box>
    );
  };

  const handleAddItem = () => {
    dispatch(
      handleConsentJson({
        check: 'Add',
      })
    );
  };

  const handleSubmitData = () => {
    var idsArr = consentServiceJson?.map((item) => {
      return {
        business_unit_id: item?.business_unit_id?.id,
        services: item?.services?.map((i) => i?.id),
      };
    });
    const body = {
      consent_form_id: id || singleConsentData?.id,
      serivces: idsArr,
    };

    dispatch(AddUpdateConsentServices(body));
    // .unwrap()
    // .then(({ data }) => {
    //   if (data?.success) {
    //     dispatch(
    //       handleConsentJson({
    //         check: 'reset',
    //       })
    //     );
    //   }
    // });
  };

  const handleReset = () => {
    dispatch(
      handleConsentJson({
        check: 'reset',
      })
    );
  };

  return (
    <>
      {consentServiceJson?.map((item, index) => renderList(item, index))}
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <MuiSubmitBtn
            text="Add item"
            type="button"
            width="6rem"
            marginLeft="0"
            textSize="16px"
            onClick={() => handleAddItem()}
          />
        </Grid>
        {/* <Grid item xs={12} md={6}></Grid> */}
        <Grid item xs={12} display="flex" justifyContent="flex-end">
          <MuiSubmitBtn
            text="Reset"
            disabled={!consentServiceJson[0]?.business_unit_id?.id}
            type="button"
            width="6rem"
            marginLeft="0"
            textSize="16px"
            onClick={() => handleReset()}
          />
          <MuiSubmitBtn
            text="Submit"
            variant="contained"
            disabled={!consentServiceJson[0]?.business_unit_id?.id}
            type="button"
            width="6rem"
            textSize="16px"
            onClick={() => handleSubmitData()}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default AssignServices;
