import { useDispatch } from 'react-redux';
import AddUpdateZATCAOnboarding from './add-update/AddUpdateZATCAOnboarding';

const ZATCAIntegerations = () => {
  const dispatch = useDispatch();
  return (
    <>
      <AddUpdateZATCAOnboarding />
    </>
  );
};

export default ZATCAIntegerations;
