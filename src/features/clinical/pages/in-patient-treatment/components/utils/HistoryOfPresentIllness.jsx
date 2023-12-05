import { Grid, Skeleton, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useSelector } from 'react-redux';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import HpiRemarks from '../../components/blocks/presentillnessBlock/HpiRemarks';
import AddUpdateIllness from '../blocks/presentillnessBlock/AddUpdateIllness';
import { getDateFormate } from 'src/constants/helper';

const HistoryOfPresentIllness = ({ loading, setIsDraft }) => {
  const { present_illness } = useSelector((state) => state.ClinicalSlice);

  const tableSkeleton = (
    <MuiTable headlist={tableHead}>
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
    <>
      <TitleWrapper>
        <HeadTitle>{t('History of present illness')}</HeadTitle>
      </TitleWrapper>
      <Grid container spacing={2} marginBottom={2}>
        <Grid item xs={10}>
          {loading ? <Skeleton variant="text" sx={{ fontSize: '5rem' }} /> : <HpiRemarks />}
        </Grid>
        <Grid item xs={12}>
          <AddUpdateIllness setIsDraft={setIsDraft} />
        </Grid>
        <Grid item xs={12}>
          {loading ? (
            tableSkeleton
          ) : present_illness?.length !== 0 ? (
            <>
              <MuiTable headlist={tableHead}>
                {present_illness?.map((item) => (
                  <TableRow key={item?.location}>
                    <TableCell>{item?.location}</TableCell>
                    <TableCell>{item?.duration}</TableCell>
                    <TableCell>{item?.duration_type}</TableCell>
                    <TableCell>{item?.quality}</TableCell>
                    <TableCell>{item?.date_of_onset ? getDateFormate(new Date(item?.date_of_onset)) : ''}</TableCell>
                    <TableCell>{item?.sign}</TableCell>
                    <TableCell>{item?.severity}</TableCell>
                    <TableCell>{item?.modifying_factors}</TableCell>
                    <TableCell>{item?.notes}</TableCell>
                  </TableRow>
                ))}
              </MuiTable>
            </>
          ) : (
            <NoData value={t('History of present illness')} />
          )}
        </Grid>
      </Grid>
    </>
  );
};

export default HistoryOfPresentIllness;

const tableHead = [
  'location',
  'duration',
  'quality',
  'date of onset',
  'context',
  'signs',
  'severity',
  'modifying factors',
  'notes',
];
