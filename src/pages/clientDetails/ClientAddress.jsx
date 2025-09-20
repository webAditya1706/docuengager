import LocationCityIcon from "@mui/icons-material/LocationCity";
import LocationOnIcon from "@mui/icons-material/LocationOn";
import MapIcon from "@mui/icons-material/Map";
import MarkAsUnreadIcon from "@mui/icons-material/MarkAsUnread";
import PublicIcon from "@mui/icons-material/Public";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import Typography from "@mui/material/Typography";
import country from "../../assets/images/uk.png";

function ClientAddress({ originatorNo, getAddresses }) {

  return (
    <>
      <Box className="mt-2">
        <Typography variant="h2" className="font-20 semibold mb-2">
          Address
        </Typography>
        <Grid container spacing={2}>
          <Grid item xxl={4} xl={4} lg={4} md={6} sm={12} xs={12}>
            <Box className="white-box h-100">
              <Typography variant="h2" className="font-16 semibold mb-2">
                {getAddresses && getAddresses[0] && getAddresses[0].AddressType
                  ? getAddresses[0].AddressType
                  : ""}
              </Typography>
              {/* <hr /> */}

              <List className="address-list">
                <ListItem>
                  <Box className="add-heading">
                    <LocationOnIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Address 1
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[0] && getAddresses[0].Add1
                            ? getAddresses[0].Add1
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <LocationOnIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Address 2
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[0] && getAddresses[0].Add2
                            ? getAddresses[0].Add2
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <LocationOnIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Address 3
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[0] && getAddresses[0].Add3
                            ? getAddresses[0].Add3
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <LocationCityIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Town
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[0] && getAddresses[0].Town
                            ? getAddresses[0].Town
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <MapIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        County
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[0] && getAddresses[0].County
                            ? getAddresses[0].County
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <MarkAsUnreadIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Postcode
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses &&
                            getAddresses[0] &&
                            getAddresses[0].Postcode
                            ? getAddresses[0].Postcode
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <PublicIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Country
                      </Typography>
                      <Box className="add-details d-flex align-items-center">
                        <Box className="country me-2">
                          <img src={country} alt="country" height="18px" />
                        </Box>
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses &&
                            getAddresses[0] &&
                            getAddresses[0].Country
                            ? getAddresses[0].Country
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>
              </List>
            </Box>
          </Grid>

          <Grid item xxl={4} xl={4} lg={4} md={6} sm={12} xs={12}>
            <Box className="white-box h-100">
              <Typography variant="h2" className="font-16 semibold mb-2">
                {getAddresses && getAddresses[1] && getAddresses[1].AddressType
                  ? getAddresses[1].AddressType
                  : ""}
              </Typography>
              {/* <hr /> */}

              <List className="address-list">
                <ListItem>
                  <Box className="add-heading">
                    <LocationOnIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Address 1
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[1] && getAddresses[1].Add1
                            ? getAddresses[1].Add1
                            : ""}
                        </Typography>
                      </Box>
                    </Box>


                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <LocationOnIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Address 2
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[1] && getAddresses[1].Add2
                            ? getAddresses[1].Add2
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <LocationOnIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Address 3
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[1] && getAddresses[1].Add3
                            ? getAddresses[1].Add3
                            : ""}
                        </Typography>
                      </Box>
                    </Box>

                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <LocationCityIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Town
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[1] && getAddresses[1].Town
                            ? getAddresses[1].Town
                            : ""}
                        </Typography>
                      </Box>
                    </Box>

                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <MapIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        County
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[1] && getAddresses[1].County
                            ? getAddresses[1].County
                            : ""}
                        </Typography>
                      </Box>
                    </Box>

                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <MarkAsUnreadIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Postcode
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses &&
                            getAddresses[1] &&
                            getAddresses[1].Postcode
                            ? getAddresses[1].Postcode
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <PublicIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Country
                      </Typography>
                      <Box className="add-details d-flex align-items-center">
                        <Box className="country me-2">
                          <img src={country} alt="country" height="18px" />
                        </Box>
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses &&
                            getAddresses[1] &&
                            getAddresses[1].Country
                            ? getAddresses[1].Country
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>
              </List>
            </Box>
          </Grid>

          <Grid item xxl={4} xl={4} lg={4} md={6} sm={12} xs={12}>
            <Box className="white-box h-100">
              <Typography variant="h2" className="font-16 semibold mb-2">
                {getAddresses && getAddresses[2] && getAddresses[2].AddressType
                  ? getAddresses[2].AddressType
                  : ""}
              </Typography>
              {/* <hr /> */}

              <List className="address-list">
                <ListItem>
                  <Box className="add-heading">
                    <LocationOnIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Address 1
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[2] && getAddresses[2].Add1
                            ? getAddresses[2].Add1
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <LocationOnIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Address 2
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[2] && getAddresses[2].Add2
                            ? getAddresses[2].Add2
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <LocationOnIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Address 3
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[2] && getAddresses[2].Add3
                            ? getAddresses[2].Add3
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <LocationCityIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Town
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[2] && getAddresses[2].Town
                            ? getAddresses[2].Town
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <MapIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        County
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses && getAddresses[2] && getAddresses[2].County
                            ? getAddresses[2].County
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <MarkAsUnreadIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Postcode
                      </Typography>
                      <Box className="add-details">
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses &&
                            getAddresses[2] &&
                            getAddresses[2].Postcode
                            ? getAddresses[2].Postcode
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>

                <ListItem>
                  <Box className="add-heading">
                    <PublicIcon color="primary" />
                    <Box className="d-flex">
                      <Typography variant="body2" className="font-13 me-4 sembold">
                        Country
                      </Typography>
                      <Box className="add-details d-flex align-items-center">
                        <Box className="country me-2">
                          <img src={country} alt="country" height="18px" />
                        </Box>
                        <Typography variant="body2" className="font-13 sembold">
                          {getAddresses &&
                            getAddresses[2] &&
                            getAddresses[2].Country
                            ? getAddresses[2].Country
                            : ""}
                        </Typography>
                      </Box>
                    </Box>
                  </Box>

                </ListItem>
              </List>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </>
  );
}

export default ClientAddress;
