import { Facebook, Instagram, LinkedIn, X } from "@mui/icons-material";
import { Card, CardHeader, Link, Stack } from "@mui/material";

const ProfileSocialInfo = () => {
    const SOCIALS = [
        {
            name: 'Linkedin',
            icon: <LinkedIn sx={IconStyle} color="#006097" />,
            href: "#"
        },
        {
            name: 'Twitter',
            icon: <X sx={IconStyle} color="#1C9CEA" />,
            href: "#"
        },
        {
            name: 'Instagram',
            icon: <Instagram sx={IconStyle} color="#D7336D" />,
            href: "#"
        },
        {
            name: 'Facebook',
            icon: <Facebook sx={IconStyle} color="#1877F2" />,
            href: "#"
        }
    ];

    return (
        <Card>
            <CardHeader title="Social" />
            <Stack spacing={2} sx={{ p: 3 }}>
                {SOCIALS.map(link => (
                    <Stack key={link.name} direction="row" alignItems="center">
                        {link.icon}
                        <Link component="span" variant="body2" color="text.primary" noWrap>
                            {link?.name}
                        </Link>
                    </Stack>
                ))}
            </Stack>
        </Card>
    )
}

export default ProfileSocialInfo

const IconStyle = {
    width: 20,
    height: 20,
    flexShrink: 0,
    marginRight: theme => theme.spacing(2)
};