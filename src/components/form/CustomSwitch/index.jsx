import React, { useState } from 'react';
import Switch from 'react-switch';

const CustomSwitch = ({ value, onChange, labelJSX, key, ...props }) => {
  return (
    <label htmlFor={'switch_' + key || ''}>
      {labelJSX}
      <Switch
        {...props}
        checked={value}
        onChange={onChange}
        handleDiameter={28}
        offColor="#c1c1c1"
        onColor="#0e90a9"
        offHandleColor="#fff"
        onHandleColor="#fff"
        height={32}
        width={70}
        borderRadius={5}
        uncheckedIcon={<></>}
        checkedIcon={<></>}
        uncheckedHandleIcon={
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100%',
              fontSize: 16,
              outline: 'none !important',
              margin: '0',
              padding: '0 !important',
            }}
          >
            off
          </div>
        }
        checkedHandleIcon={
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100%',
              fontSize: 16,
              outline: 'none !important',
            }}
          >
            on
          </div>
        }
        className="react-switch"
        id="small-radius-switch"
      />
    </label>
  );
};

export default CustomSwitch;
