import { Grid } from "@mui/material"
import CustomerDetails from "./CustomerDetails"
import VendorDetails from "./VendorDetails"
import { useForm } from "react-hook-form"
import { currentTime, getToday } from "src/constants/helper"
import PurchaseBillOrderItemsTable from "./PurchaseBillOrderItemsTable"
import { useSelector } from "react-redux"

const PurchaseBillDetails = () => {
    const { purchaseOrderBill  } = useSelector(state => state.PurchaseBillSlice)
    const { watch , setValue ,control } = useForm({
        defaultValues: {
            business_unit_id: "",
            customer_name: "",
            vendor_name: "",
            vendor_email: "",
            vendor_phone: "",
            edit_date_time: false,
            create_date: getToday(),
            create_time:currentTime()
        }
    })
  return (
      <>
          <Grid
              container 
              spacing={2}
              component="form" p={2}
              noValidate
          >
              <Grid item xs={12} lg={6}>
                  <VendorDetails watch={watch} setValue={setValue} control={control} />
              </Grid>
              <Grid item xs={12} lg={6}>
                  <CustomerDetails watch={watch} setValue={setValue} control={control} />
              </Grid>
              <Grid item xs={12}>
                  <PurchaseBillOrderItemsTable
                      tableData={purchaseOrderBill?.items}
                  />
              </Grid>
          </Grid>
      </>
  )
}

export default PurchaseBillDetails