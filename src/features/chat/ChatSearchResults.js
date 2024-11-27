import PropTypes from 'prop-types';
// material
import { List, Avatar, Typography, ListItemButton, ListItemText, ListItemAvatar } from '@mui/material';
import { useSelector } from 'react-redux';
import SearchNotFound from '../../components/SearchNotFound';

// ----------------------------------------------------------------------

ChatSearchResults.propTypes = {
  query: PropTypes.string,
  results: PropTypes.array,
  onSelectContact: PropTypes.func
};

export default function ChatSearchResults({ query, results, onSelectContact }) {
  const { loading } = useSelector((state) => state.ChatSlice);
  const isFound = results.length > 0;

  return (
    <List disablePadding>
      {loading ? (
        <Typography variant="body2" sx={{ px: 3, color: 'text.secondary' }}>
          Loading...
        </Typography>
      ) : (
        <>
          
            {results.map((result) => (
              <ListItemButton
                key={result.id}
                onClick={() => onSelectContact(result)}
                sx={{
                  py: 1.5,
                  px: 3
                }}
              >
                <ListItemAvatar>
                  <Avatar alt={result.name} src={result.avatar} />
                </ListItemAvatar>
                <ListItemText
                  primary={result.name}
                  primaryTypographyProps={{
                    noWrap: true,
                    variant: 'subtitle2'
                  }}
                  secondary={result.email}
                  secondaryTypographyProps={{
                    noWrap: true,
                    variant: 'body2',
                    color: 'textSecondary'
                  }}
                />
              </ListItemButton>
            ))}
          
        </>
      )}
    </List>
  );
}
