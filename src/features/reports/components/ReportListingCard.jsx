import React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import { IconButton, List, ListItem, ListItemButton, ListItemIcon, ListItemText } from '@mui/material';
import { Link } from 'react-router-dom';
import SummarizeIcon from '@mui/icons-material/Summarize';
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord';

const ReportListingCard = ({ carditem }) => {
  return (
    <Card sx={CardStyle}>
      <CardContent>
        <Typography
          gutterBottom
          variant="h5"
          component="div"
          sx={{
            display: 'flex',
            alignItems: 'center',
          }}
        >
          <IconButton>
            <SummarizeIcon color="secondary" />
          </IconButton>
          <span> {carditem?.name}</span>
        </Typography>
        <nav aria-label="main mailbox folders">
          <List>
            {carditem?.reports?.map(
              (item, index) =>
                item?.isShow && (
                  <>
                    <ListItem disablePadding component={Link} to={item?.to} key={item?.id}>
                      <ListItemButton>
                        <ListItemIcon>
                          {index + 1}.{/* <FiberManualRecordIcon /> */}
                        </ListItemIcon>
                        <ListItemText primary={item?.name} />
                      </ListItemButton>
                    </ListItem>
                  </>
                )
            )}
          </List>
        </nav>
      </CardContent>
    </Card>
  );
};

export default ReportListingCard;

const CardStyle = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  backgroundColor: '#fff',

  '& .MuiList-root': {
    height: '200px',
    overflowY: 'scroll',
  },

  '& .MuiListItemIcon-root': {
    minWidth: '1rem',
    '& .MuiSvgIcon-root': {
      fontSize: '12px',
    },
  },
  '& .MuiListItemButton-root': {
    // padding: '0 !important',
    // ':hover': {
    //   backgroundColor: 'transparent',
    //   color: 'red',
    // },
  },
};
