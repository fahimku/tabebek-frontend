import React from 'react';
import { Box } from '@mui/system';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import { NavigateNext, NavigateBefore } from '@mui/icons-material';
import { boxWrapper } from 'src/services/shared/sharedStyle';

const TabViewComponent = ({
  contentArr,
  value,
  setValue,
  onTabChange,
  isHidePageChanger,
  handlePreviousPage,
  handleNextPage,
  tabProps,
}) => {
  const handleChange = (_, newValue) => {
    setValue(newValue);
    if (onTabChange) {
      onTabChange();
    }
  };
  return (
    <Box className="mainWrapper" sx={boxWrapper}>
      <Box sx={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap-reverse' }}>
        <Tabs value={value} onChange={handleChange}>
          {contentArr.map((itm, index) => (
            <Tab key={index} disabled={itm.isDisabled} label={itm.label} {...tabProps} />
          ))}
        </Tabs>

        {!isHidePageChanger && (
          <Box sx={{ marginLeft: 'auto', color: '#4fb6bb' }}>
            <IconButton variant={'outlined'} sx={{ color: '#4fb6bb', mr: 0.5 }}>
              {' '}
              <NavigateBefore
                onClick={() => {
                  if (handlePreviousPage) {
                    handlePreviousPage();
                  }
                }}
                sx={{ cursor: 'pointer' }}
              />
            </IconButton>
            Page
            <IconButton variant={'outlined'} sx={{ ml: 0.5, color: '#4fb6bb' }}>
              {' '}
              <NavigateNext
                onClick={() => {
                  if (handleNextPage) {
                    handleNextPage();
                  }
                }}
                sx={{ cursor: 'pointer' }}
              />
            </IconButton>
          </Box>
        )}
      </Box>

      {contentArr.map((itm, index) => (
        <TabPanel
          id={`singleTabPanel_${index}`}
          className={`singleTabPanel singleTabPanel_${index}`}
          key={index}
          value={value}
          index={index}
        >
          {itm.component}
        </TabPanel>
      ))}
    </Box>
  );
};

const TabPanel = ({ value, index, children }) => (
  <Typography
    id={`singleTab_${index}`}
    className={`singleTab singleTab_${index}`}
    component="div"
    hidden={value !== index}
  >
    {value === index && (
      <Box px={1} py={3}>
        {children}
      </Box>
    )}
  </Typography>
);

export default TabViewComponent;
