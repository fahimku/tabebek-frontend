// hooks
import useAuth from 'src/hooks/useAuth';
//
import MAvatar from './@material-extend/MAvatar';
import createAvatar from './createAvatar';

// ----------------------------------------------------------------------

export default function MyAvatar({ ...other }) {
  const { user } = useAuth();

  return (
    <MAvatar
      src={user?.photoURL || ''}
      alt={user?.name || ''}
      color={user?.photoURL ? 'default' : createAvatar(user?.displayName)?.color || ''}
      {...other}
    >
      {createAvatar(user?.name)?.name || ''}
    </MAvatar>
  );
}
