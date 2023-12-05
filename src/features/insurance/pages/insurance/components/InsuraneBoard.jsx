import { Box } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { InsuranceBoardcard, InsuranceBoardNumber, InsuranceBoardTitle, InsuranceBoardWrapper } from '../../../styles';
import { InsuranceDashboardApi } from '../config/InsuranceApi';

const InsuraneBoard = () => {
  const dispatch = useDispatch();
  const { insuranceDashboardObj } = useSelector((state) => state.InsuranceSlice);
  // console.log(insuranceDashboardObj);

  useEffect(() => {
    dispatch(InsuranceDashboardApi());
  }, []);

  return (
    <InsuranceBoardWrapper>
      <Box>
        <InsuranceBoardTitle>{t('insurance')}</InsuranceBoardTitle>
        <InsuranceBoardNumber>{insuranceDashboardObj?.totalInsuarnce}</InsuranceBoardNumber>
      </Box>
      <InsuranceBoardcard>
        <InsuranceBoardTitle>{t('tpa')}</InsuranceBoardTitle>
        <InsuranceBoardNumber>{insuranceDashboardObj?.totalTpa}</InsuranceBoardNumber>
      </InsuranceBoardcard>
      <InsuranceBoardcard>
        <InsuranceBoardTitle>{t('creditors')}</InsuranceBoardTitle>
        <InsuranceBoardNumber>{insuranceDashboardObj?.totalCreditor}</InsuranceBoardNumber>
      </InsuranceBoardcard>
      <InsuranceBoardcard>
        <InsuranceBoardTitle>{t('total_policies')}</InsuranceBoardTitle>
        <InsuranceBoardNumber>{insuranceDashboardObj?.totalPolicy}</InsuranceBoardNumber>
      </InsuranceBoardcard>
      <InsuranceBoardcard>
        <InsuranceBoardTitle>{t('expiring_policies')}</InsuranceBoardTitle>
        <InsuranceBoardNumber>{insuranceDashboardObj?.totalExpiringPolicy}</InsuranceBoardNumber>
      </InsuranceBoardcard>
      <InsuranceBoardcard>
        <InsuranceBoardTitle>{t('expired_policies')}</InsuranceBoardTitle>
        <InsuranceBoardNumber>{insuranceDashboardObj?.totalExpiryPolicy}</InsuranceBoardNumber>
      </InsuranceBoardcard>
      <InsuranceBoardcard>
        <InsuranceBoardTitle>{t('classes')}</InsuranceBoardTitle>
        <InsuranceBoardNumber>{insuranceDashboardObj?.totalClass}</InsuranceBoardNumber>
      </InsuranceBoardcard>
    </InsuranceBoardWrapper>
  );
};

export default InsuraneBoard;
