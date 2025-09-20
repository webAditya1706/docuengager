import AttachFileIcon from "@mui/icons-material/AttachFile";
import CloseIcon from "@mui/icons-material/Close";
import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Autocomplete,
  Box,
  Button,
  Grid,
  IconButton,
  Switch,
  TextField,
  Typography,
  styled,
} from "@mui/material";
import FormControlLabel from "@mui/material/FormControlLabel";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { DemoContainer } from "@mui/x-date-pickers/internals/demo";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import AutoComplete from "../components/AutoComplete";
import { AllCountriesList } from "../custom-hook/AllCountriesList";
import { useLocalStorage } from "../custom-hook/useLocalStorage";
import { Json_CRMSaveUDFValues } from "../redux/ak_api_helper";
const CreateUDF = ({
  GetClientListByEmail,
  Contacts_Mobile_GetAllUDF,
  ContectDetails1,
  selectedOption,

  OriginatorNoset,
  handleSelect,
}) => {
  const dispatch = useDispatch();

  const { CRMContactUDFValues } = useSelector((state) => state.ak);
  console.log("CRMContactUDFValues", CRMContactUDFValues);

  const reqObj = useLocalStorage("required");
  const [passportFile, setPassportFile] = useState(null);
  const [passportFileName, setPassportFileName] = useState("");
  const [drivingLicenseFile, setDrivingLicenseFile] = useState(null);
  const { originFullDetails } = useSelector((state) => state.ak);
  const [LicenceFileName, setLicenceFileName] = useState("");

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

  const handlePassportChange = (event) => {
    const file = event.target.files[0];

    setPassportFileName(file.name);
    const reader = new FileReader();

    reader.onloadend = () => {
      const base64String = reader.result
        .replace("data:", "")
        .replace(/^.+,/, "");
      // Now you can use the base64String as needed
      setPassportFile(base64String);
    };

    reader.readAsDataURL(file);
  };

  const handleDrivingLicenseChange = (event) => {
    // setDrivingLicenseFile(event.target.files[0]);

    const file = event.target.files[0];

    setLicenceFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      const base64String = reader.result
        .replace("data:", "")
        .replace(/^.+,/, "");
      setDrivingLicenseFile(base64String);
    };
    reader.readAsDataURL(file);
  };

  const [formData, setFormData] = useState({
    Active: "",
    Add1: "",
    Add2: "",
    Add3: "",
    "Assigned Manager": "",
    "Company Name": "",
    ContactNo: "",
    Country: "",
    County: "",
    "E-Mail": "",
    "First Name": "",
    Folder: "",
    Greeting: "",
    "Last Name": "",
    "Main Contact": "",
    ManagerName: "",
    Mobile: "",
    OriginatorNo: "",
    OtherEmail: "",
    Postcode: "",
    Role: "",
    Tel: "",
    Title: "",
    Town: "",
  });

  useEffect(() => {
    setFormData({
      Active: originFullDetails.Active || "",
      Add1: originFullDetails["Address 1"] || "",
      Add2: originFullDetails["Address 2"] || "",
      Add3: originFullDetails["Address 3"] || "",
      "Assigned Manager": originFullDetails["Assigned Manager"] || "",
      "Company Name": originFullDetails["Company Name"] || "",
      ContactNo: originFullDetails.ContactNo || "",
      Country: originFullDetails.Country || "",
      County: originFullDetails.County || "",
      "E-Mail": originFullDetails["E-Mail"] || "",
      "First Name": originFullDetails["First Name"] || "",
      Folder: originFullDetails.Folder || "",
      Greeting: originFullDetails.Greeting || "",
      "Last Name": originFullDetails["Last Name"] || "",
      "Main Contact": originFullDetails["Main Contact"] || "",
      ManagerName: originFullDetails.ManagerName || "",
      Mobile: originFullDetails.Mobile || "",
      OriginatorNo: originFullDetails.OriginatorNo || "",
      OtherEmail: originFullDetails.OtherEmail || "",
      Postcode: originFullDetails.Postcode || "",
      Role: originFullDetails.Role || "",
      Tel: originFullDetails.Tel || "",
      Title: originFullDetails.Title || "",
      Town: originFullDetails.Town || "",
    });
  }, [originFullDetails]);

  // Handle change for each input field
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const [selectManager, setselectManagers] = useState([]);
  const [selectedDatetest, setSelectedDatetest] = useState([]);
  const [dataFromChild, setDataFromChild] = useState([]);
  const handleInputChange = (e) => {
    e.preventDefault();
    const { id, value } = e.target;
    let spt = id.split("-");
    const data = spt[0] + ":" + value;
    setSelectedDatetest((prevData) => ({
      ...prevData,
      [id]: value,
    }));
    setDataFromChild(selectedDatetest);
  };

  const handleInputOnDateChage = (e, vl) => {
    let date = dayjs(e).format("YYYY/MM/DD");
    setSelectedDatetest((prevData) => ({
      ...prevData,
      [vl]: date,
    }));
  };
  const handleInputOnSelect = (e, vl) => {
    const { id } = e.target;
    let spt = id.split("-");
    const data = spt[0] + ":" + vl;
    setSelectedDatetest((prevData) => ({
      ...prevData,
      [spt[0]]: vl,
    }));
  };

  const renderDynamicInput = (data) => {
    console.log("data is", data);
    let renderedContent;
    switch (data?.UserDefFieldTypeID) {
      case 1:
        switch (data?.TextControlValue) {
          case "Integer":
            if (data && data.UdfValue) {
              renderedContent = (
                <TextField
                  fullWidth
                  label={data.Name}
                  variant="outlined"
                  type="number"
                  name="regLine1"
                  id={
                    data.UserDefFieldID +
                    "_" +
                    data.UserDefFieldTypeID +
                    "_" +
                    data.TextControlValue +
                    "_UDF"
                  }
                  defaultValue={data.UdfValue}
                  onChange={handleInputChange}
                  size="small"
                />
              );
            } else {
              renderedContent = (
                <TextField
                  fullWidth
                  label={data.Name}
                  variant="outlined"
                  type="number"
                  name="regLine1"
                  id={
                    data.UserDefFieldID +
                    "_" +
                    data.UserDefFieldTypeID +
                    "_" +
                    data.TextControlValue +
                    "_UDF"
                  }
                  //   value={data.UdfValue}
                  onChange={handleInputChange}
                  size="small"
                />
              );
            }
            break;
          case "String":
            if (data && data.UdfValue) {
              console.log("String", data.UdfValue);
              renderedContent = (
                <TextField
                  fullWidth
                  label={data.Name}
                  variant="outlined"
                  name="stringtype"
                  key={`stringtype`}
                  id={
                    data.UserDefFieldID +
                    "_" +
                    data.UserDefFieldTypeID +
                    "_" +
                    data.TextControlValue +
                    "_UDF"
                  }
                  defaultValue={data.UdfValue}
                  // value={data.UdfValue}
                  onChange={handleInputChange}
                  size="small"
                />
              );
            } else {
              renderedContent = (
                <TextField
                  fullWidth
                  label={data.Name}
                  variant="outlined"
                  name="stringtype"
                  key={`stringtype`}
                  id={
                    data.UserDefFieldID +
                    "_" +
                    data.UserDefFieldTypeID +
                    "_" +
                    data.TextControlValue +
                    "_UDF"
                  }
                  //   value={data.UdfValue}
                  onChange={handleInputChange}
                  size="small"
                />
              );
            }
            break;
          case "Date":
            if (data && data.UdfValue) {
              let datatest = data.UdfValue;
              const defaultDateObject = dayjs(datatest, "MMM D YYYY h:mma");
              // const formattedDefaultDate = dayjs(defaultDateObject).format("MM/DD/YYYY");
              const formattedDefaultDate =
                defaultDateObject.format("YYYY-MM-DD");

              // console.log(
              //   formattedDefaultDate,
              //   data.UdfValue,
              //   "1formattedDefaultDateformattedDefaultDate",
              //   defaultDateObject
              // );
              // Check if the date is valid
              if (defaultDateObject.isValid()) {
                // The date is valid, you can format it to any desired format
                const formattedDate = defaultDateObject.format("YYYY-MM-DD"); // Format as 'YYYY-MM-DD' or any other format you prefer
                // Output: 2024-02-08
                renderedContent = (
                  <LocalizationProvider dateAdapter={AdapterDayjs}>
                    <DemoContainer
                      components={[
                        "DatePicker",
                        "TimePicker",
                        "DateTimePicker",
                        "DateRangePicker",
                      ]}
                    >
                      <DatePicker
                        sx={{
                          "& .MuiInputBase-input": {
                            fontSize: "12px", // Adjust font size here
                            paddingTop: "10px",
                            paddingBottom: "10px",
                          },
                          "& .MuiInputLabel-root": {
                            fontSize: "12px", // Adjust label font size
                          },
                        }}
                        // dateFormat="DD/MM/YYYY"
                        // value={currentDate}
                        //   dateFormat="DD/MM/YYYY"
                        //   value={currentDate}
                        // className="custom-date-2"
                        defaultValue={defaultDateObject}
                        // defaultValue={formattedDefaultDate}
                        label={data.Name}
                        id={
                          data.UserDefFieldID +
                          "_" +
                          data.UserDefFieldTypeID +
                          "_" +
                          data.TextControlValue +
                          "_UDF"
                        }
                        onChange={(e) =>
                          handleInputOnDateChage(
                            e,
                            `${data.UserDefFieldID}_${data.UserDefFieldTypeID}_${data.TextControlValue}_UDF`
                          )
                        }
                      />
                    </DemoContainer>
                  </LocalizationProvider>
                );
              } else {
                // The date is invalid
                console.log("Invalid date");
              }
            } else {
              renderedContent = (
                <LocalizationProvider dateAdapter={AdapterDayjs} className="">
                  <DemoContainer
                    components={[
                      "DatePicker",
                      "TimePicker",
                      "DateTimePicker",
                      "DateRangePicker",
                    ]}
                  >
                    <DatePicker
                      // dateFormat="DD/MM/YYYY"
                      // value={currentDate}
                      // className="custom-date-2"
                      sx={{
                        "& .MuiInputBase-input": {
                          fontSize: "12px", // Adjust font size here
                          paddingTop: "10px",
                          paddingBottom: "10px",
                        },
                        "& .MuiInputLabel-root": {
                          fontSize: "12px", // Adjust label font size
                        },
                      }}
                      label={data.Name}
                      id={
                        data.UserDefFieldID +
                        "_" +
                        data.UserDefFieldTypeID +
                        "_" +
                        data.TextControlValue +
                        "_UDF"
                      }
                      onChange={(e) =>
                        handleInputOnDateChage(
                          e,
                          `${data.UserDefFieldID}_${data.UserDefFieldTypeID}_${data.TextControlValue}_UDF`
                        )
                      }
                    />
                  </DemoContainer>
                </LocalizationProvider>
              );
            }
            break;
          case "Memo":
            if (data && data.UdfValue) {
              renderedContent = (
                <TextField
                  fullWidth
                  label={data.Name}
                  variant="outlined"
                  name="regLine1"
                  id={
                    data.UserDefFieldID +
                    "_" +
                    data.UserDefFieldTypeID +
                    "_" +
                    data.TextControlValue +
                    "_UDF"
                  }
                  defaultValue={data.UdfValue}
                  onChange={handleInputChange}
                  size="small"
                />
              );
            } else {
              renderedContent = (
                <TextField
                  fullWidth
                  label={data.Name}
                  variant="outlined"
                  name="regLine1"
                  id={
                    data.UserDefFieldID +
                    "_" +
                    data.UserDefFieldTypeID +
                    "_" +
                    data.TextControlValue +
                    "_UDF"
                  }
                  //   value={data.UdfValue}
                  onChange={handleInputChange}
                  size="small"
                />
              );
            }
            break;
          case "Decimal":
            if (data && data.UdfValue) {
              renderedContent = (
                <TextField
                  fullWidth
                  label={data.Name}
                  variant="outlined"
                  name="regLine1"
                  id={
                    data.UserDefFieldID +
                    "_" +
                    data.UserDefFieldTypeID +
                    "_" +
                    data.TextControlValue +
                    "_UDF"
                  }
                  defaultValue={data.UdfValue}
                  onChange={handleInputChange}
                  size="small"
                />
              );
            } else {
              renderedContent = (
                <TextField
                  fullWidth
                  label={data.Name}
                  variant="outlined"
                  name="regLine1"
                  id={
                    data.UserDefFieldID +
                    "_" +
                    data.UserDefFieldTypeID +
                    "_" +
                    data.TextControlValue +
                    "_UDF"
                  }
                  // value={data.UdfValue}
                  onChange={handleInputChange}
                  size="small"
                />
              );
            }
            break;
          case "Currency":
            if (data && data.UdfValue) {
              renderedContent = (
                <TextField
                  fullWidth
                  label={data.Name}
                  variant="outlined"
                  name="regLine1"
                  id={
                    data.UserDefFieldID +
                    "_" +
                    data.UserDefFieldTypeID +
                    "_" +
                    data.TextControlValue +
                    "_UDF"
                  }
                  defaultValue={data.UdfValue}
                  onChange={handleInputChange}
                  size="small"
                />
              );
            } else {
              renderedContent = (
                <TextField
                  fullWidth
                  label={data.Name}
                  variant="outlined"
                  name="regLine1"
                  id={
                    data.UserDefFieldID +
                    "_" +
                    data.UserDefFieldTypeID +
                    "_" +
                    data.TextControlValue +
                    "_UDF"
                  }
                  //   value={data.UdfValue}
                  onChange={handleInputChange}
                  size="small"
                />
              );
            }
            break;
        }
        break;
      case 2:
        if (data.Options && typeof data.Options === "string") {
          const optionsArray = data.Options.split("@;");
          // console.log(
          //   data,
          //   "optionsArray11",
          //   optionsArray,
          //   `${data.UserDefFieldID}_${data.UserDefFieldTypeID}_UDF`
          // );
          const optionsArray1 = data.Options.split("@;").filter(
            (option) => option.trim() !== ""
          );

          // Set default value to the first option in the array
          //   const defaultValue = optionsArray1.length > 0 ? optionsArray1[0] : null;

          if (optionsArray.length > 0) {
            renderedContent = (
              <Box className="custom-autocomplete">
                <Autocomplete
                  id={`${data.UserDefFieldID}_${data.UserDefFieldTypeID}_UDF`}
                  options={optionsArray} // Pass optionsArray as options
                  defaultValue={data.UdfValue}
                  name={`${data.UserDefFieldID}_${data.UserDefFieldTypeID}_UDF`}
                  clearOnEscape
                  onChange={(event, value) => handleInputOnSelect(event, value)}
                  sx={{ marginTop: "8px" }}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      variant="outlined"
                      name={`${data.UserDefFieldID}_${data.UserDefFieldTypeID}_UDF`}
                      label={data.Name}
                    />
                  )}
                  size="small"
                />
              </Box>
            );
          }
        } else {
          renderedContent = (
            <Box className="custom-autocomplete">
              <Autocomplete
                // options={optionsArray} // Pass optionsArray as options
                id={`${data.UserDefFieldID}_${data.UserDefFieldTypeID}_UDF`}
                clearOnEscape
                onChange={handleInputChange}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    variant="outlined"
                    name="Selectclient"
                    id={`${data.UserDefFieldID}_${data.UserDefFieldTypeID}_UDF`}
                    label={data.Name}
                  />
                )}
                size="small"
              />
            </Box>
          );
        }
        break;
      case 10:
        // case "Boolean":
        if (data && data.UdfValue === "Boolean") {
          renderedContent = (
            <FormControlLabel
              required
              control={
                <Switch
                  id={
                    data.UserDefFieldID +
                    "_" +
                    data.UserDefFieldTypeID +
                    "_" +
                    data.TextControlValue +
                    "_UDF"
                  }
                  onChange={handleInputChange}
                />
              }
              label={data.Name}
              size="small"
            />
          );
        } else {
          renderedContent = (
            <FormControlLabel
              required
              control={
                <Switch
                  id={
                    data.UserDefFieldID +
                    "_" +
                    data.UserDefFieldTypeID +
                    "_" +
                    data.TextControlValue +
                    "_UDF"
                  }
                  onChange={handleInputChange}
                />
              }
              label={data.Name}
              size="small"
            />
          );
        }
        break;
      case 15:
        // case "ComboBox":
        if (data && data.UdfValue) {
          renderedContent = (
            <Box className="custom-autocomplete">
              <Autocomplete
                options={selectManager} // Pass optionsArray as options
                id={`${data.UserDefFieldID}_${data.UserDefFieldTypeID}_UDF`}
                defaultValue={data.UdfValue}
                onChange={(event, value) => handleInputOnSelect(event, value)}
                clearOnEscape
                renderInput={(params) => (
                  <TextField
                    {...params}
                    variant="outlined"
                    name="selectManager"
                    label="Client List"
                  />
                )}
                size="small"
              />
            </Box>
          );
        } else {
          renderedContent = (
            <Box className="custom-autocomplete">
              <Autocomplete
                options={selectManager.map((option) => option.ForwardTo)} // Pass optionsArray as options
                id={`${data.UserDefFieldID}_${data.UserDefFieldTypeID}_UDF`}
                onChange={(event, value) => handleInputOnSelect(event, value)}
                clearOnEscape
                renderInput={(params) => (
                  <TextField
                    {...params}
                    variant="outlined"
                    name="Selectclient"
                    id={`${data.UserDefFieldID}_${data.UserDefFieldTypeID}_UDF`}
                    label={data.Name}
                  />
                )}
                size="small"
              />
            </Box>
          );
        }
        break;
    }
    return renderedContent;
  };

  const saveUDF = () => {
    const result = Object.entries(dataFromChild)
      .map(([key, value]) => `${key}: ${value}`)
      .join(", ");

    let updateProfileUDF = {
      agrno: localStorage.getItem("agrno"),
      Email: localStorage.getItem("Email"),
      password: localStorage.getItem("password"),
      OriginatorNo: OriginatorNoset ? OriginatorNoset : "",
      ProjectId: "15",
      ClientUDFString: result ? result : "",
      ContactUDFString: "",
      ContactNo: "1",
    };

    dispatch(Json_CRMSaveUDFValues(updateProfileUDF));
  };

  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sx={{ marginTop: "20px" }}>
        <Accordion defaultExpanded>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            {/* Contact Details */}
            <Typography className="font-18 lato-medium mb-2" variant="Body2">
              Contact Details
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6} md={6} lg={4} cl={4} xxl={4}>
                <TextField
                  id="E-Mail"
                  name="E-Mail"
                  label="E-Mail"
                  size="small"
                  variant="outlined"
                  value={formData["E-Mail"]}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6} lg={4} cl={4} xxl={4}>
                <TextField
                  id="Mobile"
                  name="Mobile"
                  label="Mobile No."
                  size="small"
                  variant="outlined"
                  value={formData.Mobile}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6} lg={4} cl={4} xxl={4}>
                <TextField
                  id="ManagerName"
                  name="ManagerName"
                  label="Manager"
                  size="small"
                  variant="outlined"
                  value={formData.ManagerName}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6} lg={4} cl={4} xxl={4}>
                <TextField
                  id="Add1"
                  name="Add1"
                  label="Address Line 1"
                  size="small"
                  variant="outlined"
                  value={formData.Add1}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6} lg={4} cl={4} xxl={4}>
                <TextField
                  id="Add2"
                  name="Add2"
                  label="Address Line 2"
                  size="small"
                  variant="outlined"
                  value={formData.Add2}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6} lg={4} cl={4} xxl={4}>
                <TextField
                  id="Add3"
                  name="Add3"
                  label="Address Line 3"
                  size="small"
                  variant="outlined"
                  value={formData.Add3}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6} lg={4} cl={4} xxl={4}>
                <TextField
                  id="Town"
                  name="Town"
                  label="Town"
                  size="small"
                  variant="outlined"
                  value={formData.Town}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={6} md={6} lg={4} cl={4} xxl={4}>
                <Box className="custom-autocomplete">
                  <AutoComplete
                    ComData={AllCountriesList}
                    target="label"
                    value={formData.Title}
                    defaultValue={
                      Contacts_Mobile_GetAllUDF
                        ? Contacts_Mobile_GetAllUDF.Country
                        : ""
                    }
                    comFun={(value) =>
                      setFormData({ ...formData, Country: value })
                    }
                    lable="Country"
                    fullWidth
                  ></AutoComplete>
                </Box>
              </Grid>
              <Grid item xs={12} sm={6} md={6} lg={4} cl={4} xxl={4}>
                <TextField
                  id="Postcode"
                  name="Postcode"
                  label="Post Code"
                  size="small"
                  variant="outlined"
                  value={formData.Postcode}
                  onChange={handleChange}
                  fullWidth
                />
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>
      </Grid>
      <Grid item xs={12} sm={12} md={12} lg={8} xl={8} xxl={8}>
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            {/* AML Check */}
            <Typography className="font-18 lato-medium mb-2" variant="Body2">
              AML Check
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid
              container
              // direction="column"
              spacing={2}
              sx={{ width: "100%" }}
            >
              <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xll={6}>
                <TextField
                  id="outlined-basic1"
                  label="Bank Account Number"
                  size="small"
                  variant="outlined"
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xll={6}>
                <TextField
                  id="outlined-basic2"
                  label="Bank SR Code"
                  size="small"
                  variant="outlined"
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xll={6}>
                <TextField
                  id="outlined-basic3"
                  label="Driving License Number"
                  size="small"
                  variant="outlined"
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xll={6}>
                <TextField
                  id="outlined-basic4"
                  label="NI Number"
                  size="small"
                  variant="outlined"
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xll={6}>
                <TextField
                  id="outlined-basic5"
                  label="Passport Number"
                  size="small"
                  variant="outlined"
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xll={6}>
                <TextField
                  id="outlined-basic6"
                  label="Personal UTR Number"
                  size="small"
                  variant="outlined"
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xll={6}>
                <TextField
                  id="outlined-basic7"
                  label="Photo ID Verified"
                  size="small"
                  variant="outlined"
                  fullWidth
                />
              </Grid>
              <Grid item xs={12} sm={12} md={6} lg={6} xl={6} xll={6}>
                <TextField
                  id="outlined-basic8"
                  label="Address Verified"
                  size="small"
                  variant="outlined"
                  fullWidth
                />
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>
      </Grid>
      <Grid item xs={12} sm={12} md={12} lg={4} xl={4} xxl={4}>
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            {/* AML Documents */}
            <Typography className="font-18 lato-medium mb-2" variant="Body2">
              AML Documents
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <Box component="form" noValidate autoComplete="off">
                  <Box
                    sx={{ background: "#f3f3f3", marginBottom: "10px" }}
                    className="mt-2 me-2"
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        marginTop: "2px",
                        fontSize: "12px",
                        color: "#2b2c34",
                        fontWeight: "700",
                      }}
                    >
                      <AttachFileIcon className="font-16 mx-2" />
                      {passportFileName}
                      <IconButton
                        onClick={() => {
                          setPassportFileName("");
                          toast.success("File Successfully Remove!");
                        }}
                      >
                        <CloseIcon className="text-red font-16" />
                      </IconButton>
                    </Box>
                  </Box>

                  <Box className="text-start">
                    <Button
                      component="label"
                      role={undefined}
                      variant="contained"
                      className="btn-blue"
                      size="small"
                      tabIndex={-1}
                      startIcon={<CloudUploadIcon />}
                      sx={{ display: "flex", justifyContent: "center" }}
                    >
                      Upload Passport File
                      <VisuallyHiddenInput
                        type="file"
                        onChange={handlePassportChange}
                        inputProps={{ accept: ".pdf,.jpg,.png" }}
                      />
                    </Button>
                  </Box>
                </Box>
              </Grid>
              <Grid item xs={12} sm={12} md={12} lg={12} xl={12} xxl={12}>
                <Box component="form" noValidate autoComplete="off">
                  {/* <InputLabel htmlFor="driving-license-file">
                    Driving License
                  </InputLabel>
                  <Input
                    id="driving-license-file"
                    type="file"
                    inputProps={{ accept: ".pdf,.jpg,.png" }}
                    onChange={handleDrivingLicenseChange}
                    fullWidth
                  /> */}

                  <Box
                    sx={{ background: "#f3f3f3", marginBottom: "10px" }}
                    className="mt-2 me-2"
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        marginTop: "2px",
                        fontSize: "12px",
                        color: "#2b2c34",
                        fontWeight: "700",
                      }}
                    >
                      <AttachFileIcon className="font-16 mx-2" />
                      {LicenceFileName}
                      <IconButton
                        onClick={() => {
                          setLicenceFileName("");
                          toast.success("File Successfully Remove!");
                        }}
                      >
                        <CloseIcon className="text-red font-16" />
                      </IconButton>
                    </Box>
                  </Box>

                  <Box className="text-start">
                    <Button
                      component="label"
                      role={undefined}
                      variant="contained"
                      className="btn-blue"
                      size="small"
                      tabIndex={-1}
                      startIcon={<CloudUploadIcon />}
                      sx={{ display: "flex", justifyContent: "center" }}
                    >
                      Upload Driving-License File
                      <VisuallyHiddenInput
                        type="file"
                        onChange={handleDrivingLicenseChange}
                        inputProps={{ accept: ".pdf,.jpg,.png" }}
                      />
                    </Button>
                  </Box>
                </Box>
              </Grid>
            </Grid>
          </AccordionDetails>
        </Accordion>
      </Grid>
      <Grid item xs={12}>
        <Accordion>
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="panel1-content"
            id="panel1-header"
          >
            {/* Contact Additinoalan Details */}
            <Typography className="font-18 lato-medium mb-2" variant="Body2">
              Contact Additional Details
            </Typography>
          </AccordionSummary>
          <AccordionDetails>
            {CRMContactUDFValues &&
              CRMContactUDFValues?.Table &&
              CRMContactUDFValues?.Table.map((item, i) => {
                return (
                  <Box
                    sx={{ width: "100%", typography: "body1" }}
                    className="mt-4 pt-2"
                  >
                    <h5 className="mb-0 boold text-black font-20">
                      {item.TagName}
                    </h5>

                    <Grid className="mt-0 date-padding-0" container spacing={2}>
                      {CRMContactUDFValues?.Table1.map((data, i) => {
                        if (item.TagID === data.Tag) {
                          return (
                            <>
                              <Grid
                                item
                                xs={12}
                                sm={6}
                                md={6}
                                lg={4}
                                xl={4}
                                xxl={4}
                              >
                                {renderDynamicInput(data)}
                              </Grid>
                            </>
                          );
                        }
                      })}
                    </Grid>
                  </Box>
                );
              })}
          </AccordionDetails>
        </Accordion>
      </Grid>
      <Grid>
        <Button onClick={saveUDF}>Save</Button>
      </Grid>
    </Grid>
  );
};

export default CreateUDF;
