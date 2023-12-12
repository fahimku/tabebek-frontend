import { Box, Tab, Tabs } from '@mui/material';
import React, { useState } from 'react';
import { TabPanel } from 'src/components/ui/TabPanel';

const AppointmentClassesMain = () => {
  return (
    <>
      <Box sx={invoiceWrapper}>
        <PendingBulkTable
          tableData={bulkAppoinmentList?.data}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
          fetchList={fetchList}
        />
      </Box>
    </>
  );
};

export default AppointmentClassesMain;
