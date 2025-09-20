import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogContentText from "@mui/material/DialogContentText";
import FormControlLabel from "@mui/material/FormControlLabel";
import Grid from "@mui/material/Grid";
import Link from "@mui/material/Link";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import CircularProgress from "@mui/material/CircularProgress";
import React, { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import { toast } from "react-toastify";
import {
  default as animation,
  default as logo,
} from "../../assets/images/login.svg";

import DocuTextField from "../../cmp-utils/DocuTextField";
import Copyright from "../../components/Copyright";
import { dsdesktopwebservice, portalMydocusoftSiteURL, portalUser } from "../../redux/AxiosInstance";
import { setOnBoardingDetails } from "../../redux/dev_chetan_slice";

const ClientLogin = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const Code = searchParams.get("Code") ?? searchParams.get("code");
  console.log("🚀 ~ ClientLogin.jsx:33 ~ Code:", Code)
  const LoginCredential = searchParams.get("LoginCredential");
  const LazyAnimation = React.lazy(() =>
    import("../../assets/images/login.svg")
  );

  const [clientLogo, setClientLogo] = useState(
    `${portalMydocusoftSiteURL}ClientArea/${Code}/logo.png`
  );

  const [openForgotPassord, setOpenForgotPassord] = React.useState(false);
  const [imageExists, setImageExists] = useState(null);
  const [isLogging, setIsLogging] = useState(false);
  const [formData, setFormData] = useState({
    Email: "",
    password: "",
  });

  useEffect(() => {
    console.log("🚀 ~ ClientLogin.jsx:50 ~ Code:", Code)
    if (Code) {
      requestIdleCallback(() => {
        const img = new Image();
        img.src = clientLogo;
        img.onload = () => setImageExists(true);
        img.onerror = () => setImageExists(false);
      });
    }
  }, [Code]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    // console.log('data', name, value, formData);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData?.Email.trim().length === 0)
      return toast.error("Email field is required");
    if (formData?.password.trim().length === 0)
      return toast.error("Password field is required");

    let obj = {
      accId: Code ? Code : "9001",
      email: formData.Email.trim(),
      password: btoa(formData.password.trim()),
    };
    LoginDetail(obj);
  };

  const ReloadFun = (url) => {
    setTimeout(() => {
      window.location.href = url;
    }, 500);
  };

  const Json_Portal_GetClientListByEmail = async () => {
    try {
      const res = await dsdesktopwebservice.post("/Json_Portal_GetClientListByEmail", {
        agrno: localStorage.getItem("accIdClient"),
        ContactEmail: localStorage.getItem("EmailClient"),
      });
      setIsLogging(false);
      if (res) {
        // navigate("/client/portalmessage/inboxes");
        ReloadFun("/client/portalmessage/unread-messages");
      }
      console.log("onboarding_process_1", res.data.d);
      if (
        res.data &&
        res.data.d &&
        JSON.parse(res.data.d) &&
        JSON.parse(res.data.d).ContactList.length > 0
      ) {
        console.log("onboarding_process_1 parse", JSON.parse(res.data.d));
        dispatch(
          setOnBoardingDetails({
            name: "clientListByEmail",
            value: JSON.parse(res.data.d).ContactList,
          })
        );
      } else {
      }
    } catch (error) {
      console.error(
        "Error while calling Json_Portal_GetClientListByEmail",
        error
      );
    }
  };

  async function LoginDetail(obj) {
    setIsLogging(true);
    // console.log(obj,"data")
    try {
      const res = await portalUser.post("/PortalUserLoginNew_Json", obj);
      if (res.data.d === true) {
        localStorage.clear();
        localStorage.setItem("LoginClient", true);
        localStorage.setItem("accIdClient", obj.accId);
        localStorage.setItem("EmailClient", obj.email);
        localStorage.setItem("passwordClient", obj.password);
        // toast.success("Client login success");
        Json_Portal_GetClientListByEmail();
      } else {
        toast.error("Invalid Credentials!!");
        setIsLogging(false);
      }
    } catch (err) {
      console.log("Error while calling Json_GetAgreementList", err);
      setIsLogging(false);
    }
  }

  const handleClickOpenForgotPassord = () => {
    setOpenForgotPassord(true);
  };

  const handleCloseForgotPassord = () => {
    setOpenForgotPassord(false);
  };

  const handleKeyDown = (event) => {
    if (event.key === "Enter") {
      handleSubmit(event);
    }
  };

  const handleLoginCredential = () => {    
    if (!LoginCredential) return;

    try {
      const decoded = atob(LoginCredential); // decode base64
      const parsed = JSON.parse(decoded); // parse JSON

      console.log("🚀 Decoded data:", parsed, parsed?.EmailClient);

      // ✅ Set each key-value in localStorage
      localStorage.setItem("EmailClient", parsed?.EmailClient);
      localStorage.setItem("LoginClient", parsed?.LoginClient); // boolean → string
      localStorage.setItem("accIdClient", parsed?.accIdClient);
      localStorage.setItem("passwordClient", parsed?.passwordClient); // already encoded
      ReloadFun("/client/pmrv");
    } catch (error) {
      console.error("❌ Failed to parse login credential:", error);
    }
  };

  useEffect(handleLoginCredential, [LoginCredential]);

  return (
    <Box>
      <Grid container spacing={2} className="mt-0">
        <Grid
          item
          xs={12}
          sm={8}
          md={6}
          className="d-flex align-items-center flex-column m-3 m-sm-0 "
        >
          <Box className="login-head">
            {imageExists ? (
              <img
                src={clientLogo}
                alt="clientLogo"
                srcset=""
                loading="lazy"
                className="w-100"
                decoding="async"
              />
            ) : (
              <img
                src={logo}
                alt="demo_client_logo"
                loading="lazy"
                className="w-100"
              />
            )}
          </Box>

          <Box
            component="form"
            onSubmit={handleSubmit}
            onKeyDown={handleKeyDown}
            noValidate
          >
            <Box className="left-side-login">
              <Box className="inner-left-side-bar mt-auto">
                <Typography variant="h2" className="mb-3">
                  Login to your account
                </Typography>
                <DocuTextField
                  type={"text"}
                  fieldLabel={"Email Address"}
                  fieldName={"Email"}
                  size={"small"}
                  fieldValue={formData.Email}
                  onChange={handleInputChange}
                />
                <DocuTextField
                  type={"password"}
                  size={"small"}
                  fieldLabel={"Password"}
                  fieldName={"password"}
                  fieldValue={formData.password}
                  onChange={handleInputChange}
                />

                <Box className="d-flex align-items-center justify-content-between mb-2">
                  <FormControlLabel
                    className="font-12"
                    control={
                      <Checkbox value="remember" className="text-blue" />
                    }
                    label="Remember me"
                  />
                  <Link
                    onClick={handleClickOpenForgotPassord}
                    variant="body2"
                    className="pointer font-12 text-decoration-none text-black"
                  >
                    Forgot password?
                  </Link>
                </Box>

                <Button
                  type="submit"
                  fullWidth
                  className="btn-blue"
                  disabled={isLogging}
                >
                  {isLogging ? (
                    <>
                      <CircularProgress
                        size={20}
                        sx={{ color: "white", marginRight: 1 }}
                      />
                      Logging in...
                    </>
                  ) : (
                    "Sign In"
                  )}
                </Button>
              </Box>
              <Box className="mt-auto">
                <Copyright sx={{ mt: 2, mb: 2 }} />
                <Box className="text-center">
                  <Link
                    href="https://www.docusoft.net/terms/"
                    target="_blank"
                    className="text-blue sembold px-3"
                  >
                    Terms & Condition
                  </Link>
                  <Link
                    href="https://www.docusoft.net/privacy-policy/"
                    target="_blank"
                    className="text-blue sembold px-3"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="#"
                    className="text-blue sembold px-3"
                    target="_blank"
                  >
                    Help
                  </Link>
                </Box>
              </Box>
            </Box>
          </Box>
        </Grid>
        <Grid item xs={12} sm={4} md={6} className="right-side-login">
          <Box className="text-center">
            <img
              src={animation}
              alt="animation"
              className="d-block img-fluid"
              loading="lazy"
              decoding="async"
            />
          </Box>
        </Grid>
      </Grid>

      <Dialog
        open={openForgotPassord}
        onClose={handleCloseForgotPassord}
        aria-labelledby="alert-dialog-title"
        aria-describedby="alert-dialog-description"
      >
        <Box className="d-flex align-items-center justify-content-between modal-head">
          <Box className="dropdown-box">
            <Typography variant="h4" className="font-18 bold text-black">
              Fogot Password?
            </Typography>
          </Box>
          {/*  */}
          <Button onClick={handleCloseForgotPassord} className="min-width-auto">
            <span className="material-symbols-outlined text-black">cancel</span>
          </Button>
        </Box>
        <DialogContent>
          <DialogContentText id="alert-dialog-description">
            <Box className="text-center mb-4">
              <img src={logo} alt="logo" width={160} />
            </Box>

            <div className="alert alert-success" role="alert">
              <p className="font-12 mb-0">
                Enter your email and instructions will be sent to you!
              </p>
            </div>

            <Box className="d-fle mb-4">
              <TextField
                label="Email"
                variant="outlined"
                className="w-100 mb-3 form-control"
              />
              <Button
                variant="contained"
                size="small"
                className="btn-blue w-100"
              >
                Send Reset Link
              </Button>
            </Box>
          </DialogContentText>
        </DialogContent>
      </Dialog>
    </Box>
  );
};

export default ClientLogin;
