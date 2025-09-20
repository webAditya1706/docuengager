import React, { useState } from 'react';
import { Checkbox, TextField, FormControlLabel, Box } from '@mui/material';
import QRCode from 'qrcode.react';
import { useDispatch } from 'react-redux';
import { Two_Factor_Authentication1 } from '../redux/ak_api_helper';

const Two_Factor_Authentication = () => {

    const dispatch = useDispatch();
    // const reqObj = useLocalStorage("required");


    let obj12 = {
        accid: localStorage.getItem("agrno"),
        email: localStorage.getItem("Email"),
        password: localStorage.getItem("password"),
        portalUserEmail: "patrick.docusoft@outlook.com",
        state:false,
        key:'',
      };
      React.useEffect(() => {
        dispatch(Two_Factor_Authentication1(obj12));
      }, []);
  const [checked, setChecked] = useState(false);

  const handleCheckboxChange = (event) => {
    setChecked(event.target.checked);
  };

  return (
    <Box sx={{ padding: 2 }}>
      <FormControlLabel
        control={<Checkbox checked={checked} onChange={handleCheckboxChange} />}
        label="Show QR Code"
      />
      {checked && (
        <Box sx={{ marginTop: 2, textAlign: 'center' }}>
          <QRCode value="https://example.com" size={128} />
          <TextField
            label="Google Authentication Pin"
            variant="outlined"
            margin="normal"
            fullWidth
            sx={{ marginTop: 2 }}
          />
        </Box>
      )}
    </Box>
  );
};

export default Two_Factor_Authentication;
