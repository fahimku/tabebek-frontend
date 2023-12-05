import * as React from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import InboxIcon from '@mui/icons-material/Inbox';
import DraftsIcon from '@mui/icons-material/Drafts';
import WaseelEligibility from './pages/waseel-eligilibility/WaseelEligibility';
import { Grid, Typography } from '@mui/material';
import WaseelApprovalMain from './pages/waseel-approvals/WaseelApprovalMain';

const WaseelIntegrationMain = () => {
  const [selectedIndex, setSelectedIndex] = React.useState(0);

  const handleListItemClick = (event, index) => {
    setSelectedIndex(index);
  };

  return (
    <>
      <Grid container spacing={1} marginTop={0}>
        <Grid item xs={12} md={3} xl={2}>
          <Box
            sx={{
              width: '100%',
              borderRadius: '5px',
              bgcolor: '#fff !important',
              margin: 'auto',
              boxShadow:
                'rgba(95, 116, 141, 0.03) 0px 2px 1px -1px, rgba(95, 116, 141, 0.04) 0px 1px 1px 0px, rgba(95, 116, 141, 0.08) 0px 1px 3px 0px',
            }}
          >
            <nav aria-label="main mailbox folders">
              <List>
                <ListItem disablePadding>
                  <ListItemButton
                    sx={{
                      backgroundColor: selectedIndex === 0 ? '#f2f2f2 !important' : '#fff',
                      borderLeft: selectedIndex === 0 ? '4px solid #786AB8 !important' : '#fff',
                      padding: '5px',
                    }}
                    selected={selectedIndex === 0}
                    onClick={(event) => handleListItemClick(event, 0)}
                  >
                    <ListItemIcon>
                      <InboxIcon />
                    </ListItemIcon>
                    <ListItemText primary="Check Eligilibity" />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton
                    sx={{
                      backgroundColor: selectedIndex === 1 ? '#f2f2f2 !important' : '#fff',
                      borderLeft: selectedIndex === 1 ? '4px solid #786AB8 !important' : '#fff',
                      padding: '5px',
                    }}
                    selected={selectedIndex === 1}
                    onClick={(event) => handleListItemClick(event, 1)}
                  >
                    <ListItemIcon>
                      <DraftsIcon />
                    </ListItemIcon>
                    <ListItemText primary="Approvals" />
                  </ListItemButton>
                </ListItem>
                <ListItem disablePadding>
                  <ListItemButton
                    sx={{
                      backgroundColor: selectedIndex === 2 ? '#f2f2f2 !important' : '#fff',
                      borderLeft: selectedIndex === 2 ? '4px solid #786AB8 !important' : '#fff',
                      padding: '5px',
                    }}
                    selected={selectedIndex === 2}
                    onClick={(event) => handleListItemClick(event, 2)}
                  >
                    <ListItemIcon>
                      <DraftsIcon />
                    </ListItemIcon>
                    <ListItemText primary="Price List" />
                  </ListItemButton>
                </ListItem>
              </List>
            </nav>
          </Box>
        </Grid>

        <Grid item xs={12} md={9} xl={10}>
          <Box
            sx={{
              width: '100%',
              borderRadius: '5px',
              bgcolor: '#fff !important',
              margin: 'auto',
              padding: '12px',
              boxShadow:
                'rgba(95, 116, 141, 0.03) 0px 2px 1px -1px, rgba(95, 116, 141, 0.04) 0px 1px 1px 0px, rgba(95, 116, 141, 0.08) 0px 1px 3px 0px',
            }}
          >
            {selectedIndex === 0 && (
              <>
                <Typography
                  sx={{
                    fontSize: '14px',
                  }}
                >
                  You can check the patient’s insurance company using CCHI website.
                  <a href="https://eservices.chi.gov.sa/pages/clientsystem/checkinsurance.aspx?lang=en"> Here</a>
                </Typography>
                <WaseelEligibility />
              </>
            )}
            {selectedIndex === 1 && <WaseelApprovalMain />}
          </Box>
        </Grid>
      </Grid>
    </>
  );
};
export default WaseelIntegrationMain;
