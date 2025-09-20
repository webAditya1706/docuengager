import { Box, Button, Grid, TextField, Typography } from "@mui/material";
import moment from "moment";
import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import CustomDatePicker from "../components/CustomDatePicker";
import { My_Profile_Redux } from "../redux/ak_api_helper";

const My_Profile = () => {
  const dispatch = useDispatch();
  const test = useSelector((state) => state.ak.My_profile);
  const formatDate = (date) => moment(date).format("DD-MM-YYYY");
  let formatBirthDate = formatDate(test.BirthDate);
  console.log("jdufiuifugifg", formatBirthDate);
  const [formData, setFormData] = useState({
    MaidenName: test && test[0] && test[0].MaidenName,
    Hint: test && test[0] && test[0].WordHint,
    CurrentPassword: "",
    NewPassword: "",
    ConfirmPassword: "",
  });

  const changevalues = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  let obj12 = {
    accid: localStorage.getItem("agrno"),
    email: localStorage.getItem("Email"),
    password: localStorage.getItem("password"),
    portalUserEmail: "patrick.docusoft@outlook.com",
  };
  React.useEffect(() => {
    dispatch(My_Profile_Redux(obj12));
  }, []);

  return (
    <Box
      sx={{
        p: 3,
        maxWidth: 800,
        borderRadius: 1,
        backgroundColor: "#fff",
        border: "1px solid #ddd",
      }}
    >
      <Grid container spacing={2}>
        <Grid item xs={12} sm={6}>
          <CustomDatePicker value={formatBirthDate} />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Account Created"
            variant="outlined"
            fullWidth
            InputProps={{
              readOnly: true,
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Memorable Word"
            name="MaidenName"
            variant="outlined"
            fullWidth
            value={formData.MaidenName}
            onChange={changevalues}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            label="Hint"
            value={formData.Hint}
            variant="outlined"
            fullWidth
            name="Hint"
            onChange={changevalues}
          />
        </Grid>
        <Grid item xs={12}>
          <Typography variant="h6" sx={{ mb: 1 }}>
            Change Password
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Current Password"
            type="password"
            variant="outlined"
            fullWidth
            name="CurrentPassword"
            value={formData.CurrentPassword}
            onChange={changevalues}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="New Password"
            type="password"
            variant="outlined"
            fullWidth
            name="NewPassword"
            value={formData.NewPassword}
            onChange={changevalues}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            label="Confirm Password"
            type="password"
            variant="outlined"
            fullWidth
            name="ConfirmPassword"
            value={formData.ConfirmPassword}
            onChange={changevalues}
          />
        </Grid>
        <Grid item xs={12}>
          <Typography variant="caption">
            Please NOTE: The portal will time out your session after 20 minutes
            of inactivity.
          </Typography>
        </Grid>
        <Grid item xs={12}>
          <Button
            variant="contained"
            fullWidth
            sx={{
              mt: 2,
              backgroundColor: "#e57373",
              color: "#fff",
              "&:hover": { backgroundColor: "#f44336" },
            }}
          >
            Update Profile
          </Button>
        </Grid>
      </Grid>
    </Box>
  );
};

export default My_Profile;
