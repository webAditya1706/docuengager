
const LocalStorageKeys = {
    LOGIN_CLIENT: "LoginClient",
    ACC_ID_CLIENT: "accIdClient",
    EMAIL_CLIENT: "EmailClient",
    PASSWORD_CLIENT: "passwordClient",
};

// export const setLocalStorageItem = (key, value) => {
//     localStorage.setItem(key, value);
// };

export const getLocalStorageItem = (key) => {
    return localStorage.getItem(key);
};

// export const setClientDetails = (login, accId, email, password) => {
//     setLocalStorageItem(LocalStorageKeys.LOGIN_CLIENT, login);
//     setLocalStorageItem(LocalStorageKeys.ACC_ID_CLIENT, accId);
//     setLocalStorageItem(LocalStorageKeys.EMAIL_CLIENT, email);
//     setLocalStorageItem(LocalStorageKeys.PASSWORD_CLIENT, password);
// };

export const getClientDetails = () => {
    return {
        login: getLocalStorageItem(LocalStorageKeys.LOGIN_CLIENT),
        accId: getLocalStorageItem(LocalStorageKeys.ACC_ID_CLIENT),
        email: getLocalStorageItem(LocalStorageKeys.EMAIL_CLIENT),
        password: getLocalStorageItem(LocalStorageKeys.PASSWORD_CLIENT),
    };
};
