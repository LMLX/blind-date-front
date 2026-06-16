/**
 * 网络请求封装
 * 统一处理 token、异常、loading 等
 */

const config = require('./config');

/**
 * 发起请求
 * @param {Object} options
 * @param {string} options.url - 接口路径（不含 baseUrl）
 * @param {string} options.method - 请求方法，默认 POST
 * @param {Object} options.data - 请求参数
 * @param {boolean} options.showLoading - 是否显示 loading，默认 false
 * @param {boolean} options.showToast - 失败时是否自动弹 toast，默认 true
 * @returns {Promise}
 */
function request(options) {
    const {
        url,
        method = 'POST',
        data = {},
        showLoading = false,
        showToast = true,
    } = options;

    if (showLoading) {
        wx.showLoading({ title: '加载中...', mask: true });
    }

    const token = wx.getStorageSync('token') || '';

    return new Promise((resolve, reject) => {
        wx.request({
            url: config.baseUrl + url,
            method,
            header: {
                'Content-Type': 'application/json',
                Authorization: token ? `Bearer ${token}` : '',
            },
            data,
            success: (res) => {
                if (showLoading) wx.hideLoading();

                if (res.statusCode === 200) {
                    const result = res.data;
                    // 统一判断业务状态码，兼容 code === 200 或 code === 0 为成功
                    if (result.code === 200 || result.code === 0) {
                        resolve(result);
                    } else {
                        if (showToast) {
                            wx.showToast({
                                title: result.msg || '请求失败',
                                icon: 'none',
                            });
                        }
                        reject(result);
                    }
                } else if (res.statusCode === 401) {
                    // token 过期，清除并跳转登录页
                    wx.removeStorageSync('token');
                    wx.removeStorageSync('userInfo');
                    wx.showToast({ title: '登录已过期，请重新登录', icon: 'none' });
                    setTimeout(() => {
                        wx.reLaunch({ url: '/pages/login/login' });
                    }, 1000);
                    reject(res);
                } else {
                    if (showToast) {
                        wx.showToast({ title: '服务器开小差了', icon: 'none' });
                    }
                    reject(res);
                }
            },
            fail: (err) => {
                if (showLoading) wx.hideLoading();
                if (showToast) {
                    wx.showToast({ title: '网络异常，请稍后重试', icon: 'none' });
                }
                reject(err);
            },
        });
    });
}

module.exports = {
    get(url, data, options = {}) {
        return request({ ...options, url, method: 'GET', data });
    },
    post(url, data, options = {}) {
        return request({ ...options, url, method: 'POST', data });
    },
    put(url, data, options = {}) {
        return request({ ...options, url, method: 'PUT', data });
    },
    delete(url, data, options = {}) {
        return request({ ...options, url, method: 'DELETE', data });
    },
};
