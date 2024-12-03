import { Box, Divider, Stack, Typography, Grid, styled, SwipeableDrawer, CssBaseline } from "@mui/material"
import { Global } from '@emotion/react';
import { grey } from "@mui/material/colors";

import PropTypes from 'prop-types';
import React from 'react';
import { MHidden } from "src/components/@material-extend";

const drawerBleeding = 56;
const Root = styled('div')(({ theme }) => ({
    height: '100%',
    display: { xs: 'block', md: 'block', lg: 'none', xl: 'none' },
    width: "100%",
    opacity: { xs: 1, md: 1, lg: 0, xl: 0 },
    backgroundColor: { xs: grey[100], md: grey[100], lg: 'transparent', xl: 'transparent' },
    ...theme.applyStyles('dark', {
        backgroundColor: {
            xs: theme.palette.background.default,
            md: theme.palette.background.default,
            lg: 'transparent',
            xl: 'transparent'
        },
    }),
}));

const StyledBox = styled('div')(({ theme }) => ({
    backgroundColor: '#fff',
    transition: 'all 0.7s ease-in-out',
    display: { xs: 'block', md: 'block', lg: 'none', xl: 'none' },
    transform: 'translateY(0)',
    ...theme.applyStyles('dark', {
        backgroundColor: grey[800],
    }),
}));


function SwipeableEdgeDrawer(props) {
    const { window, showPreview, setShowPreview, isEmail, quillEmailSubject, quillEmailContent } = props;
    const [isAnimating, setIsAnimating] = React.useState(false);

    const toggleDrawer = (newOpen) => () => {
        setIsAnimating(true);
        setShowPreview(newOpen);
        setTimeout(() => setIsAnimating(false), 300);
    };

    const container = window !== undefined ? () => window().document.body : undefined;

    return (
        <MHidden width="mdUp">
            <CssBaseline />
            <Global
                styles={{
                    '.MuiDrawer-root > .MuiPaper-root': {
                        height: `calc(50% - ${drawerBleeding}px)`,
                        overflow: 'visible',
                        transition: 'transform 0.3s ease-in-out',
                    },
                    '.MuiDrawer-paper': {
                        transform: isAnimating ? 'translateY(100%)' : 'translateY(0)',
                    }
                }}
            />

            <SwipeableDrawer
                container={container}
                anchor="bottom"
                open={showPreview}
                onClose={toggleDrawer(false)}
                onOpen={toggleDrawer(true)}
                // swipeAreaWidth={drawerBleeding}
                disableSwipeToOpen={false}
                ModalProps={{
                    keepMounted: true,
                }}
                sx={{
                    display: { xs: 'block', md: 'block', lg: 'none', xl: 'none' },
                    '& .MuiDrawer-paper': {
                        transition: 'transform 0.3s ease-in-out',
                        display: { xs: 'block', md: 'block', lg: 'none', xl: 'none' }
                    }
                }}
            >
                <StyledBox
                    sx={{
                        px: 2,
                        pb: 2,
                        height: '100%',
                        overflow: 'auto',
                        transform: isAnimating ? 'translateY(20px)' : 'translateY(0)',
                    }}
                >
                    <Stack sx={{ padding: theme => theme.spacing(2) }}>
                        <Box sx={{ mt: 3, border: t => `1px solid ${t.palette.grey[300]} ` }}>
                            <Box sx={{ bgcolor: theme => theme.palette.primary.main, color: theme => theme.palette.common.white, p: theme => theme.spacing(2) }}>
                                <Typography variant="h5">{isEmail ? 'Email' : "SMS"} Preview</Typography>
                            </Box>
                            <Stack sx={{ padding: theme => theme.spacing(2) }}>
                                {quillEmailSubject && (
                                    <Stack spacing={0.5}>
                                        <Typography variant='body' sx={{ color: theme => theme.palette.common.black, display: "flex", gap: 1, fontWeight: 500 }}>
                                            Subject:
                                        </Typography>
                                        <div style={{ fontWeight: 400 }} dangerouslySetInnerHTML={{ __html: quillEmailSubject || '' }}></div>
                                    </Stack>
                                )}
                                {quillEmailSubject && quillEmailContent && <Divider sx={{ mt: 2, mb: 2 }} />}
                                {quillEmailContent &&
                                    <div style={{ fontWeight: 400 }} dangerouslySetInnerHTML={{ __html: quillEmailContent || '' }}></div>
                                }
                            </Stack>
                        </Box>
                    </Stack>
                </StyledBox>
            </SwipeableDrawer>
        </MHidden>
    );
}

SwipeableEdgeDrawer.propTypes = {
    /**
     * Injected by the documentation to work in an iframe.
     * You won't need it on your project.
     */
    window: PropTypes.func,
};



const PreviewCommunicationsDetails = ({ isEmail, setShowPreview, showPreview, quillEmailSubject, quillEmailContent }) => {
    return (
        <>
            {showPreview && (
                <>
                    {/* Grid view for lg and xxl screens */}
                    <Grid item xs={false} lg={4} sx={{ display: { xs: 'none', sm: 'none', md: 'none', lg: 'grid', xl: 'grid' } }}>
                        <Box sx={{ border: t => `1px solid ${t.palette.grey[300]} ` }}>
                            <Box sx={{ bgcolor: theme => theme.palette.primary.main, color: theme => theme.palette.common.white, p: theme => theme.spacing(4) }}>
                                <Typography variant="h5">{isEmail ? 'Email' : "SMS"} Preview</Typography>
                            </Box>
                            <Stack sx={{ padding: theme => theme.spacing(4) }}>
                                {quillEmailSubject && (
                                    <Stack spacing={0.5}>
                                        <Typography variant='body' sx={{ color: theme => theme.palette.common.black, display: "flex", gap: 1, fontWeight: 500 }}>
                                            Subject:
                                        </Typography>
                                        <div style={{ fontWeight: 400 }} dangerouslySetInnerHTML={{ __html: quillEmailSubject || '' }}></div>
                                    </Stack>
                                )}
                                {quillEmailSubject && quillEmailContent && <Divider sx={{ mt: 2, mb: 2 }} />}
                                {quillEmailContent &&
                                    <div style={{ fontWeight: 400 }} dangerouslySetInnerHTML={{ __html: quillEmailContent || '' }}></div>
                                }
                            </Stack>
                        </Box>
                    </Grid>

                    {/* SwipeableEdgeDrawer for medium, small and xs screens */}
                    <SwipeableEdgeDrawer
                        showPreview={showPreview}
                        setShowPreview={setShowPreview}
                        isEmail={isEmail}
                        quillEmailSubject={quillEmailSubject}
                        quillEmailContent={quillEmailContent}
                    />
                </>
            )}
        </>
    )
}

export default PreviewCommunicationsDetails