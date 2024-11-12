import { Box, Grid, Stack } from '@mui/material';
import React from 'react';
import { HeadTitle, StyledTimeLine, TitleWrapper } from 'src/services/shared/sharedStyle';
import { TimelineConnector, TimelineContent, TimelineDot, TimelineItem, TimelineSeparator } from '@mui/lab';
import { t } from 'i18next';

const ApprovalRemarks = ({ remarks }) => {
  return (
    <>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('Remarks')}</HeadTitle>
        </TitleWrapper>
      </Grid>

      <Grid item xs={12}>
        <StyledTimeLine>
          {remarks?.length > 0 &&
            remarks?.map((item) => {
              return (
                <TimelineItem>
                  <TimelineSeparator>
                    <TimelineDot variant="outlined" color="primary" />
                    <TimelineConnector />
                  </TimelineSeparator>
                  <Box>
                    <TimelineContent>
                      <Stack
                        direction="row"
                        spacing={1}
                        sx={{
                          marginLeft: '1rem',
                          marginTop: '5px',
                          marginBottom: '5px',
                          color: 'rgb(17, 141, 87)',
                          backgroundColor: 'rgba(34, 197, 94, 0.16)',
                          borderRadius: '5px',
                          padding: '5px',
                        }}
                      >
                        {item?.remarks || ''}
                      </Stack>
                    </TimelineContent>
                  </Box>
                </TimelineItem>
              );
            })}
        </StyledTimeLine>
      </Grid>
    </>
  );
};

export default ApprovalRemarks;
