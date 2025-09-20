import CloudUploadIcon from "@mui/icons-material/CloudUpload";
import { Box, Button, Grid } from "@mui/material";
import { styled } from "@mui/material/styles";
import * as React from "react";
import { useDispatch, useSelector } from "react-redux";
import DocumentCard from "../../cmp-utils/DocumentCard";
import CustomLoader from "../../components/CustomLoader";
import DataNotFound from "../../components/DataNotFound";
import { Ad_LoaderReducer } from "../../redux/adityaReducer";
import {
  getShareBoxDocuments,
  getShareBoxMessageId,
  saveShareBoxDocument
} from "../../redux/dev_chetan_api_helper";
import { AdRemoveLoaderFuntion } from "../../utils/RequestsFunction";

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

function ShareBox() {
  const { ad_Loader } = useSelector(({ aditya }) => aditya);
  const dispatch = useDispatch();
  const { shareboxDocuments, isShareDocLoading, shareBoxMessageId } =
    useSelector((state) => state.dev_chetan);

  React.useEffect(() => {
    dispatch(Ad_LoaderReducer());
    PageLoadData();
  }, [dispatch]);

  const PageLoadData = async () => {
    if (shareboxDocuments.length === 0) await dispatch(getShareBoxDocuments());
    if (shareBoxMessageId === "") await dispatch(getShareBoxMessageId());
    AdRemoveLoaderFuntion(dispatch, false);
  };

  const uploadShareBoxDocument = async (e) => {
    dispatch(Ad_LoaderReducer());
    const allFiles = e.target.files;
    await dispatch(saveShareBoxDocument(allFiles, shareBoxMessageId));
    AdRemoveLoaderFuntion(dispatch, false);
  };

  const [checkboxData, setCheckboxData] = React.useState({});

  const { pathname } = window.location;
  const getPageTitle = () => {
    switch (true) {
      case pathname.includes("templates"):
        return "Template List";
      case pathname.includes("portalmessage/sent"):
        return "Portal Sent Messages ";
      case pathname.includes("share-box"):
        return "Share Box";
      case pathname.includes("contacts/contact-details"):
        return "Contact Detail";
      case pathname.includes("contact/contacts"):
        return "Contact List";
      case pathname.includes("contact/companies"):
        return "Company List";
      case pathname.includes("user/client-details"):
        return "Company Details";
      case pathname.includes("incoming-message-viewer"):
        return "Incoming Message";
      case pathname.includes("all-requests"):
        return "All Request";
      default:
        return "Portal Messages";
    }
  };

  return ad_Loader ? (
    <CustomLoader />
  ) : (
    <>
      <Box className="clearfix">
        <Box className="d-flex align-items-center justify-content-between justify-content-sm-end py-2">
          <h2 className="title mb-0 nowrap d-sm-none d-block font-16">
            {getPageTitle()}
          </h2>
          <Box>
            {window.location.pathname.split("/")[1] !== "client" && (
              <Button
                component="label"
                role={undefined}
                variant="contained"
                disabled={Object.keys(checkboxData).length > 0 ? true : false}
                tabIndex={-1}
                startIcon={<CloudUploadIcon />}
                className="mb-0 btn-blue"
              >
                Upload file
                <VisuallyHiddenInput
                  type="file"
                  onChange={uploadShareBoxDocument}
                  multiple
                />
              </Button>
            )}
          </Box>
        </Box>

        <Box className="">
          <Box>
            {isShareDocLoading ? (
              <CustomLoader />
            ) : shareboxDocuments.length > 0 ? (
              <Grid container spacing={1}>
                {shareboxDocuments.map((itm, i) => {
                  return (
                    <>
                      <Grid item xs={12} sm={6} md={6} lg={4} xl={3}>
                        <DocumentCard
                          itm={itm}
                          i={i}
                          checkboxData={checkboxData}
                          setCheckboxData={setCheckboxData}
                        />
                      </Grid>
                    </>
                  );
                })}
              </Grid>
            ) : (
              <DataNotFound />
            )}
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default ShareBox;
