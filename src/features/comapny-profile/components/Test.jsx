import React, { useState, useEffect } from "react";
// import DateAdapter from "@mui/lab/AdapterDateFns";
// import DatePicker from "@mui/lab/DatePicker";
// import LocalizationProvider from "@mui/lab/LocalizationProvider";
// import TextField from "@mui/material/TextField";
// import InputLabel from "@mui/material/InputLabel";
// import MenuItem from "@mui/material/MenuItem";
// import FormControl from "@mui/material/FormControl";
// import Select from "@mui/material/Select";
// import enLocale from "date-fns/locale/en-GB";

function DatePickerComponent() {
  const [date, setDate] = useState(new Date());

  return (
    <div className="DatePickerComponent">
      {/* <TextField
        fullWidth
        size="small"
        type="date"
        focused
        label="Document Title"
        name="title"
        value={date}
        onChange={(e) => setDate(e.target.value)}
      /> */}
    </div>
  );
}

export default DatePickerComponent;
const value = {
  organization: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  business_unit: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  business_unit_porfile: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  business_unit_general_settings: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  business_unit_classification: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  business_unit_speciality: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  business_unit_calendar: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  business_unit_integration: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  business_unit_social_media: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  users: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  user_information: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  user_clinical_role: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  user_quick_settings: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  user_roster: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  user_incentives: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  taxes: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  payment_terms: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
  reminder_profile: {
    view: true,
    edit: true,
    delete: true,
    add: true,
  },
};
