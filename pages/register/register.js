const api = require('../../utils/api');

Page({
    data: {
        phone: '',
        password: '',
        confirmPassword: '',
        name: '',
        tenantName: '',
        passwordVisible: false,
        confirmPasswordVisible: false,
        loading: false,
    },

    onPhoneInput(e) {
        this.setData({ phone: e.detail.value });
    },

    onPasswordInput(e) {
        this.setData({ password: e.detail.value });
    },

    onConfirmPasswordInput(e) {
        this.setData({ confirmPassword: e.detail.value });
    },

    onNameInput(e) {
        this.setData({ name: e.detail.value });
    },

    onTenantNameInput(e) {
        this.setData({ tenantName: e.detail.value });
    },

    togglePasswordVisible() {
        this.setData({ passwordVisible: !this.data.passwordVisible });
    },

    toggleConfirmPasswordVisible() {
        this.setData({ confirmPasswordVisible: !this.data.confirmPasswordVisible });
    },

    onRegister() {
        const { phone, password, confirmPassword, name, tenantName } = this.data;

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
        if (password.trim().length < 6) {
            wx.showToast({ title: '密码长度不能少于6位', icon: 'none' });
            return;
        }
        if (password !== confirmPassword) {
            wx.showToast({ title: '两次密码输入不一致', icon: 'none' });
            return;
        }
        if (!name.trim()) {
            wx.showToast({ title: '请输入姓名', icon: 'none' });
            return;
        }
        if (!tenantName.trim()) {
            wx.showToast({ title: '请输入机构名称', icon: 'none' });
            return;
        }

        this.setData({ loading: true });

        api.register({
            phone: phone.trim(),
            password,
            name: name.trim(),
            tenantName: tenantName.trim(),
        })
            .then((res) => {
                this.setData({ loading: false });
                wx.showToast({ title: '注册成功', icon: 'success' });
                setTimeout(() => {
                    wx.navigateBack();
                }, 1000);
            })
            .catch(() => {
                this.setData({ loading: false });
            });
    },

    goLogin() {
        wx.navigateBack();
    },
});
