import React from 'react';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import AppointmentReminderTable from './appointment-reminders-table/AppointmentReminderTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useState } from 'react';
import AddUpdateEmailSettings from '../../email-settings/add-update-email-settings/AddUpdateEmailSettings';

const AppointmentReminderMain = () => {
  const [show, setShow] = useState(false);
  return (
    <>
      {show ? (
        <AddUpdateEmailSettings />
      ) : (
        <>
          <TitleWrapper>
            <HeadTitle></HeadTitle>
            <Wrapper>
              <MuiSubmitBtn text="create" onClick={() => setShow(true)} />
            </Wrapper>
          </TitleWrapper>
          <AppointmentReminderTable
            tableData={[1, 2, 3]}
            // loading={loading}
            // totalRows={totalRows}
            // handlePerRowsChange={handlePerRowsChange}
            // handlePageChange={handlePageChange}
            // fetchList={fetchList}
          />
        </>
      )}
    </>
  );
};

export default AppointmentReminderMain;
