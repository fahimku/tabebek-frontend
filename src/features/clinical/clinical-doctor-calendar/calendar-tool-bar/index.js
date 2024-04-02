import { Box, Button } from '@mui/material';
import React from 'react';

const CalendarToolBar = (props) => {
  console.log(props);
  return (
    <div>
      {props?.views?.map((i) => {
        return <Button onClick={() => props?.onView(i)}>{i}</Button>;
      })}
      {/* <div className="custom-toolbar">
        <span className="toolbar-label">{label}</span>
        <button className="toolbar-button" onClick={() => onNavigate('TODAY')}>
          Today
        </button>
        <button className="toolbar-button" onClick={() => onNavigate('PREV')}>
          Prev
        </button>
        <button className="toolbar-button" onClick={() => onNavigate('NEXT')}>
          Next
        </button>
        <button className="toolbar-button" onClick={() => onView('day')}>
          Day
        </button>
        <button className="toolbar-button" onClick={() => onView('week')}>
          Week
        </button>
        <button className="toolbar-button" onClick={() => onView('month')}>
          Month
        </button>
      </div> */}
    </div>
  );
};

export default CalendarToolBar;
