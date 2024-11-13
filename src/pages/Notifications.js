// components
import { Box } from '@mui/material';
import Page from 'src/components/Page';
import NotificationMain from 'src/features/notifications';
import { boxWrapper } from 'src/services/shared/sharedStyle';

// ----------------------------------------------------------------------

export default function Notifications() {
  return (
    <Page title="Notifications | Tabebek">
      <Box sx={boxWrapper}>
        <NotificationMain />
      </Box>
    </Page>
  );
}
