import { TableCell, TableRow, Typography } from '@mui/material';
import { Box } from '@mui/system';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import MuiTable from 'src/components/ui/MuiTable';
import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';
import { GetRecordSingleServiceOrderAppointment } from 'src/features/clinical/config/ClinicalApi';
import { t } from 'i18next';

const InvestigationView = ({ apptId }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { selectedServicesPackages, SingleAptClinicObj, recordServicesAndPackages } = useSelector(
    (state) => state.ClinicalSlice
  );
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);

  const [loading, setLoading] = useState(true);
  const [displayData, setDisplayData] = useState([]);

  const handleServiceNetAmt = (row, nQty, c_id) => {
    // var taxCountryId = row?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
    const taxCountryId =
      row?.vat_exemption && row?.vat_exemption > 0
        ? row?.vat_exemption
        : row?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
    var sGrossAmt = getGrossAmount(nQty, row?.price);
    var sDiscAmt = getDiscountAmount(row?.discount, nQty, row?.price);
    var sNetBeforeVat = sGrossAmt - sDiscAmt;
    var sVatAmt = (sNetBeforeVat / 100) * row?.vat_exemption ? row?.vat_exemption : row?.tax_information?.precentage;
    var sVatExmpt = taxCountryId ? sVatAmt : 0;
    var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;
    return sNetAmt;
  };
  useEffect(() => {
    dispatch(
      GetRecordSingleServiceOrderAppointment({
        appointment_id: aptId,
        business_unit_id: logedinBusinessunitList[0]?.id,
        bill_type: SingleAptClinicObj?.patient_type,
        practitioner_id: SingleAptClinicObj?.staff_id,
        patient_id: SingleAptClinicObj?.id,
        gender: SingleAptClinicObj?.gender,
        type: SingleAptClinicObj?.class_relation_id ? 'Service Order' : 'Appointment',
      })
    ).then(() => {
      setLoading(false);
    });
  }, []);

  useEffect(() => {
    const servicesArr = [...recordServicesAndPackages];
    const newArrSer = [];
    servicesArr.map((val) => {
      if (val?.services && val?.services.length > 0) {
        val?.services.map((itm) => {
          const nQty = itm?.quantity * val?.quantity;
          newArrSer.push({
            isService: false,
            deleteRowID: val.id,
            ...{
              net_amount: handleServiceNetAmt(itm, nQty, SingleAptClinicObj?.country_id),
              ...val,
            },
          });
        });
      } else {
        newArrSer.push({ deleteRowID: val.id, isService: true, ...val });
      }
    });
    setDisplayData(newArrSer);
  }, [recordServicesAndPackages]);

  const serviceTitles = [
    'Service Code',
    'quantity',
    'description',
    'net price',
    SingleAptClinicObj?.patient_type === 'Insurance' && 'Approval Status',
  ];

  const mainContent = (
    <>
      {displayData.length > 0 ? (
        <MuiTable headlist={serviceTitles}>
          {displayData.map((item, index) => (
            <TableRow key={item.id}>
              <TableCell>{item.code}</TableCell>
              <TableCell>{item.quantity}</TableCell>
              <TableCell>{item.english_description}</TableCell>
              <TableCell>{item.net_amount}</TableCell>
              <TableCell>
                {SingleAptClinicObj.patient_type === 'Insurance' &&
                  (item.checkbox_status ? item.approval_status : item.approval)}
              </TableCell>
            </TableRow>
          ))}
        </MuiTable>
      ) : (
        <Box sx={{ width: '100%', mt: 2 }}>
          <Typography align="center">{t('no_record_display')}</Typography>
        </Box>
      )}
    </>
  );
  return mainContent;
};

export default InvestigationView;
