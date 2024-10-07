import React, { useMemo } from 'react';

import theme from './theme/theme1';
import { ThemeProvider } from '@mui/material/styles';
import { CssBaseline } from '@mui/material';

import { useTranslation } from 'react-i18next';
import { Slide, ToastContainer } from 'react-toastify';

import rtlPlugin from 'stylis-plugin-rtl';
import { CacheProvider } from '@emotion/react';
import createCache from '@emotion/cache';
import { prefixer } from 'stylis';

const withRoot = (Component) => {
  const WithRoot = (props) => {
    const { i18n } = useTranslation();
    document.body.dir = i18n.dir();

    // this is the most important part
    const cacheRtl = useMemo(() => {
      if (i18n.dir() === 'rtl') {
        return createCache({
          key: 'muirtl',
          stylisPlugins: [prefixer, rtlPlugin],
        });
      } else {
        return createCache({ key: 'css' });
      }
    }, [i18n.dir()]);

    return (
      <CacheProvider value={cacheRtl}>
        <ThemeProvider theme={theme}>
          <CssBaseline />
          <Component {...props} />
        </ThemeProvider>
        {/* <ToastContainer
          position="top-right"
          autoClose={800}
          hideProgressBar={true}
          newestOnTop
          closeOnClick
          transition={Slide}
          // progress="4"
          // pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="colored"
        /> */}
      </CacheProvider>
    );
  };

  return WithRoot;
};

export default withRoot;
