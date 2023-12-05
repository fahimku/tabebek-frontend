import { addDoc, collection } from '@firebase/firestore';
import { firestore } from './FireBaseConfig';

const handleSubmit = (testdata) => {
  const ref = collection(firestore, 'test_data'); // Firebase creates this automatically
  console.log(ref)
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
