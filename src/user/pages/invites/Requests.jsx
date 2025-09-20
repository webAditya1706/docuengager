import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import {
  Box,
  Button,
  Chip,
  Grid,
  Typography
} from "@mui/material";
import Accordion from "@mui/material/Accordion";
import AccordionDetails from "@mui/material/AccordionDetails";
import AccordionSummary from "@mui/material/AccordionSummary";

import ArrowDropDownIcon from "@mui/icons-material/ArrowDropDown";
function Requests() {
  return (
    <>
      <Grid container>
        <Grid item sm={12}>
          <Typography
            key="3"
            sx={{
              color: "#616161",
              fontSize: "22px",
              fontWeight: "400",
              marginLeft: "8px",
            }}
          >
            Patrick Jones
          </Typography>
        </Grid>

        <Grid item sm={12} sx={{ marginTop: "10px" }}>
          <Accordion sx={{ background: "#f7f7f7" }}>
            <AccordionSummary
              // expandIcon={<ArrowDropDownIcon />}
              aria-controls="panel2-content"
              id="panel2-header"
            >
              <Grid item sm={10}>
                <Typography
                  sx={{
                    // color: " #616161",
                    fontSize: "18px",
                    fontWeight: "550",
                  }}
                >
                  <ArrowDropDownIcon sx={{ fontSize: "40px" }} /> Aadhar Card
                </Typography>
              </Grid>
              <Grid item sm={2}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "end",
                    marginTop: "10px",
                  }}
                >
                  <Chip
                    label="Panding"
                    size="small"
                    sx={{ background: "#eea706", fontSize: "12px" }}
                  />
                </Box>
              </Grid>
            </AccordionSummary>
            <AccordionDetails className="p-4">
              <Grid
                container
                spacing={3}
                sx={{
                  background: "#fff",
                  borderRadius: "8px",
                  // padding: "20px",
                }}
              >
                <Grid item sm={6}>
                  <Typography className="title">
                    Details
                  </Typography>

                  <Grid
                    container
                    className="Request_Detailas"
                    sx={{ marginTop: "20px" }}
                  >
                    <Grid item sm={4}>
                      Uplode By
                    </Grid>
                    <Grid item sm={8}>
                      {" "}
                      : Patrick Jones
                    </Grid>
                  </Grid>
                  <Grid
                    container
                    sx={{
                      marginTop: "5px",
                      color: "#616161",
                      fontSize: "12px",
                      fontWeight: "550",
                    }}
                  >
                    <Grid item sm={4}>
                      Uplode On
                    </Grid>
                    <Grid item sm={8}>
                      {" "}
                      : 02/04/2024
                    </Grid>
                  </Grid>
                  <Grid container className="Request_Detailas">
                    <Grid item sm={4}>
                      Approved Date
                    </Grid>
                    <Grid item sm={8}>
                      {" "}
                      : 02/04/2024 3.00{" "}
                    </Grid>
                  </Grid>
                  <Grid container className="Request_Detailas">
                    <Grid item sm={4}>
                      Uplode By
                    </Grid>
                    <Grid item sm={8}>
                      {" "}
                      : Patrick Jones
                    </Grid>
                  </Grid>
                  <Grid container className="Request_Detailas">
                    <Grid item sm={4}>
                      Approved By
                    </Grid>
                    <Grid item sm={8}>
                      {" "}
                      : Patrick Jones
                    </Grid>
                  </Grid>
                  <Grid container className="Request_Detailas">
                    <Grid item sm={4}>
                      Experly Date
                    </Grid>
                    <Grid item sm={8}>
                      {" "}
                      : 23/05/2025
                    </Grid>
                  </Grid>
                </Grid>

                <Grid item sm={6}>
                  <Typography className='title'>
                    Recived Document
                  </Typography>

                  <Box
                    sx={{
                      border: "1px solid #e3e3e3",
                      marginTop: "20px",
                      padding: "10px",
                      borderRadius: "5px",
                    }}
                  >
                    <Typography
                      sx={{
                        // color: "#616161",
                        fontSize: "16px",
                        fontWeight: "550",
                        marginTop: "8px",
                      }}
                    >
                      <PictureAsPdfIcon sx={{ marginRight: "10px" }} />{" "}
                      First_File_Docusoft.pdf
                    </Typography>

                    <Grid container sx={{ marginTop: "35px" }}>
                      <Grid item sm={12}>
                        <Box
                          sx={{
                            display: "flex",
                            justifyContent: "end",
                            // border: "1px solid red",
                          }}
                        >
                          <Button
                            variant="contained"
                            sx={{
                              fontSize: "12px",
                              padding: "5px",
                              marginRight: "10px",
                            }}
                            className="btn-blue"
                          >
                            Approved{" "}
                          </Button>

                          <Button
                            variant="contained"
                            sx={{
                              fontSize: "12px",
                              padding: "5px",
                              marginRight: "10px",
                            }}
                            className="btn-blue"
                          >
                            Reject{" "}
                          </Button>

                          <Button
                            variant="contained"
                            sx={{
                              fontSize: "12px",
                              padding: "5px",
                              marginRight: "10px",
                            }}
                            className="btn-blue"
                          >
                            Download{" "}
                          </Button>
                        </Box>
                      </Grid>
                    </Grid>
                  </Box>
                </Grid>
              </Grid>

              <Grid container marginTop={2}>
                <Grid
                  item
                  sm={12}
                  sx={{
                    background: "#fff",
                    borderRadius: "8px",
                    padding: "20px",
                    // maxHeight:'100px'
                    height: "100px",
                    overflow: "auto",
                  }}
                >
                  <Typography
                    sx={{
                      color: " #7a7a7a",
                      fontSize: "18px",
                      fontWeight: "500",
                    }}
                  >
                    Notes : -
                  </Typography>

                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam, quis nostrud exercitation
                    ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    Duis aute irure dolor in reprehenderit in voluptate velit
                    esse cillum dolore eu fugiat nulla pariatur. Excepteur sint
                    occaecat cupidatat non proident, sunt in culpa qui officia
                    deserunt mollit anim id est laborum.
                  </p>
                </Grid>
              </Grid>
            </AccordionDetails>
          </Accordion>
        </Grid>
      </Grid>
    </>
  );
}

export default Requests;
