import { Link, Navigate } from "react-router-dom";

function PageNotFound() {
    return (
        <>
            <Navigate to={window.location.pathname}/>
        </>
    );
}

export default PageNotFound