import React from 'react';
import { TablePagination } from '@material-ui/core';
import { paginationStyle } from '../../../features/comapny-profile/profile.style';
import { t } from 'i18next';

const MuiPagination = ({ page, rowsPerPage, setPage, setRowsPerPage, label, count }) => {
  const handleChangePage = (_, newPage) => setPage(newPage);

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  return (
    <TablePagination
      component="div"
      sx={paginationStyle}
      rowsPerPageOptions={[10, 25, 50, 100]}
      count={count}
      page={page}
      onPageChange={handleChangePage}
      labelRowsPerPage={t('rows per page')}
      rowsPerPage={rowsPerPage}
      onRowsPerPageChange={handleChangeRowsPerPage}
    />
  );
};

export default MuiPagination;
