import { TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router-dom';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import { GetClinicalFinalDiagosis } from 'src/features/clinical/config/ClinicalApi';

const FinalDiagnososView = ({ apptId }) => {
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  // const aptId = pathname?.split('/')[3];
  const { final_diagnosis } = useSelector((state) => state.ClinicalSlice);

  useEffect(() => {
    dispatch(GetClinicalFinalDiagosis(apptId)).then(() => {
      // setSkeletonLoading(false);
    });
  }, []);

  const tableHead = ['sr.', 'description', 'status'];

  const mainContent = (
    <>
      {final_diagnosis?.length !== 0 ? (
        <MuiTable headlist={tableHead}>
          {final_diagnosis?.map((item, index) => (
            <TableRow key={index + 1}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{item?.icd_description}</TableCell>
              <TableCell>{item?.diagnosis_status}</TableCell>
            </TableRow>
          ))}
        </MuiTable>
      ) : (
        <NoData value={t('chief complaints')} />
      )}
    </>
  );
  return mainContent;
};

export default FinalDiagnososView;
