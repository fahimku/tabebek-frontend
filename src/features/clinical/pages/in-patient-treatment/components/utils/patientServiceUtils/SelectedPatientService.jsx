import React, { useRef, useState } from 'react';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { t } from 'i18next';
import { Box, IconButton, Skeleton, TableCell, TableRow } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import { TableTextField } from 'src/features/Inventory/styles';
import { GetServicesClinicNotes } from 'src/features/clinical/config/ClinicalApi';
import DeleteIcon from '@mui/icons-material/Delete';
import { handleClinicalReset, handleServicePackageList } from 'src/features/clinical/config/ClinicalSlice';
import InvestigationNewServicesPackages from './InvestigationServicesAndPackagesTables/InvestigationNewServicesPackages';

const SelectedPatientService = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchedRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { selectedServicesPackages, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    dispatch(handleClinicalReset());
    dispatch(GetServicesClinicNotes(aptId)).then(() => {
      setLoading(false);
    });
  }, []);

  const serviceTitles = [
    'Service Code',
    'quantity',
    'description',
    'net price',
    SingleAptClinicObj?.patient_type === 'Insurance' && 'Approval Status',
    'action',
  ];

  const tableSkeleton = (
    <MuiTable headlist={serviceTitles}>
      {[1, 2, 3]?.map((_, index) => (
        <TableRow key={index}>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
          <TableCell>
            <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
          </TableCell>
        </TableRow>
      ))}
    </MuiTable>
  );

  return (
    <Box mt={3}>
      <InvestigationNewServicesPackages />
      {loading ? (
        tableSkeleton
      ) : selectedServicesPackages?.length !== 0 ? (
        <>
          <MuiTable headlist={serviceTitles}>
            {selectedServicesPackages?.map((item, index) => (
              <TableRow key={item?.id}>
                <TableCell>{item?.service_code}</TableCell>
                <TableCell>
                  {item?.service_type !== 'Consultation' ? (
                    <TableTextField
                      value={item?.quantity}
                      size="small"
                      type="number"
                      disabled={
                        item?.checkbox_status && SingleAptClinicObj?.patient_type === 'Insurance' ? true : false
                      }
                      onChange={(e) =>
                        dispatch(
                          handleServicePackageList({
                            type: 'qty',
                            value: e.target.value,
                            selectedItem: item,
                            index,
                          })
                        )
                      }
                    />
                  ) : (
                    item?.quantity
                  )}
                </TableCell>
                <TableCell>{item?.service_description_english}</TableCell>
                <TableCell>{item?.net_amount}</TableCell>
                <TableCell>
                  {SingleAptClinicObj?.patient_type === 'Insurance' &&
                    (item?.checkbox_status ? item?.approval_status : item?.approval)}
                </TableCell>
                <TableCell align="center">
                  <IconButton>
                    <DeleteIcon
                      onClick={() => {
                        dispatch(
                          handleServicePackageList({
                            type: 'remove',
                            selectedItem: item,
                          })
                        );
                        setIsDraft(true);
                      }}
                    />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </MuiTable>
        </>
      ) : (
        <NoData value={t('services')} />
      )}
    </Box>
  );
};

export default SelectedPatientService;
