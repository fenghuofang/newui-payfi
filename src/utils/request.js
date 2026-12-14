/*
 * @Author: pq yxqxq79@gmail.com
 * @Date: 2025-08-14 23:37:15
 * @LastEditors: pq yxqxq79@gmail.com
 * @LastEditTime: 2025-11-24 16:33:00
 * @FilePath: \DCBBPrivated:\小花\lv-payfi-swap\src\utils\request.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
// src/api/api.js
import axios from 'axios';

const apiClient = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL || 'https://bk2-api.btcfirwa.fun',
    timeout: 10000, // 请求超时设置
    headers: {
        'Content-Type': 'application/json',
    },
});

// 持久化日志到 localStorage
const logToStorage = (type, message, data) => {
    try {
        const rawLogs = localStorage.getItem('api_logs') || '[]';
        let logs = [];

        try {
            logs = JSON.parse(rawLogs);
            if (!Array.isArray(logs)) {
                logs = [];
            }
        } catch {
            logs = [];
        }

        let serializedData = null;
        if (data !== undefined && data !== null) {
            try {
                serializedData = JSON.stringify(data);
            } catch {
                serializedData = '日志数据序列化失败';
            }
        }

        logs.push({
            time: new Date().toISOString(),
            type,
            message,
            data: serializedData
        });

        // 只保留最近 50 条
        if (logs.length > 50) {
            logs = logs.slice(-50);
        }

        localStorage.setItem('api_logs', JSON.stringify(logs));
    } catch (error) {
    }
};

// 请求拦截器
apiClient.interceptors.request.use(
    (config) => {
        // 在请求发送之前做一些处理，比如添加 token
        const token = localStorage.getItem('token'); // 假设你存储了 token
        if (!config.skipAuth && token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        // 记录请求日志
        logToStorage('REQUEST', `${config.method?.toUpperCase()} ${config.url}`, config.data);
        return config;
    },
    (error) => {
        logToStorage('REQUEST_ERROR', 'Request interceptor error', error.message);
        return Promise.reject(error);
    }
);

// 响应拦截器
apiClient.interceptors.response.use(
    (response) => {
        // 记录响应日志
        logToStorage('RESPONSE', `${response.config.method?.toUpperCase()} ${response.config.url}`, response.data);
        return response.data; // 直接返回数据部分
    },
    (error) => {
        // 记录错误日志
        const errorMsg = error.response?.data || error.message;
        logToStorage('ERROR', error.config?.url || 'Unknown', errorMsg);
        return Promise.reject(error);
    }
);

// API 封装方法
export const getData = (endpoint, config = {}) => {
    return apiClient.get(endpoint, config);
};

export const postData = (endpoint, data, config = {}) => {
    return apiClient.post(endpoint, data, config);
};

// 默认导出，兼容 request.get 和 request.post 调用方式
export default {
    get: getData,
    post: postData,
    // 你可以继续添加其他请求方法，如 PUT、DELETE 等
};
