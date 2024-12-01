import PropTypes from 'prop-types';
import { Link as RouterLink } from 'react-router-dom';
// material
import { Box, Typography, styled } from '@mui/material';
import { MHidden } from 'src/components/@material-extend';

// ----------------------------------------------------------------------

const HeaderStyle = styled('header')(({ theme }) => ({
    top: 0,
    padding: '1.25rem 0 0 1.25rem', // Default padding for mobile (xs)
    zIndex: 9,
    lineHeight: 0,
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    position: 'absolute',
    justifyContent: 'space-between',
    [theme.breakpoints.up('md')]: {
        padding: '3.125rem 0 0 3.125rem',
        alignItems: 'flex-start',
    },
}));

// ----------------------------------------------------------------------

AdminAuthLayout.propTypes = {
    children: PropTypes.node,
};

export default function AdminAuthLayout({ children }) {
    return (
        <HeaderStyle>
            <RouterLink to="/">
                <Box
                    component="img"
                    src="/assets/tabebeklogo.jpg"
                    sx={{ width: { xs: '30%', sm: '20%', md: '15%' } }}
                    alt="login"
                />
            </RouterLink>
        </HeaderStyle>
    );
}
