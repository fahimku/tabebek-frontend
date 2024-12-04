import { Box, Divider, Stack, Typography, Grid, styled, CssBaseline } from "@mui/material"
import { Global } from '@emotion/react';
import { grey } from "@mui/material/colors";

import PropTypes from 'prop-types';
import React from 'react';
import { MHidden } from "src/components/@material-extend";
import { AnimatePresence, motion } from "framer-motion";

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
    const { showPreview, setShowPreview, isEmail, quillEmailSubject, quillEmailContent } = props;
    const [isClosing, setIsClosing] = React.useState(false);

    const handleClose = () => {
        setIsClosing(true);
        setTimeout(() => {
            setShowPreview(false);
            setIsClosing(false);
        }, 500);
    };

    return (
        <MHidden width="lgUp">
            <AnimatePresence>
                {showPreview && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            onClick={handleClose}
                            style={{
                                position: 'fixed',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0,
                                background: 'rgba(0, 0, 0, 0.5)',
                                zIndex: 1300,
                            }}
                        />
                        <motion.div
                            initial={{ y: "100%" }}
                            animate={{ y: isClosing ? "100%" : 0 }}
                            exit={{ y: "100%" }}
                            transition={{
                                type: "tween",
                                duration: 0.5,
                                ease: [0.4, 0, 0.2, 1]
                            }}
                            drag="y"
                            dragConstraints={{ top: 0, bottom: 0 }}
                            dragElastic={0.2}
                            onDragEnd={(event, info) => {
                                if (info.offset.y > 200) {
                                    handleClose();
                                }
                            }}
                            style={{
                                position: 'fixed',
                                bottom: 0,
                                left: 0,
                                right: 0,
                                zIndex: 1301,
                                background: 'white',
                                height: '65vh',
                                borderTopLeftRadius: '16px',
                                borderTopRightRadius: '16px',
                                boxShadow: '0px -4px 20px rgba(0, 0, 0, 0.1)',
                                overflow: 'hidden'
                            }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <Box
                                sx={{
                                    height: '100%',
                                    overflow: 'auto',
                                }}
                            >
                                <Stack sx={{ padding: theme => theme.spacing(2) }}>
                                    <Box sx={{ mt: 2, border: t => `1px solid ${t.palette.grey[300]}` }}>
                                        <Box sx={{ bgcolor: theme => theme.palette.primary.main, color: theme => theme.palette.common.white, p: theme => theme.spacing(2) }}>
                                            <Typography variant="h5">{isEmail ? 'Email' : "SMS"} Preview</Typography>
                                        </Box>
                                        <Stack sx={{ padding: theme => theme.spacing(2) }}>
                                            {quillEmailSubject && (
                                                <Stack spacing={0.5}>
                                                    <Typography variant='body' sx={{ color: theme => theme.palette.common.black, display: "flex", gap: 1, fontWeight: 500 }}>
                                                        Subject:
                                                    </Typography>
                                                    <div
                                                        style={{
                                                            fontWeight: 400,
                                                            overflowX: 'hidden',
                                                            wordWrap: 'break-word',
                                                            wordBreak: 'break-word',
                                                            width: '100%'
                                                        }}
                                                        dangerouslySetInnerHTML={{ __html: quillEmailSubject || '' }}
                                                    />
                                                </Stack>
                                            )}
                                            {quillEmailSubject && quillEmailContent && <Divider sx={{ mt: 2, mb: 2 }} />}
                                            {quillEmailContent &&
                                                <div
                                                    style={{
                                                        fontWeight: 400,
                                                        overflowX: 'hidden',
                                                        wordWrap: 'break-word',
                                                        wordBreak: 'break-word',
                                                        width: '100%'
                                                    }}
                                                    dangerouslySetInnerHTML={{ __html: quillEmailContent || '' }}
                                                />
                                            }
                                        </Stack>
                                    </Box>
                                </Stack>
                            </Box>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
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
                    <Grid item xs={false} lg={12} xl={4} sx={{ display: { xs: 'none', sm: 'none', md: 'none', lg: 'grid', xl: 'grid' } }}>
                        <Box sx={{ border: t => `1px solid ${t.palette.grey[300]}` }}>
                            <Box sx={{ bgcolor: theme => theme.palette.primary.main, color: theme => theme.palette.common.white, p: theme => theme.spacing(4) }}>
                                <Typography variant="h5">{isEmail ? 'Email' : "SMS"} Preview</Typography>
                            </Box>
                            <Stack sx={{ padding: theme => theme.spacing(4), width: "100%" }}>
                                {quillEmailSubject && (
                                    <Stack spacing={0.5}>
                                        <Typography variant='body' sx={{ color: theme => theme.palette.common.black, display: "flex", gap: 1, fontWeight: 500 }}>
                                            Subject:
                                        </Typography>
                                        <div style={{ fontWeight: 400, width: "100%" }} dangerouslySetInnerHTML={{ __html: quillEmailSubject || '' }}></div>
                                    </Stack>
                                )}
                                {quillEmailSubject && quillEmailContent && <Divider sx={{ mt: 2, mb: 2 }} />}
                                {quillEmailContent &&
                                    <div style={{ fontWeight: 400, width: "100%" }} dangerouslySetInnerHTML={{ __html: quillEmailContent || '' }}></div>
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