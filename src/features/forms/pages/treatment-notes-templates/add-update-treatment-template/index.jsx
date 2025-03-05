import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { boxWrapper, HeadTitle, tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';

import { t } from 'i18next';
import AddUpdateTreatmentForm from './AddUpdateTreatmentForm';
import AssignBusinessUnit from './AssignBusinessUnit';
import { useParams } from 'react-router-dom';
import GoBack from 'src/components/ui/GoBack';
import TemplateSettings from './TemplateSettings';
import TemplateActivityLogs from './template-activity-logs';

const AddUpdateTreatmentFormMain = () => {
  const [value, setValue] = useState(0);
  const { id } = useParams();  

  console.log(value,"value"); 
  

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: t('details'),
      TabPanel: <AddUpdateTreatmentForm setValue={setValue} />,
      isDisabled: false,
    },
    {
      label: t('assign_business_units'),
      TabPanel: <AssignBusinessUnit setValue={setValue} />,
      isDisabled: value === 0 && !id,
    },
    {
      label: t('settings'),
      TabPanel: <TemplateSettings setValue={setValue} />,
      isDisabled: value === 0 && !id,
    },
    {
      label: t('logs'),
      TabPanel: <TemplateActivityLogs setValue={setValue}/>,
      isDisabled: value === 0 && !id,
    },
  ];

  return (
    <>
      <Box>
        <HeadTitle>
          <GoBack to="/forms/treatment-note-templates" />
          {id ? t('update_treatment_note') : t('new_treatment_note')}
        </HeadTitle>
      </Box>
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="service order">
            {tabs?.map((v, i) => (
              <Tab disabled={v.isDisabled} label={v?.label} value={i} />
            ))}
          </Tabs>
        </Box>
        {tabs?.map((v, i) => (
          <TabPanel
            sx={{
              display: v?.isDisabled ? 'none' : 'block',
              mt: 2,
            }}
            value={value}
            index={i}
          >
            {v.TabPanel}
          </TabPanel>
        ))}
      </Box>
    </>
  );
};

export default AddUpdateTreatmentFormMain;
