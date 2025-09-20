import React from 'react';
import { Box, Button, Checkbox, FormControl, FormControlLabel, InputLabel, MenuItem, Select, TextField, Typography } from '@mui/material';

const My_preference = () => {
  const [filter, setFilter] = React.useState('Show all messages');
  const [notificationPeriod, setNotificationPeriod] = React.useState(1);
  const [noSignature, setNoSignature] = React.useState(true);
  const [buttonDisabled, setButtonDisabled] = React.useState(true); // Initially disabled since notificationPeriod is 1

  // This effect runs whenever notificationPeriod changes
  React.useEffect(() => {
    // Disable the button if notificationPeriod is 1
    setButtonDisabled(notificationPeriod === 1);
  }, [notificationPeriod]);

  const handleFilterChange = (event) => {
    setFilter(event.target.value);
  };

  const handleNotificationPeriodChange = (event) => {
    setNotificationPeriod(Number(event.target.value)); // Ensure the value is a number
  };

  const handleNoSignatureChange = (event) => {
    setNoSignature(event.target.checked);
  };

  const handleSubmit = () => {
    // Handle the form submission here
    console.log('Preferences Updated:', { filter, notificationPeriod, noSignature });
  };

  return (
    <Box sx={{ maxWidth: 400,  padding: 2 }}>
      <FormControl fullWidth sx={{ mb: 2 }}>
        <InputLabel id="filter-label">Default Filter for Inbox Messages</InputLabel>
        <Select
          labelId="filter-label"
          id="filter"
          value={filter}
          onChange={handleFilterChange}
          label="Default Filter for Inbox Messages"
        >
          <MenuItem value="Show all messages">Show all messages</MenuItem>
          <MenuItem value="Show unread messages">Show unread messages</MenuItem>
          <MenuItem value="Show important messages">Show important messages</MenuItem>
        </Select>
      </FormControl>

      <FormControl fullWidth sx={{ mb: 2 }}>
        <TextField
          id="notification-period"
          label="Action Notification Period"
          type="number"
          value={notificationPeriod}
          onChange={handleNotificationPeriodChange}
          InputProps={{ inputProps: { min: 1, max: 52 } }}
          sx={{ mb: 1 }}
        />
        <Typography variant="caption">Weeks</Typography>
      </FormControl>

      <FormControlLabel
        control={<Checkbox checked={noSignature} onChange={handleNoSignatureChange} />}
        label="I do not want to specify a signature"
      />

      <Typography variant="body2" sx={{ mt: 2 }}>
        Please NOTE: The portal will time out your session after 20 minutes of inactivity.
      </Typography>

      <Button
        variant="contained"
        color="primary"
        onClick={handleSubmit}
        sx={{ mt: 2 }}
        disabled={buttonDisabled}
      >
        Update Preferences
      </Button>
    </Box>
  );
};

export default My_preference;
