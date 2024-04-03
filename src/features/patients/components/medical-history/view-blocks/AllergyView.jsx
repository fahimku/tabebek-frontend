import React, { useEffect } from 'react';
import { TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import { GetClinicalAllergies } from 'src/features/clinical/config/ClinicalApi';

const AllergyView = ({ apptId }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  // const aptId = pathname?.split('/')[3];
  const { allergies } = useSelector((state) => state.ClinicalSlice);

  useEffect(() => {
    dispatch(GetClinicalAllergies(apptId));
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data?.success) {
    //       setLoading(true);
    //     }
    //   });
  }, []);

  return (
    <>
      {allergies?.length !== 0 ? (
        <MuiTable headlist={tableHead}>
          {allergies?.map((item, index) => (
            <TableRow key={index + 1}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{item?.allergy_type}</TableCell>
              <TableCell>{item?.allergen}</TableCell>
              <TableCell>{item?.reaction}</TableCell>
            </TableRow>
          ))}
        </MuiTable>
      ) : (
        <NoData value={t('allergies')} />
      )}
    </>
  );
};

export default AllergyView;

const tableHead = ['SN', 'Allergy Type', 'Allergen', 'reaction'];
