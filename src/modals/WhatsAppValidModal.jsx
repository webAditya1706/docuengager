import CloseIcon from "@mui/icons-material/Close";
import SendIcon from "@mui/icons-material/Send";
import { Box, Button, CircularProgress, Typography } from "@mui/material";
import Dialog from "@mui/material/Dialog";
import DialogContent from "@mui/material/DialogContent";
import DialogTitle from "@mui/material/DialogTitle";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import DocuTextField from "../cmp-utils/DocuTextField";
import CustomLoader from "../components/CustomLoader";
import {
  DeleteWhatappValidationOtp,
  GetPortalContactDetailsByEmail,
  SendWhatappValidOtp,
  SentWhatappValidationOtp,
} from "../redux/ak_api_helper";
import { setWhatsAppValidModal } from "../redux/modalSlice";

function WhatsAppValidModal({ open, Mobilenumber }) {
  const getWhatappNumber = useSelector(
    (state) => state.modals?.getWhatappNumber
  );

  const getWhatappUpdate = useSelector(
    (state) => state.modals?.getWhatappUpdate
  );
  const dispatch = useDispatch();
  const [sendbuttonVisible, setSendButtonVisible] = useState(true);
  const [otpLoding, sendOtpLoding] = useState(false);
  const [resendVisibleButton, setResendVisibleButton] = useState(false);
  const [values, setValues] = useState(Array(6).fill(""));
  // const [values, setValues] = useState(["", "", "", "", "", ""]);
  const [count, setCount] = useState(60);
  const [notificationMsgVisible, setNotificationMsgVisible] = useState(true);
  const [otp, setOtp] = useState(null);
  const [WhatsAppNumber, setWhatsAppNumber] = useState(null);
  const [tempWhatsAppNumber, setTempWhatsAppNumber] = useState(null);
  const [WhatsAppNumberUpdateTrue, setWhatsAppNumberUpdateTrue] = useState("");
  const [WhatsAppNumberUpdateFalse, setWhatsAppNumberUpdateFalse] =
    useState("");
  const [submitLoding, setSubmitLoding] = useState(false);

  useEffect(() => {
    setWhatsAppNumber(getWhatappNumber);
    setTempWhatsAppNumber(getWhatappNumber);

    if (getWhatappUpdate == true) {
      setWhatsAppNumberUpdateTrue("true");
    } else {
      setWhatsAppNumberUpdateFalse("false");
    }
  }, [open]);

  useEffect(() => {
    let interval;
    if (resendVisibleButton) {
      interval = setInterval(() => {
        setCount((prevCount) => prevCount - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendVisibleButton]);

  const handleClose = () => {
    setSubmitLoding(false);
    setOtp(null);
    setValues(Array(6).fill(""));
    setCount(60);
    setSendButtonVisible(true);
    setResendVisibleButton(false);
    setNotificationMsgVisible(true);
    dispatch(setWhatsAppValidModal(false));
    const obj1 = {
      phone: WhatsAppNumber ? WhatsAppNumber : getWhatappNumber,
    };

    dispatch(DeleteWhatappValidationOtp(obj1));
    setWhatsAppNumber(null);
  };

  const sendCode = async () => {
    if (WhatsAppNumber && WhatsAppNumber.length > 0) {
      setNotificationMsgVisible(true);
      const obj1 = {
        phone: WhatsAppNumber,
      };

      sendOtpLoding(true);
      const result = dispatch(SentWhatappValidationOtp(obj1));

      result
        .then((response) => {
          return response;
        })
        .then((data) => {
          if (data && data.data && data.data.status == 1) {
            toast.success("OTP sent successfully ! Plese Check Your WhatsApp");
            setValues(Array(6).fill(""));
            setSendButtonVisible(false);
            sendOtpLoding(false);
          } else if (data.data.status == 0) {
            sendOtpLoding(false);
            toast.error("OTP could not be sent. Please try again.");
          }
        })
        .catch((error) => {
          sendOtpLoding(false);
          console.log(error);
          toast.error(error);
        });

      setTimeout(() => {
        setResendVisibleButton(true);
        setNotificationMsgVisible(false);
      }, 1000);

      setTimeout(() => {
        setCount(60);
        setResendVisibleButton(false);
        setNotificationMsgVisible(false);

        const obj1 = {
          phone: WhatsAppNumber,
        };

        dispatch(DeleteWhatappValidationOtp(obj1));

        setOtp(null);
        setValues(Array(6).fill(""));
      }, 60000);
    } else {
      toast.error("Enter WhatsApp Number");
    }
  };

  const submitOtp = () => {
    setSubmitLoding(true);

    if (WhatsAppNumber && WhatsAppNumber.length > 0) {
      const obj1 = {
        phone: WhatsAppNumber,
        otp: otp,
        agrno: localStorage.getItem("accIdClient")
          ? localStorage.getItem("accIdClient")
          : "",
        userEmail: localStorage.getItem("EmailClient")
          ? localStorage.getItem("EmailClient")
          : "",
        password: localStorage.getItem("passwordClient")
          ? localStorage.getItem("passwordClient")
          : "",
        isTelUpdate: "true",
        telNumber: WhatsAppNumber,
      };

      const result = dispatch(SendWhatappValidOtp(obj1));
      result
        .then((response) => {
          return response;
        })
        .then((data) => {
          if (data && data.data && data.data.status == 1) {
            const contactObj = {
              accId: localStorage.getItem("accIdClient")
                ? localStorage.getItem("accIdClient")
                : "",
              username: localStorage.getItem("EmailClient")
                ? localStorage.getItem("EmailClient")
                : "",
              sPassword: localStorage.getItem("passwordClient")
                ? localStorage.getItem("passwordClient")
                : "",
            };

            dispatch(GetPortalContactDetailsByEmail(contactObj));

            toast.success("OTP verified successfully ");
            setSubmitLoding(false);
            setSendButtonVisible(true);
            setOtp(null);
            setValues(Array(6).fill(""));
            setOtp(null);
            dispatch(setWhatsAppValidModal(false));
            const obj1 = {
              phone: WhatsAppNumber,
            };
            dispatch(DeleteWhatappValidationOtp(obj1));
          } else {
            setSubmitLoding(false);
            toast.error("Invalid OTP or OTP expired");
            setOtp(null);
            setValues(Array(6).fill(""));
          }
        })
        .catch((error) => {
          console.log(error);
          toast.error(error);
          setSubmitLoding(false);
        });

      console.log("result", result);
      // setSubmitLoding(false)
    }
  };

  const handleChange = (e, index) => {
    const newValues = [...values];
    newValues[index] = e.target.value;
    setValues(newValues);
    const concatenatedString = newValues.join("");
    setOtp(concatenatedString);

    if (e.target.value.length === 1 && index < values.length - 1) {
      document.getElementById(`input-${index + 1}`).focus();
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace") {
      e.preventDefault(); // Prevent the default backspace behavior

      // Create a new array and clear the values up to the current index
      const newValues = [...values];
      newValues[index] = "";

      // Move cursor to the previous input if it's not the first one
      if (index > 0) {
        const prevInput = document.getElementById(`input-${index - 1}`);
        if (prevInput) prevInput.focus();
      }

      setValues(newValues);
    }
  };

  const handleTextChange = (event) => {
    setWhatsAppNumber(event.target.value);
  };

  return (
    <Dialog
      open={open}
      onClose={handleClose}
      aria-labelledby="alert-dialog-title"
      aria-describedby="alert-dialog-description"
      className="custom-modal"
      sx={{
        "& .MuiDialog-paper": {
          width: "60%",
          maxWidth: "400px",
          height: "300px",
        },
      }}
    >
      <Box className="d-flex align-items-center justify-content-between modal-head">
        <Box className="clearfix">
          <DialogTitle>{"Validated WhatsApp"}</DialogTitle>
        </Box>
        <Button onClick={handleClose} autoFocus>
          <CloseIcon />
        </Button>
      </Box>

      <DialogContent className="pt-2">
        {otpLoding && <CustomLoader />}

        <div>
          <DocuTextField
            defaultValue={getWhatappNumber}
            size={"small"}
            fieldLabel={"Enter WhatsApp Number"}
            onChange={handleTextChange}
            label={"Please enter your WhatsApp number with the country code"}
          />
          <div className="mt-2">
            {notificationMsgVisible ? <></> : ""}

            {sendbuttonVisible || notificationMsgVisible ? (
              <>
                <div className=" d-flex justify-content-between">
                  <Typography className="semibold d-flex align-items-center font-12 mt-1">
                    OTP SENT ! Plese Check Your WhatsApp
                  </Typography>

                  <Button
                    id="basic-button"
                    aria-haspopup="true"
                    className="btn-blue"
                    onClick={sendCode}
                    startIcon={<SendIcon />}
                  >
                    Send Code
                  </Button>
                </div>
              </>
            ) : (
              <>
                {resendVisibleButton ? (
                  <>
                    <div className=" d-flex justify-content-end">
                      <Button
                        id="basic-button"
                        aria-haspopup="true"
                        className="btn-blue"
                        // onClick={sendCode}
                      >
                        Resend Code In {count} Sec
                      </Button>
                    </div>
                  </>
                ) : (
                  <>
                    <div className=" d-flex justify-content-end">
                      <Button
                        id="basic-button"
                        aria-haspopup="true"
                        className="btn-blue"
                        onClick={sendCode}
                      >
                        Resent Code
                      </Button>
                    </div>
                  </>
                )}
              </>
            )}
          </div>
        </div>

        {sendbuttonVisible ? (
          ""
        ) : (
          <>
            <div>
              <div className="validation-container">
                {values.map((value, index) => (
                  <input
                    key={index}
                    id={`input-${index}`}
                    value={value}
                    onChange={(e) => handleChange(e, index)}
                    onKeyDown={(e) => handleKeyDown(e, index)}
                    className="validation-input"
                    maxLength={1}
                  />
                ))}
              </div>
              <div className="d-flex justify-content-end">
                <Button
                  id="basic-button"
                  className="btn-blue mt-3"
                  onClick={submitOtp}
                >
                  Submit
                  {submitLoding && (
                    <CircularProgress
                      size={20}
                      sx={{ marginLeft: "10px", color: "#D41B20" }}
                    />
                  )}
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export default WhatsAppValidModal;
