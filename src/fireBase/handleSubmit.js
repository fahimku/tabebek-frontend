import { addDoc, collection } from '@firebase/firestore';
import { firebaseApp } from './FireBaseConfig';

const handleSubmit = (testdata) => {
  const ref = collection(firebaseApp, 'test_data'); // Firebase creates this automatically
  console.log(ref);
  let data = {
    testData: testdata,
  };
  try {
    addDoc(ref, data);
  } catch (err) {
    console.log(err);
  }
};
export default handleSubmit;
