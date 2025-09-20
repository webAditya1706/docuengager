import { useState } from "react";
import { useDispatch } from "react-redux";
import { ContactGetAllUnReadMessage } from "../../../redux/dev_aditya_action";
import PortalInbox from "../PortalInbox";

const ApprovedMessages = () => {
  const dispatch = useDispatch();
  const [unreadMessageList, setUnredMessageList] = useState([]);
  const [loader, setLoader] = useState(true);

  const pageLoad = () => {
    setLoader(true);
    let obj = {
      filterBy: "approved",
    };
    dispatch(
      ContactGetAllUnReadMessage("approved", (status, res) => {
        setUnredMessageList(res);
        setTimeout(() => {
          setLoader(false);
        }, [2000]);
      })
    );
  };

  return (
    <PortalInbox
      messageList={unreadMessageList}
      setMessageList={setUnredMessageList}
      refreashMessage={pageLoad}
      messageType={"approved"}
      loader={loader}
      setLoader={setLoader}
    />
  );
};

export default ApprovedMessages;
