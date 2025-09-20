import { Box, Grid } from "@mui/material";
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useSearchParams } from "react-router-dom";
import CustomLoader from "../../components/CustomLoader";
import NoData from "../../components/NoData";
import RenderRequest from "../../components/RenderRequest";
import { fetchdocuRequestData } from "../../redux/api_helper";
import { Dmessage_PortalUsersRequestedDocs2NewByToken_Json_Action } from "../../redux/dev_aditya_action";
import { useCustomerId } from "../../redux/get_email_form_url";
import UserRenderRequest from "../../user/componants/requestComponant/UserRenderRequest";

const ClientRequestDetails = () => {
  const [load, setLoad] = useState(true);
  let portalAllRequestAll = useSelector(
    (state) => state.docu.docuRequestDataClientAll
  );
  const { requestcommentList, ad_Dm_Api_Body } = useSelector(
    (state) => state.aditya
  );

  const location = useLocation();
  const {
    PortalDocID: portalDocID,
    customerId,
    EmailID,
    MessageID,
  } = location?.state || {};

  const [searchParams] = useSearchParams();
  const Code = searchParams.get("Code");
  const [allShowDoc, setAllShowDoc] = useState(portalAllRequestAll);

  const dispatch = useDispatch();
  const { ad_Loader } = useSelector(({ aditya }) => aditya);
  useEffect(() => {
    if (Code) {
      loadDirectMsgRequest();
    } else {
      fetchData();
    }
  }, [Code, customerId, EmailID]);

  const fetchData = async () => {
    setLoad(true);
    const data = await dispatch(fetchdocuRequestData(customerId || EmailID));
    if (data && data.length > 0) setLoad(false);
  };

  useEffect(() => {
    if (portalDocID) {
      const newData = portalAllRequestAll.filter(
        (portalReq) => portalReq.PortalDocId === portalDocID
      );
      setAllShowDoc(newData);
    }
  }, [portalAllRequestAll, portalDocID, MessageID]);

  const loadDirectMsgRequest = async () => {
    setLoad(true);
    const data = await dispatch(
      Dmessage_PortalUsersRequestedDocs2NewByToken_Json_Action(ad_Dm_Api_Body)
    );
    if (data && data.length > 0) setLoad(false);
  };

  const LoginClient = localStorage.getItem("LoginClient");
  return (
    <>
      <Box className="">
        {(load || ad_Loader) && <CustomLoader />}
        {/* <h2 className="title mb-0">Requests</h2> */}
        <Grid container spacing={2} className="">
          {allShowDoc && allShowDoc.length > 0 ? (
            LoginClient ? (
              allShowDoc.map((accordionItem, accordionIndex) => (
                <RenderRequest
                  accordionItem={accordionItem}
                  accordionIndex={accordionIndex}
                />
              ))
            ) : (
              <UserRenderRequest accordionItem={allShowDoc} id={0} />
            )
          ) : (
            <Grid item xs={12}>
              <NoData className="w-100" message={"No Data Here"} />
            </Grid>
          )}
        </Grid>
      </Box>
    </>
  );
};

export default ClientRequestDetails;
