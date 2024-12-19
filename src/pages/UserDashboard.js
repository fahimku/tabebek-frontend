import React from 'react'
import Page from 'src/components/Page'
import UserDashboardMain from 'src/features/user-dashbaord/UserDashboardMain'

const UserDashboard = () => {
  return (
      <>
          <Page title="Tabebek User | Dashboard" >
              <UserDashboardMain />
        </Page>
      </>
  )
}

export default UserDashboard