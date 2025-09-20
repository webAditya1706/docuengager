import { useState } from "react";
import { useDispatch } from "react-redux";
import { ContactGetAllUnReadMessage } from "../../../redux/dev_aditya_action";
import PortalInbox from "../PortalInbox";

const ForApprovalMessages = () => {
  const dispatch = useDispatch();
  const [unreadMessageList, setUnredMessageList] = useState([]);
  const [loader, setLoader] = useState(true);

  const pageLoad = () => {
    setLoader(true);
    let obj = {
      filterBy: "forapproval",
    };
    dispatch(
      ContactGetAllUnReadMessage("forapproval", (status, res) => {
        if (status) {
          setUnredMessageList(res);
          setTimeout(() => {
            setLoader(false);
          }, [2000]);
        }
      })
    );
  };

  return (
    <PortalInbox
      messageList={unreadMessageList}
      setMessageList={setUnredMessageList}
      refreashMessage={pageLoad}
      messageType={"forapproval"}
      loader={loader}
      setLoader={setLoader}
    />
  );
};

export default ForApprovalMessages;
