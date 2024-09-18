import { useContext } from 'react';
import { CollapseDrawerContext } from 'src/context/CollapseDrawerContext';

// ----------------------------------------------------------------------

const useCollapseDrawer = () => useContext(CollapseDrawerContext);

export default useCollapseDrawer;
