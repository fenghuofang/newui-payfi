import { a as axios } from "./request-DKB5sXEr.js";
const bkbtcApiClient = axios.create({
  baseURL: "https://bkbtc.api.btcfirwa.fun",
  // 比特银行 API 基础 URL
  // baseURL: 'https://dev.bkbtc.api.blockcool.xyz', // 比特银行 API 基础 URL
  timeout: 1e4,
  // 请求超时设置
  headers: {
    "Content-Type": "application/json"
  }
});
const bkbtcApiClient2 = axios.create({
  baseURL: "https://bk2-api.btcfirwa.fun",
  // 比特银行 API 基础 URL
  // baseURL: 'https://dev.bkbtc.api.blockcool.xyz', // 比特银行 API 基础 URL
  timeout: 1e4,
  // 请求超时设置
  headers: {
    "Content-Type": "application/json"
  }
});
bkbtcApiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);
bkbtcApiClient.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    return Promise.reject(error);
  }
);
bkbtcApiClient2.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    return Promise.reject(error);
  }
);
const bkbtcApi = {
  // 获取 BTC 价格
  getBTCPrice: () => {
    return bkbtcApiClient2.get("/v1/btc/price");
  },
  // 获取 BTC 地址
  getBTCAddress: (params) => {
    return bkbtcApiClient.get("/bkbtc/user/btc-address-by-icp", { params });
  },
  // 获取 icp 充值地址
  getICPAddress: (params) => {
    return bkbtcApiClient.get("/bkbtc/icp/topup-address", { params });
  },
  // 获取 icp 交易记录
  getICPTransactionRecords: (params) => {
    const {
      tokenId,
      kind = "transfer",
      addr,
      limit = 10,
      offset = 0,
      ...extraParams
    } = params || {};
    const requestParams = {
      tokenId,
      kind,
      addr,
      limit,
      offset,
      ...extraParams
    };
    const cleanedParams = Object.fromEntries(
      Object.entries(requestParams).filter(([, value]) => value !== void 0 && value !== null && value !== "")
    );
    return bkbtcApiClient2.get("/v1/icp/transactions", { params: cleanedParams });
  }
};
export {
  bkbtcApi as b
};
