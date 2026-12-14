import axios from 'axios';

// 比特银行 API 客户端
const bkbtcApiClient = axios.create({
    baseURL: 'https://bkbtc.api.btcfirwa.fun', // 比特银行 API 基础 URL
    // baseURL: 'https://dev.bkbtc.api.blockcool.xyz', // 比特银行 API 基础 URL

    timeout: 10000, // 请求超时设置
    headers: {
        'Content-Type': 'application/json',
    },
});

const bkbtcApiClient2 = axios.create({
    baseURL: 'https://bk2-api.btcfirwa.fun', // 比特银行 API 基础 URL
    // baseURL: 'https://dev.bkbtc.api.blockcool.xyz', // 比特银行 API 基础 URL

    timeout: 10000, // 请求超时设置
    headers: {
        'Content-Type': 'application/json',
    },
}); 

// 请求拦截器
bkbtcApiClient.interceptors.request.use(
    (config) => {
        // 在请求发送之前做一些处理，比如添加 token
        const token = localStorage.getItem('token'); // 假设你存储了 token
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 响应拦截器
bkbtcApiClient.interceptors.response.use(
    (response) => {
        return response.data; // 直接返回数据部分
    },
    (error) => {
        // 可以在这里处理错误
        return Promise.reject(error);
    }
);

bkbtcApiClient2.interceptors.response.use(
    (response) => {
        return response.data; // 直接返回数据部分
    },
    (error) => {
        return Promise.reject(error);
    }
);

// 比特银行 API 方法
export const bkbtcApi = {
    // 获取 BTC 价格
    getBTCPrice: () => {
        return bkbtcApiClient2.get('/v1/btc/price');
    },
    // 获取 BTC 地址
    getBTCAddress: (params) => {
        return bkbtcApiClient.get('/bkbtc/user/btc-address-by-icp', { params });
    },
    // 获取 icp 充值地址
    getICPAddress: (params) => {
        return bkbtcApiClient.get('/bkbtc/icp/topup-address', { params });
    },
    // 获取 icp 交易记录
    getICPTransactionRecords: (params) => {
        const {
            tokenId,
            kind = 'transfer',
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
            ...extraParams,
        };

        // 过滤空参数，避免把 undefined/null 传给后端
        const cleanedParams = Object.fromEntries(
            Object.entries(requestParams).filter(([, value]) => value !== undefined && value !== null && value !== '')
        );

        return bkbtcApiClient2.get('/v1/icp/transactions', { params: cleanedParams });
    },
};



// 默认导出
export default bkbtcApi;
