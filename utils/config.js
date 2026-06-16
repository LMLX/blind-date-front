/**
 * 全局配置
 * 所有接口地址和环境配置统一管理
 */

// 环境切换：development / production
const ENV = 'development';

const config = {
    development: {
        baseUrl: 'http://127.0.0.1:8082',
    },
    production: {
        baseUrl: 'https://api.your-domain.com',
    },
};

// 当前环境配置
const currentConfig = config[ENV];

module.exports = {
    baseUrl: currentConfig.baseUrl,
    env: ENV,
    // API 路径统一管理
    api: {
        login: '/sysUser/login',
        register: '/sysUser/tenantRegister',
    },
};
