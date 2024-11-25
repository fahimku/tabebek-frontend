import React, { StrictMode, Suspense } from 'react';
import ReactDom from 'react-dom/client';
import App from './App';
// import moment from 'moment';
// import 'moment-timezone';

// moment.tz.setDefault('Asia/Riyadh');

// react leflet
import 'leaflet/dist/leaflet.css';

// i18n
import './i18n/i18n';

// index scss
import './index.scss';

// react date picker
import 'react-datepicker/dist/react-datepicker.css';

// toastify css
import 'react-toastify/dist/ReactToastify.css';
// slick slider
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';

// progress circle css
import 'react-circular-progressbar/dist/styles.css';

// react phone number
import 'react-international-phone/style.css';

// highlight
import './utils/highlight';
import 'highlight.js/styles/atom-one-dark.css';

// editor
import 'react-quill/dist/quill.snow.css';
// import 'react-draft-wysiwyg/dist/react-draft-wysiwyg.css';

// react-big-calendar
import 'react-big-calendar/lib/css/react-big-calendar.css';

import { BrowserRouter } from 'react-router-dom';

// serviceworker
import * as serviceWorkerRegistration from './serviceWorkerRegistration';
import reportWebVitals from './reportWebVitals';

// store
import { Provider } from 'react-redux';
import store from './services/store';
import { PersistGate } from 'redux-persist/integration/react';
import { persistStore } from 'redux-persist';
import './assets/Global.css';
import { AuthProvider } from './context/AuthProvider';
import { HelmetProvider } from 'react-helmet-async';
import { SettingsProvider } from './context/SettingsContext';
import { CollapseDrawerProvider } from './context/CollapseDrawerContext';

const loadingMarkup = (
  <div style={{ height: '100vh', width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
    <h2>Loading...</h2>
  </div>
);

let persistor = persistStore(store);

const root = ReactDom.createRoot(document.getElementById('root'));

root.render(
  <HelmetProvider>
    <Suspense fallback={loadingMarkup}>
      <Provider {...{ store }}>
        <PersistGate loading={null} persistor={persistor}>
          <SettingsProvider>
            <CollapseDrawerProvider>
              <BrowserRouter>
                <AuthProvider>
                  {/* <StrictMode> */}
                  <App />
                  {/* </StrictMode> */}
                </AuthProvider>
              </BrowserRouter>
            </CollapseDrawerProvider>
          </SettingsProvider>
        </PersistGate>
      </Provider>
    </Suspense>
  </HelmetProvider>
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://cra.link/PWA
// serviceWorkerRegistration.unregister();

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
