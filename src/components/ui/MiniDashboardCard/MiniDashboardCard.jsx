// material
import { Box, Card, Typography, styled } from '@mui/material';
// utils
import PropTypes from 'prop-types';

// ----------------------------------------------------------------------

const CardStyle = styled(Card)(({ theme, bgColor }) => ({
  display: 'flex',
  alignItems: 'center',
  padding: '24px',
  height: 110,
  overflow: 'hidden',
  color: theme?.palette.common.white,
  backgroundColor: bgColor || '',
  '.MuiSvgIcon-root': {
    width: '1.4em',
    height: '1.4em',
  },
}));

// ----------------------------------------------------------------------

const MiniDashboardCard = ({ item }) => {
  return (
    <CardStyle bgColor={item?.bgColor}>
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle2">{item?.title}</Typography>
        <Typography variant="h4">{item?.count}</Typography>
      </Box>
      {item?.icon}
    </CardStyle>
  );
};

MiniDashboardCard.propTypes = {
  item: PropTypes.object,
};

MiniDashboardCard.defaultProps = {
  item: null,
};

export default MiniDashboardCard;
