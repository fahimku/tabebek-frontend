import { TablePagination } from '@material-ui/core';
import FirstPageIcon from '@mui/icons-material/FirstPage';
import KeyboardArrowLeft from '@mui/icons-material/KeyboardArrowLeft';
import KeyboardArrowRight from '@mui/icons-material/KeyboardArrowRight';
import LastPageIcon from '@mui/icons-material/LastPage';
import { Box, IconButton } from '@mui/material';

const getNumberOfPages = (count, rowsPerPage) => Math.ceil(count / rowsPerPage);

const TablePaginationActions = (props) => {
  const { count, page, rowsPerPage, onPageChange } = props;

  const handleFirstPageButtonClick = () => {
    onPageChange(1);
  };

  // RDT uses page index starting at 1, MUI starts at 0
  // i.e. page prop will be off by one here
  const handleBackButtonClick = () => {
    onPageChange(page);
  };

  const handleNextButtonClick = () => {
    // console.log(page)
    onPageChange(page + 2);
  };

  const handleLastPageButtonClick = () => {
    onPageChange(getNumberOfPages(count, rowsPerPage));
  };

  return (
    <>
      <IconButton onClick={handleFirstPageButtonClick} disabled={page === 0} aria-label="first page">
        <FirstPageIcon />
      </IconButton>
      <IconButton onClick={handleBackButtonClick} disabled={page === 0} aria-label="previous page">
        <KeyboardArrowLeft />
      </IconButton>
      <IconButton
        onClick={handleNextButtonClick}
        disabled={page >= getNumberOfPages(count, rowsPerPage) - 1}
        aria-label="next page"
      >
        <KeyboardArrowRight />
      </IconButton>
      <IconButton
        onClick={handleLastPageButtonClick}
        disabled={page >= getNumberOfPages(count, rowsPerPage) - 1}
        aria-label="last page"
      >
        <LastPageIcon />
      </IconButton>
    </>
  );
};

const DataTablePagination = (props) => {
  const { rowsPerPage, rowCount, onChangePage, onChangeRowsPerPage, currentPage } = props;
  return (
    <TablePagination
      component="nav"
      count={rowCount}
      rowsPerPageOptions={[10, 25, 50, 100, 500]}
      rowsPerPage={rowsPerPage}
      page={currentPage - 1}
      onPageChange={onChangePage}
      onRowsPerPageChange={({ target }) => onChangeRowsPerPage(Number(target.value))}
      ActionsComponent={TablePaginationActions}
    />
  );
};

export default DataTablePagination;

export const CustomTableCell = ({ value, nocolor }) => {
  return (
    <Box
      data-tag="allowRowEvents"
      sx={{ color: nocolor ? '' : 'grey', overflow: 'hidden', whiteSpace: 'wrap', textOverflow: 'ellipsis' }}
    >
      {value}
    </Box>
  );
};
