import { Box, Grid, List, ListItem, ListItemText, Typography } from '@mui/material';
import { t } from 'i18next';
import React from 'react'
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { connectionListStyle, HtmlTooltip, UlDot } from 'src/services/shared/sharedStyle';

const SOBlukConn = () => {
    const navigate = useNavigate();
    const { soBlukConnections } = useSelector((state) => state.ServiceOrderSlice);

    //   console.log({ soInvConnections });

    const BlukConnection = ({ item }) => {
        var blukStr = `BLK - ${item?.bulk_number}`
        const handleInvMove = () => {
            navigate(`/bulk-appointment-update`, {
                state: {
                    bluk: item?.id
                },
            });
        };

        return (
            <>
                <Box sx={connectionListStyle}>
                    <HtmlTooltip
                        title={
                            <Typography variant="caption" color="inherit">
                                {t('Move to bluk')}
                            </Typography>
                        }
                    >
                        <Box className="styledLink" onClick={() => handleInvMove()}>
                            {blukStr}
                        </Box>
                    </HtmlTooltip>
                </Box>
            </>
        );
    };

    return (
        <>
            <Grid container spacing={2}>
                <Grid item xs={12}>
                    <List dense="dense">
                        {soBlukConnections?.length > 0 &&
                            soBlukConnections?.map((item, index) => {
                                return (
                                    <ListItem>
                                        <UlDot />
                                        <ListItemText primary={<BlukConnection item={item} />} />
                                    </ListItem>
                                );
                            })}
                    </List>
                </Grid>
            </Grid>
        </>
    );
};

export default SOBlukConn