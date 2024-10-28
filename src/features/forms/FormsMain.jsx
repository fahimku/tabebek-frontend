import React, { useEffect } from 'react';
import Box from '@mui/material/Box';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemButton from '@mui/material/ListItemButton';
import ListItemIcon from '@mui/material/ListItemIcon';
import ListItemText from '@mui/material/ListItemText';
import Divider from '@mui/material/Divider';
import { Link } from 'react-router-dom';
// import SummarizeIcon from '@mui/icons-material/Summarize';
// import BugReportIcon from '@mui/icons-material/BugReport';
// import ReportIcon from '@mui/icons-material/Report';
// import FlagCircleIcon from '@mui/icons-material/FlagCircle';
// import FlagIcon from '@mui/icons-material/Flag';
// import AssessmentIcon from '@mui/icons-material/Assessment';
import { HeadTitle, TitleWrapper } from '../../services/shared/sharedStyle';
// import { handleSpSubSpStaff } from "./config/ReportsSlice";
import FormatListBulletedIcon from '@mui/icons-material/FormatListBulleted';
// import { useDispatch } from 'react-redux';

const FormsMain = () => {
  // const dispatch = useDispatch();

  useEffect(() => {
    // dispatch(
    //   handleSpSubSpStaff({
    //     check: "sp",
    //     newData: [],
    //   })
    // );
  }, []);

  return (
    <>
      <TitleWrapper>
        <HeadTitle>Forms Templates</HeadTitle>
      </TitleWrapper>
      <Box sx={{ width: '100%', bgcolor: 'background.paper' }}>
        <nav aria-label="main mailbox folders">
          <List>
            {noteList?.map((item) => (
              <>
                <ListItem disablePadding component={Link} to={item?.to} key={item?.id}>
                  <ListItemButton>
                    <ListItemIcon>{item?.icon}</ListItemIcon>
                    <ListItemText primary={item?.name} />
                  </ListItemButton>
                </ListItem>
                <Divider />
              </>
            ))}
          </List>
        </nav>
      </Box>
    </>
  );
};

export default FormsMain;

const noteList = [
  {
    id: 1,
    name: 'Treatment note templates ',
    icon: <FormatListBulletedIcon />,
    to: 'treatment-note-templates',
  },
  // {
  //   id: 2,
  //   name: 'Patient form templates',
  //   icon: <FormatListBulletedIcon />,
  //   to: '',
  //   // to: 'patient-form-templates',
  // },
  // {
  //   id: 3,
  //   name: 'Consent Forms',
  //   icon: <FormatListBulletedIcon />,
  //   // to: '',
  //   to: 'consent-forms',
  // },
];
