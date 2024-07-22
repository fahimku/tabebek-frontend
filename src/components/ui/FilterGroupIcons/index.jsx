import { IconButton, Typography } from '@mui/material';
import PropTypes from 'prop-types';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import FilterAltIcon from '@mui/icons-material/FilterAlt';

const FilterGroupIcons = ({ isShow, handleFilter, handleRefresh }) => {
  return (
    <>
      <HtmlTooltip
        title={
          <Typography variant="caption" color="inherit">
            Filters
          </Typography>
        }
      >
        <IconButton
          sx={{
            backgroundColor: (t) => (isShow ? t.palette.gray.lighter : ''),
            color: (t) => (isShow ? t.palette.secondary.main : ''),
          }}
          onClick={() => handleFilter()}
        >
          <FilterAltIcon />
        </IconButton>
      </HtmlTooltip>
      <HtmlTooltip
        title={
          <Typography variant="caption" color="inherit">
            Clear Filters
          </Typography>
        }
      >
        <IconButton onClick={() => handleRefresh()}>
          <FilterAltOffIcon />
        </IconButton>
      </HtmlTooltip>
    </>
  );
};

FilterGroupIcons.propTypes = {
  isShow: PropTypes.bool,
  handleFilter: PropTypes.func,
  handleRefresh: PropTypes.func,
};

FilterGroupIcons.defaultProps = {
  isShow: false,
  handleFilter: () => null,
  handleRefresh: () => null,
};

export default FilterGroupIcons;
