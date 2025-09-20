import { useState } from "react";
import ComponySetting from "./ComponySetting";
import UserSetting from "./UserSetting";

function Setting() {
  const [companyData, setCompanyData] = useState(null);

  const handleCompanyData = (data) => {
    setCompanyData(data);
  };

  return (
    <>
      <UserSetting companyData={companyData} />
      <ComponySetting onCompanyDataChange={handleCompanyData} />
    </>
  );
}

export default Setting;
