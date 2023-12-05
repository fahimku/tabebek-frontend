import React from 'react';
import { Link } from 'react-router-dom';
import NotFound from '../../../assets/images/404.png';

const PageNotFound = () => {
  return (
    <div
      style={{
        width: '50%',
        margin: '2rem auto',
      }}
    >
      <img
        src={NotFound}
        style={{
          width: '100%',
        }}
        alt="404pageNotFound"
      />
      <p style={{ textAlign: 'center' }}>
        {/* Page not found <br /> */}
        <Link to="/dashboard">Go to Home </Link>
      </p>
    </div>
  );
};

export default PageNotFound;
