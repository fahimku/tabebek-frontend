// material
import { Card, Typography, Stack, styled } from '@mui/material';
// utils

// ----------------------------------------------------------------------

const RowStyle = styled('div')({
  display: 'flex',
  justifyContent: 'space-between',
});

// ----------------------------------------------------------------------

export default function ApprovalInfoCard({ item }) {
  return (
    <Card sx={{ p: 3, height: '12rem' }}>
      <Typography variant="subtitle2" gutterBottom>
        {item?.title}
      </Typography>

      {Object.keys(item).map(
        (key, index) =>
          index > 0 && (
            <Stack spacing={2}>
              <RowStyle key={key}>
                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {key || 'N/A'}
                </Typography>
                <Typography variant="body2">{item[key]}</Typography>
              </RowStyle>
            </Stack>
          )
      )}
    </Card>
  );
}
