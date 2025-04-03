import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import ReferralsMain from './ReferralsMain'
import AddUpdateReferralSettings from './AddUpdateReferralSettings'
import { useDispatch } from 'react-redux'
import { handleAddUpdateReferral } from './config/ReferralSettingSlice'
const AddUpdateReferralSettingMain = () => {

    const dispatch = useDispatch();

    const { addReferral } = useSelector(state => state.ReferralSettingSlice);
    useEffect(() => {
        dispatch(handleAddUpdateReferral(false))
    }, [])
    return (
        addReferral ? <AddUpdateReferralSettings /> : <ReferralsMain />
    )
}

export default AddUpdateReferralSettingMain