import { BusinessCenter, Email, Room } from '@mui/icons-material'
import { Card, CardHeader, Link, Stack, Typography } from '@mui/material'
import React from 'react'

const ProfileAbout = () => {
    return (
        <Card>
            <CardHeader title="About" />
            <Stack spacing={2} sx={{ p: 3 }}>
                <Typography variant="body2">quote</Typography>

                <Stack direction="row" alignItems="center">
                    <Room sx={IconStyle} />
                    <Typography variant="body2">
                        Live at &nbsp;
                        <Link component="span" variant="subtitle2" color="text.primary">
                            country
                        </Link>
                    </Typography>
                </Stack>

                <Stack direction="row" alignItems="center">
                    <Email sx={IconStyle} />
                    <Typography variant="body2">email</Typography>
                </Stack>

                <Stack direction="row" alignItems="center">
                    <BusinessCenter sx={IconStyle} />
                    <Typography variant="body2">
                        role at &nbsp;
                        <Link component="span" variant="subtitle2" color="text.primary">
                            company
                        </Link>
                    </Typography>
                </Stack>

                <Stack direction="row" alignItems="center">
                    <BusinessCenter sx={IconStyle} />
                    <Typography variant="body2">
                        Studied at &nbsp;
                        <Link component="span" variant="subtitle2" color="text.primary">
                            school
                        </Link>
                    </Typography>
                </Stack>
            </Stack>
        </Card>
    )
}

export default ProfileAbout

const IconStyle = {
    width: 20,
    height: 20,
    flexShrink: 0,
    marginRight: theme => theme.spacing(2)
};