import axios from "axios";
// import constant from "../utils/constant.js";
import qs from "querystring";
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const mainURL = process.env.REACT_APP_END_POINT;
// const mainURL="http://192.168.0.231:3002";
// console.log(mainURL)
const API_URL = mainURL + "/api/"
function toastBasicOption() {
    return {
        position: "top-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true
    }
}
export function errorToast(msg) {
    toast.error(msg, toastBasicOption());
}
export function successToast(msg) {
    toast.success(msg, toastBasicOption());
    // toast.success(msg, {
    //   position: toast.POSITION.TOP_RIGHT
    // });
}
export async function userLogin(val, url, cb) {
    axios
        .post(API_URL + url, val)
        .then(res => {
            // console.log("succes", res);
            cb(res);
        })
        .catch(error => {
            // console.log("error", error)
            if (error.status === 400) {
                errorToast(error.response.data.message);
            } else {
                if (error.response) {
                    cb(error.response.data);
                }
                // if (!error.response) {
                //     cb(error);
                // }
            }
        });
}

export async function getAllTransactionBySwitch(val, url, cb) {

    axios
        .post(API_URL + url, val)
        .then(res => {
            // console.log(`from service`, res)
            cb(res);
        })
        .catch(error => {
            console.log(error)
            if (error.status === 400) {
                errorToast(error.response.data.message);
            } else {
                if (error.response) {
                    cb(error.response.data);
                }
                if (!error.response) {
                    cb(error);
                }
            }
        });
}
export async function getAllTransaction(url, cb) {

    axios
        .post(API_URL + url)
        .then(res => {
            cb(res);
        })
        .catch(error => {
            // console.log(error)
            if (error.status === 400) {
                errorToast(error.response.data.message);
            } else {
                if (error.response) {
                    cb(error.response.data);
                }
                // if (!error.response) {
                //     cb(error);
                // }
            }
        });
}
export async function getCategory(url, cb) {
    axios
        .get(API_URL + url)
        .then(res => {
            console.log("succes", res);
            cb(res);
        })
        .catch(error => {
            console.log("error", error)
            if (error.status === 400) {
                errorToast(error.response.data.message);
            } else {
                if (error.response) {
                    cb(error.response.data);
                }
                // if (!error.response) {
                //     cb(error);
                // }
            }
        });
}

export async function getAccount(url, cb) {
    axios
        .get(API_URL + url)
        .then(res => {
            // console.log("succes", res);
            cb(res);
        })
        .catch(error => {
            console.log("error", error)
            if (error.status === 400) {
                errorToast(error.response.data.message);
            } else {
                if (error.response) {
                    cb(error.response.data);
                }
                // if (!error.response) {
                //     cb(error);
                // }
            }
        });
}

export async function setAllTransation(val, url, cb) {
    axios
        .post(API_URL + url, val)
        .then(res => {
            // console.log("succes", res);
            cb(res);
        })
        .catch(error => {
            console.log("error", error)
            if (error.status === 400) {
                errorToast(error.response.data.message);
            } else {
                if (error.response) {
                    cb(error.response.data);
                }
                // if (!error.response) {
                //     cb(error);
                // }
            }
        });
}

function Services() {
    // Authentication

}

export default Services
