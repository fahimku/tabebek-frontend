// import React, { useState, useEffect } from 'react';
// import { onMessageListener } from './FireBaseConfig';
// import { toast } from 'react-toastify';

// const TestUse = () => {
//   const [notification, setNotification] = useState();
//   const notify = () => toast(<ToastDisplay />);

//   function ToastDisplay() {
//     return (
//       <div>
//         <p>
//           <b>{notification?.title}</b>
//         </p>
//         <p>{notification?.body}</p>
//       </div>
//     );
//   }

//   useEffect(() => {
//     if (notification?.title) {
//       notify();
//     }
//   }, [notification]);

//   onMessageListener()
//     .then((payload) => {
//       setNotification(payload?.notification);
//     })
//     .catch((err) => console.log('failed: ', err));
//   return (
//     <div>
//       <ul>
//         <li>{notification?.title}</li>
//         <li>{notification?.body}</li>
//       </ul>
//     </div>
//   );
// };

// export default TestUse;

import { useRef } from 'react';
import handleSubmit from './handleSubmit';

function TestUse() {
  const dataRef = useRef('');

  const submithandler = (e) => {
    e.preventDefault();
    handleSubmit(dataRef.current.value);
    dataRef.current.value = '';
  };

  return (
    <div className="App">
      <form onSubmit={submithandler}>
        <input type="text" ref={dataRef} />
        <button type="submit">Save</button>
      </form>
    </div>
  );
}

export default TestUse;
