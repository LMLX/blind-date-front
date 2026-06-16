const api = require('../../utils/api');

Page({
    data: {
        phone: '',
        password: '',
        passwordVisible: false,
        loading: false,
    },

    onPhoneInput(e) {
        this.setData({ phone: e.detail.value });
    },

    onPasswordInput(e) {
        this.setData({ password: e.detail.value });
    },

    togglePasswordVisible() {
        this.setData({ passwordVisible: !this.data.passwordVisible });
    },

    onLogin() {
        const { phone, password } = this.data;

        if (!phone.trim()) {
            wx.showToast({ title: '请输入手机号', icon: 'none' });
            return;
        }
        if (!/^1[3-9]\d{9}$/.test(phone.trim())) {
            wx.showToast({ title: '请输入正确的手机号', icon: 'none' });
            return;
        }
        if (!password.trim()) {
            wx.showToast({ title: '请输入密码', icon: 'none' });
            return;
        }

        this.setData({ loading: true });

        api.login(phone.trim(), password)
            .then((res) => {
                this.setData({ loading: false });
                wx.showToast({ title: '登录成功', icon: 'success' });
                // 存储 token 和用户信息
                if (res.data && res.data.token) {
                    wx.setStorageSync('token', res.data.token);
                }
                wx.setStorageSync('userInfo', res.data);
                setTimeout(() => {
                    wx.switchTab({ url: '/pages/home/home' });
                }, 1000);
            })
            .catch(() => {
                this.setData({ loading: false });
            });
    },

    onRegister() {
        wx.navigateTo({ url: '/pages/register/register' });
    },

    onForgotPassword() {
        wx.showToast({ title: '忘记密码功能开发中', icon: 'none' });
    },
});
