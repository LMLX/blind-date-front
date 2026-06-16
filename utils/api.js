/**
 * API 接口层
 * 所有接口统一管理，页面只调用这里的方法
 */

const request = require('./request');
const config = require('./config');
const md5 = require('js-md5');

const api = {
    /**
     * 登录
     * @param {string} phone - 手机号
     * @param {string} password - 原始密码
     * @returns {Promise}
     */
    login(phone, password) {
        return request.post(config.api.login, {
            phone,
            password: md5(password),
        });
    },

    /**
     * 注册（租户注册）
     * @param {Object} params
     * @param {string} params.phone - 手机号
     * @param {string} params.password - 原始密码
     * @param {string} params.name - 姓名
     * @param {string} params.tenantName - 租户名称
     * @returns {Promise}
     */
    register({ phone, password, name, tenantName }) {
        return request.post(config.api.register, {
            phone,
            password: md5(password),
            name,
            tenantName,
        });
    },
};

module.exports = api;
