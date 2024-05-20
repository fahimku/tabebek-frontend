import { t } from 'i18next';
import React from 'react';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import NewApptDropdown from './NewApptDropdown';
import ApptViewIcon from './ApptViewIcon';
import ApptMoreDropDown from './ApptMoreDropDown';
import ApptFilterIcons from './ApptFilterIcons';
import ApptRefreshIcon from './ApptRefreshIcon';
import { useSelector } from 'react-redux';

const ApptHeader = () => {
  const { isCalendarView } = useSelector((state) => state.ApptSlice);
  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('Schedules')}</HeadTitle>
        <Wrapper>
          {!isCalendarView && <ApptRefreshIcon />}
          <ApptFilterIcons />
          <ApptViewIcon />
          <NewApptDropdown />
          <ApptMoreDropDown />
        </Wrapper>
      </TitleWrapper>
    </>
  );
};

export default ApptHeader;
