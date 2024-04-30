import React from 'react'
import { useSelector } from 'react-redux';

const RecurringApptTable = () => {
    const { aptRecurringweek, recurringList } = useSelector((state) => state.AddUpdateApptSlice);
    console.log(recurringList);
  return (
    <>
    
    </>
  )
}

export default RecurringApptTable