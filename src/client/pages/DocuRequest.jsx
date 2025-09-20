import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { Box, Grid, IconButton } from "@mui/material";
import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useSearchParams } from "react-router-dom";
import CustomLoader from "../../components/CustomLoader";
import NoData from "../../components/NoData";
import RenderRequest from "../../components/RenderRequest";
import { fetchdocuRequestData } from "../../redux/api_helper";
import { setInboxMessageHtmlLoading } from "../../redux/dev_chetan_slice";

function DocuRequest({ pmrv }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  let portalAllRequestAll = useSelector(
    (state) => state.docu.docuRequestDataClientAll
  );

  const [searchParams] = useSearchParams();
  const customerId = searchParams.get("EmailId");
  const EmailID = searchParams.get("EmailId");
  const PortalDocId = searchParams.get("PortalDocId");
  const [value, setValue] = React.useState(0);
  const [allShowDoc, setAllShowDoc] = useState([]);
  let { docuRequestDataClient: portalAllRequest, docuRequestDataClientLoding } =
    useSelector((state) => state.docu);
  const { inboxMessageHtmlLoading } = useSelector((state) => state.dev_chetan);

  useEffect(() => {
    if (PortalDocId) {
      const newData = portalAllRequestAll.filter((portalReq) => {
        return portalReq.PortalDocId === PortalDocId;
      });
      setAllShowDoc(newData);
    } else {
      setAllShowDoc([]);
    }
  }, [portalAllRequestAll, PortalDocId]);

  useEffect(() => {
    dispatch(setInboxMessageHtmlLoading(true));
    portalAllRequestAll.length === 0 &&
      dispatch(fetchdocuRequestData(customerId || EmailID));
    dispatch(setInboxMessageHtmlLoading(false));
  }, [dispatch]);

  return (
    <Box className="mt-2">
      <Box className="container-fluid">
        {pmrv && (
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            className="border me-4 btn-primary mb-2"
            size="small"
            onClick={() => navigate(-1)}
          >
            <ChevronLeftIcon />
          </IconButton>
        )}

        <Box className="row">
          {inboxMessageHtmlLoading ? (
            <CustomLoader />
          ) : (
            <Box className="col-md-12 m-auto">
              <Box className="white-box-">
                {docuRequestDataClientLoding ? (
                  <>
                    <CustomLoader />
                  </>
                ) : allShowDoc && allShowDoc.length > 0 ? (
                  <>
                    <Box value={value} className="">
                      <Grid container spacing={2} className="">
                        {allShowDoc &&
                          allShowDoc.length > 0 &&
                          allShowDoc.map((accordionItem, accordionIndex) => (
                            <RenderRequest
                              accordionItem={accordionItem}
                              accordionIndex={accordionIndex}
                            />
                          ))}
                      </Grid>
                    </Box>
                  </>
                ) : (
                  <>
                    <NoData message={"No Data Here"} />
                  </>
                )}
              </Box>
            </Box>
          )}
        </Box>        
      </Box>
    </Box>
  );
}

export default DocuRequest;
