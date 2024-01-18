import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React from 'react';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import { useSelector } from 'react-redux';
import ApptClassAvailabilityTable from './ApptClassAvailabilityTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import { useDispatch } from 'react-redux';
import { handleClassAvailabilityTable, handleClassDays } from '../../config/ApptClassSlice';

const ApptClassAvailability = ({ watch, control, viewOnly }) => {
  const dispatch = useDispatch();
  const { weekArr, availabilityClassList } = useSelector((state) => state?.ApptClassSlice);

  return (
    <>
      <AccordionStyle defaultExpanded>
        <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
          <HeadTitle>Check Availability</HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
          <Grid container spacing={2} marginTop={0}>
            <Grid
              item
              xs={12}
              sx={{
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'center',
                flexWrap: 'wrap',
              }}
            >
              {weekArr?.map((item, index) => (
                <MuiCheckBox
                  key={index}
                  // name="create_advance_receipt"
                  label={item?.day}
                  disabled={viewOnly}
                  value={item?.status}
                  changehandler={(newValue) => {
                    dispatch(handleClassAvailabilityTable({ check: 'empty' }));
                    dispatch(
                      handleClassDays({
                        check: 'add',
                        newValue,
                        index,
                      })
                    );
                  }}
                />
              ))}
            </Grid>
            <Grid item xs={12} align="right">
              {!viewOnly && <MuiSubmitBtn text={t('check availability')} width="9rem" />}
            </Grid>
            <Grid item xs={12}>
              <ApptClassAvailabilityTable
                data={availabilityClassList}
                watch={watch}
                control={control}
                viewOnly={viewOnly}
              />
            </Grid>
          </Grid>
        </AccordionDetails>
      </AccordionStyle>
    </>
  );
};

export default ApptClassAvailability;
