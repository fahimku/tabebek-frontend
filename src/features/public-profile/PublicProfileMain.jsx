import { Box, Card, styled, Tab, Tabs } from "@mui/material";
import { boxWrapper } from "src/services/shared/sharedStyle";
import ProfileHeader from "./components/ProfileHeader";
import ProfileCover from "./components/ProfileCover";
import { useSelector } from "react-redux";
import Profile from "./components/Profile";
import ProfileFollowers from "./components/ProfileFollowers";
import ProfileFriends from "./components/ProfileFriends";
import ProfileGallery from "./components/ProfileGallery";
import { useState } from "react";
import { capitalCase } from "change-case";
import { AccountBox, Favorite, People, PermMedia } from "@mui/icons-material";


const TabsWrapperStyle = styled('div')(({ theme }) => ({
    zIndex: 9,
    bottom: 0,
    width: '100%',
    display: 'flex',
    position: 'absolute',
    backgroundColor: theme.palette.background.paper,
    [theme.breakpoints.up('sm')]: {
        justifyContent: 'center'
    },
    [theme.breakpoints.up('md')]: {
        justifyContent: 'flex-end',
        paddingRight: theme.spacing(3)
    }
}));

const PublicProfileMain = () => {
    const { userData } = useSelector((state) => state.AuthSlice);

    const [currentTab, setCurrentTab] = useState('profile');

    const PROFILE_TABS = [
        {
            value: 'profile',
            icon: <AccountBox sx={{ width: 20, height: 20 }} />,
            component: <Profile />
        },
        {
            value: 'followers',
            icon: <Favorite sx={{ widyh: 20, height: 20 }} />,
            component: <ProfileFollowers />
        },
        {
            value: 'friends',
            icon: <People sx={{ width: 20, height: 20 }} />,
            component: <ProfileFriends />
        },
        {
            value: 'gallery',
            icon: <PermMedia sx={{ width: 20, height: 20 }} />,
            component: <ProfileGallery />
        }
    ];

    const handleChangeTab = (event, newValue) => {
        setCurrentTab(newValue);
    };


    return (
        <div>
            <Box sx={boxWrapper}>
                <ProfileHeader />
                <Card sx={{ height: 280, position: "relative", mb: 3 }} >
                    <ProfileCover profile={userData} />
                    <TabsWrapperStyle>
                        <Tabs
                            value={currentTab}
                            scrollButtons="auto"
                            variant="scrollable"
                            allowScrollButtonsMobile
                            onChange={handleChangeTab}
                        >
                            {PROFILE_TABS.map((tab) => (
                                <Tab disableRipple key={tab.value} value={tab.value} icon={tab.icon} label={capitalCase(tab.value)} />
                            ))}
                        </Tabs>
                    </TabsWrapperStyle>
                </Card>
                {PROFILE_TABS.map((tab) => {
                    const isMatched = tab.value === currentTab;
                    return isMatched && <Box key={tab.value}>{tab.component}</Box>;
                })}
            </Box>
        </div>
    )
}

export default PublicProfileMain