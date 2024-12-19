import React, { useCallback, useEffect, useState } from 'react';
import { Grid } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useRef } from 'react';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AddIcon from '@mui/icons-material/Add';
import { useLocation } from 'react-router-dom';
import { handlePatientComment } from 'src/features/patients/config/PatientSlice';
import CommentTable from './CommentTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import moment from 'moment';
import { getDoctorClinicComment } from 'src/features/clinical/config/ClinicalApi';

const today = moment(new Date()).format('DD-MM-YYYY');

const CommentList = ({ setID, ID, disabledStatus }) => {
  const dispatch = useDispatch();

  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];

  const { control, watch, setValue, reset } = useForm({
    defaultValues: {
      start_date: new Date(),
      end_date: new Date(),
      created_by_id: '',
      updated_by_id: '',
    },
  });

  const [loading, setLoading] = useState(false);

  const [isShow, setIsShow] = useState(true);
  const [isClear, setIsClear] = useState(false);

  // const body = {
  //   start_point: 0,
  //   limit: rowsPerPage,
  //   patient_id: singlePatientView?.id || id,
  //   updated_by_id: watch('updated_by_id'),
  //   created_by_id: watch('created_by_id'),
  //   start_date: new Date(),
  //   end_date: new Date(),
  // };

  const fetchList = useCallback(() => {
    setLoading(true);

    dispatch(getDoctorClinicComment(aptId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
        } else {
          setLoading(false);
        }
      });
  }, []);

  useEffect(() => {
    fetchList();
  }, []);

  const handleReset = () => {
    reset();
    setIsShow(true);
    setIsClear(true);
    fetchList();
  };

  const handleAddComment = () => {
    dispatch(
      handlePatientComment({
        check: 'isAdd',
        newValue: true,
      })
    );
    setID('');
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Comments')}</HeadTitle>
            <Wrapper>
              <MuiSubmitBtn
                text="new"
                type="button"
                width="5rem"
                height="2rem"
                textSize="16px"
                disabled={disabledStatus}
                startIcon={<AddIcon />}
                onClick={() => handleAddComment()}
              />
            </Wrapper>
          </TitleWrapper>
        </Grid>

        <Grid item xs={12}>
          <CommentTable
            setID={setID}
            ID={ID}
            filters=""
            loading={loading}
            fetchList={fetchList}
            disabledStatus={disabledStatus}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default CommentList;
