import { Add } from '@mui/icons-material'
import { Box, Grid } from '@mui/material'
import { t } from 'i18next'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import MuiAutoComplete from 'src/components/form/MuiAutoComplete'
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn'
import MuiTextField from 'src/components/form/MuiTextField'
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle'
import ReferralsListTable from './ReferralsListTable'
import AddUpdateModel from './AddUpdateModel'
import { useDispatch } from 'react-redux'
import { GetReferralSettings } from './config/ReferralSettingApi'
import { handleAddUpdateReferral } from './config/ReferralSettingSlice'
import { useSelector } from 'react-redux'

const ReferralsMain = () => {

    const dispatch = useDispatch()
    const { referralSettingsList, addReferral } = useSelector(state => state.ReferralSettingSlice);

    const { control, setValue, handleSubmit, watch } = useForm({
        defaultValues: {
            name: "",
            type: "",
            status: '',
            code: ""
        }
    })

    const [open, setOpen] = useState(false)
    const [filteredData, setFilteredData] = useState([]);


    const fetchList = () => {
        dispatch(GetReferralSettings())
    }
    useEffect(() => {
        dispatch(handleAddUpdateReferral(false))
        fetchList()
    }, [addReferral])
    useEffect(() => {
        // Initialize filtered data with full list
        setFilteredData(referralSettingsList)
    }, [referralSettingsList])

    const handleFilters = (data) => {
        const filtered = referralSettingsList.filter(item => {
            const codeMatch = !data.code || item.code?.toString().toLowerCase().includes(data.code.toLowerCase())
            const nameMatch = !data.name || item.name?.toString().toLowerCase().includes(data.name.toLowerCase())
            const typeMatch = !data.type || item.type?.toString().toLowerCase() === data.type.toLowerCase()
            const statusMatch = !data.status || item.status?.toString().toLowerCase() === data.status.toLowerCase()

            return codeMatch && nameMatch && typeMatch && statusMatch
        })
        setFilteredData(filtered)
    }




    const filters = (
        <Grid container noValidate spacing={2} marginTop component={"form"} onSubmit={handleSubmit(data => handleFilters(data))}  >
            <Grid item xs={12} md={3} xl={2}>
                <MuiTextField
                    name="code"
                    label={t('Code')}
                    placeholder={t('123456')}
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>
            <Grid item xs={12} md={3} xl={2}>
                <MuiTextField
                    name="name"
                    label={t('name')}
                    placeholder={t('name')}
                    control={control}
                    rules={{
                        required: false,
                    }}
                />
            </Grid>

            <Grid item xs={12} md={3} xl={2} >
                <MuiAutoComplete
                    name="type"
                    label={t('Type')}
                    control={control}
                    list={['External', 'Internal']}
                    getOptionLabel={(option) => option || ''}
                    changehandler={(data) => {
                        setValue('type', data);
                    }}
                    rules={{
                        required: false
                    }}
                />
            </Grid>
            <Grid item xs={12} md={3} xl={2}>
                <MuiAutoComplete
                    name="status"
                    label={t("Status")}
                    getOptionLabel={option => option}
                    list={["Active", "Inactive"]}
                    control={control}
                    rules={{
                        required: false
                    }}
                />
            </Grid>
            <Grid item xs={12} md={3} xl={2}>
                <MuiSubmitBtn variant='outlined' text={t("filter")} type="submit" />
            </Grid>
        </Grid>
    )


    return (
        <>
            <Box>
                <TitleWrapper>
                    <HeadTitle>{t("Referrals")}</HeadTitle>
                    <Wrapper>
                        <MuiSubmitBtn
                            text={t("new")}
                            type="button"
                            width="5rem"
                            height="2rem"
                            textSize="16px"
                            startIcon={<Add />}
                            onClick={() => {
                                // setOpen(true);
                                dispatch(handleAddUpdateReferral(true))
                            }}
                        />
                    </Wrapper>
                </TitleWrapper>
            </Box>
            {filters}
            <ReferralsListTable fetchList={fetchList} referralSettingsList={filteredData} />
            {open && <AddUpdateModel {...{ open, setOpen, fetchList, updateData: false, id: null }} />}
        </>
    )
}

export default ReferralsMain