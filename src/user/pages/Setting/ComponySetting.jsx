import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import EmailIcon from "@mui/icons-material/Email";
import HttpsIcon from "@mui/icons-material/Https";
import LanguageIcon from "@mui/icons-material/Language";
import SaveIcon from "@mui/icons-material/Save";
import TabContext from "@mui/lab/TabContext";
import TabList from "@mui/lab/TabList";
import TabPanel from "@mui/lab/TabPanel";
import { Box, Button, Checkbox, Grid, Typography, styled } from "@mui/material";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import Tab from "@mui/material/Tab";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import DocuTextField from "../../../cmp-utils/DocuTextField";
import { Json_GetAgreementListDetails_Redux1 } from "../../../redux/ak_api_helper";

function ComponySetting({ onCompanyDataChange }) {
  const [value, setValue] = React.useState("1");
  const [avatarSrc, setAvatarSrc] = useState("/static/images/avatar/1.jpg");
  const dispatch = useDispatch();
  const { AgreementListDetails } = useSelector((state) => state.ak);
  console.log("Aggrement List Detailas", AgreementListDetails);
  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  useEffect(() => {
    dispatch(Json_GetAgreementListDetails_Redux1(obj1));
  }, []);

  useEffect(() => {
    if (AgreementListDetails) {
      return onCompanyDataChange(AgreementListDetails.vAgreementNo);
    }
  }, [AgreementListDetails, onCompanyDataChange]);

  const obj1 = {
    agrno: localStorage.getItem("agrno")
      ? localStorage.getItem("agrno")
      : "0003",
    Email: localStorage.getItem("Email")
      ? localStorage.getItem("Email")
      : "patrick@docusoft.net",
    password: localStorage.getItem("password")
      ? localStorage.getItem("password")
      : "UGF0cmljazEyMy4=",
  };

  const selecFiles = (event) => {
    const file = event.target.files[0];

    console.log("FIle Sizes", file.size);
    if (file && file.size <= 2097152) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setAvatarSrc(e.target.result);
      };

      reader.readAsDataURL(file);
    } else {
      toast.error("Please select an image with Size is less than 2Mb");
    }
  };
  const VisuallyHiddenInput = styled("input")({
    clip: "rect(0 0 0 0)",
    clipPath: "inset(50%)",
    height: 1,
    overflow: "hidden",
    position: "absolute",
    bottom: 0,
    left: 0,
    whiteSpace: "nowrap",
    width: 1,
  });

  const base64String = AgreementListDetails.Logo; // Replace with your Base64 string
  const format = "png";

  return (
    <>
      <Box className="white-box">
        <Box
          sx={{ width: "100%", typography: "body1" }}
          className="custom-tabs"
        >
          <TabContext value={value}>
            <Box>
              <TabList
                onChange={handleChange}
                aria-label="lab API tabs example"
                className="flex-wrap-tabs"
              >
                <Tab label="E-Mail-Settings" value="1" />
                <Tab label="Terms And Conditions" value="2" />
              </TabList>
            </Box>

            <Box>
              <TabPanel value="1">
                <>
                  <Grid container rowSpacing={0} columnSpacing={5}>
                    <Grid item xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                      <Box>
                        <DocuTextField
                          label={"Portal Id"}
                          size="small"
                          fullWith
                        />
                        <DocuTextField
                          type={"text"}
                          label={"Name"}
                          size="small"
                          fullWith
                          fieldValue={
                            AgreementListDetails.vCustomerName
                              ? AgreementListDetails.vCustomerName
                              : ""
                          }
                        />
                        <DocuTextField
                          type={"text"}
                          label={"WebSite"}
                          size="small"
                          fullWith
                          fieldValue={
                            AgreementListDetails.Website
                              ? AgreementListDetails.Website
                              : ""
                          }
                        />
                      </Box>

                      <Box>
                        <Typography
                          className="font-16 title lato-medium text-uppercase mt-2"
                          // variant="Body2"
                        >
                          Ftp Mode
                        </Typography>

                        {/* <hr /> */}

                        <FormControl>
                          <RadioGroup
                            row
                            aria-labelledby="demo-row-radio-buttons-group-label"
                            name="row-radio-buttons-group"
                          >
                            <FormControlLabel
                              value="Active"
                              control={
                                <Radio
                                  checked={
                                    AgreementListDetails.PassiveMode !== true
                                      ? true
                                      : false
                                  }
                                />
                              }
                              label="Active"
                            />

                            <FormControlLabel
                              control={
                                <Radio
                                  checked={
                                    AgreementListDetails.PassiveMode === true
                                      ? true
                                      : false
                                  }
                                />
                              }
                              label="Passive"
                              value="Passive"
                            />
                          </RadioGroup>
                        </FormControl>
                        <hr />
                      </Box>
                    </Grid>

                    <Grid item xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                      <Box className=" mt-2">
                        <FormControlLabel
                          className="custom-checkbox"
                          control={
                            <Checkbox
                              checked={
                                AgreementListDetails.ApplyApproval == true
                                  ? true
                                  : false
                              }
                              size="small"
                            />
                          }
                          label="Generate Approval Code"
                        />
                        <FormControlLabel
                          className="custom-checkbox"
                          control={
                            <Checkbox
                              checked={
                                AgreementListDetails.ForApprovalTick == true
                                  ? true
                                  : false
                              }
                              size="small"
                            />
                          }
                          label="Always For Approval"
                        />

                        <FormControlLabel
                          className="custom-checkbox"
                          control={
                            <Checkbox
                              checked={
                                AgreementListDetails.PublishFromUser == true
                                  ? true
                                  : false
                              }
                              size="small"
                            />
                          }
                          label="Always Publish From User"
                        />

                        <FormControlLabel
                          className="custom-checkbox"
                          control={
                            <Checkbox
                              checked={
                                AgreementListDetails.ShowAttachments == true
                                  ? true
                                  : false
                              }
                              size="small"
                            />
                          }
                          label="Show Attachment On Login"
                        />
                      </Box>

                      <DocuTextField
                        size={"small"}
                        fieldLabel={"number"}
                        label={"Send Reminders"}
                        fieldValue={
                          AgreementListDetails.ReminderInDays
                            ? AgreementListDetails.ReminderInDays
                            : ""
                        }
                      />
                    </Grid>

                    <Grid item xs={12} sm={12} md={4} lg={4} xl={4} xxl={4}>
                      <span className=" Request_Detailas mt-1">
                        Logo Size Limit 2 Mb
                      </span>
                      <Box
                        sx={{
                          border: "1px solid #ccc",
                          borderRadius: "5px",
                          marginTop: "10px",
                          height: "140px",
                          justifyContent: "center",
                          alignItems: "center",
                        }}
                      >
                        <img
                          src={`data:image/${format};base64,${base64String}`}
                          alt="User signature"
                          style={{ width: "100%", height: "100%" }}
                        />
                        
                      </Box>

                      <Box className=" d-flex justify-content-end mt-2">
                        <Button
                          component="label"
                          role={undefined}
                          variant="contained"
                          className="btn-blue"
                          size="small"
                          tabIndex={-1}
                          startIcon={<CloudUploadIcon />}
                          sx={{ mr: 2 }}
                        >
                          Upload Logo Image
                          <VisuallyHiddenInput
                            type="file"
                            onChange={selecFiles}
                          />
                        </Button>

                        <Button
                          component="label"
                          startIcon={<SaveIcon />}
                          role={undefined}
                          variant="contained"
                          className="btn-blue"
                          size="small"
                          tabIndex={-1}
                          // startIcon={<CloudUploadIcon />}
                        >
                          Save
                        </Button>
                      </Box>
                    </Grid>

                    <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xll={12}>
                      <Typography
                        className="font-18 title lato-medium mt-5"
                        variant="Body2"
                      >
                        Disclaimer
                      </Typography>

                      <Box
                        sx={{
                          border: "1px solid #ccc",
                          borderRadius: "5px",
                          marginTop: "10px",
                          height: "150px",
                          justifyContent: "center",
                          alignItems: "center",
                          overflow: "auto",
                        }}
                        className=" mt-4 "
                      >
                        <p className=" p-3">
                          {AgreementListDetails.vDisclaimer}
                        </p>
                      </Box>
                    </Grid>
                  </Grid>
                </>
              </TabPanel>

              <TabPanel value="2">
                <Typography className="font-18 lato-medium" variant="Body2">
                  Your Gretting
                </Typography>

                <Grid container>
                  <Grid item sm={12}>
                    <Box
                      sx={{
                        border: "1px solid #ccc",
                        borderRadius: "5px",
                        marginTop: "10px",
                        height: "100px",
                        justifyContent: "center",
                        alignItems: "center",
                        overflow: "auto",
                      }}
                      className=" mt-2"
                    >
                      <p className=" p-3">
                        {AgreementListDetails.vEmailHeader}
                      </p>
                    </Box>

                    <Box className="d-flex justify-content-between flex-wrap align-items-center px-4 mt-2">
                      <Box className="text-center">
                        <div className="m-auto d-inline-block user-profile-img">
                          <Typography className="font-16 lato-medium">
                            <EmailIcon className="font-20 me-2 text-blue" />{" "}
                            Email Id
                          </Typography>
                          <Typography className="font-12 text-gray">
                            {/* Client@Domain.net */}
                          </Typography>
                        </div>
                      </Box>

                      <Box className="text-center">
                        <div className="m-auto d-inline-block user-profile-img">
                          <Typography className="font-16 lato-medium">
                            <LanguageIcon className="font-20 me-2 text-blue" />{" "}
                            Portal Site
                          </Typography>
                          <Typography className="font-12 text-gray">
                            {/* www.docusoftcloud.net/Code */}
                          </Typography>
                        </div>
                      </Box>

                      <Box className="text-center">
                        <div className="m-auto d-inline-block user-profile-img">
                          <Typography className="font-16 lato-medium">
                            <HttpsIcon className="font-20 me-2 text-blue" />{" "}
                            Password
                          </Typography>
                          <Typography className="font-12 text-gray">
                            {/* docusoftcloud123. */}
                          </Typography>
                        </div>
                      </Box>
                    </Box>

                    <Box
                      sx={{
                        border: "1px solid #ccc",
                        borderRadius: "5px",
                        marginTop: "10px",
                        height: "150px",
                        justifyContent: "center",
                        alignItems: "center",
                        overflow: "auto",
                      }}
                      className=" mt-4"
                    >
                      <p className=" p-3">
                        {AgreementListDetails.vEmailFooter}
                      </p>
                    </Box>

                    <Box className=" d-flex justify-content-end mt-2">
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={
                              AgreementListDetails.PublishEmailCopy == true
                                ? AgreementListDetails.PublishEmailCopy == true
                                : ""
                            }
                          />
                        }
                        label="Send Email-Copy To Publisher"
                      />

                      <Button
                        component="label"
                        role={undefined}
                        variant="contained"
                        className="btn-blue"
                        size="small"
                        tabIndex={-1}
                        // startIcon={}>
                        sx={{ height: "30px" }}
                      >
                        <CloudUploadIcon className="me-2" />
                        Update
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </TabPanel>
            </Box>
          </TabContext>
        </Box>
      </Box>
    </>
  );
}

export default ComponySetting;
