Page({
    data: {
        account: '',
        password: '',
        passwordVisible: false,
        loading: false,
    },

    // 账号输入
    onAccountInput(e) {
        this.setData({ account: e.detail.value });
    },

    // 密码输入
    onPasswordInput(e) {
        this.setData({ password: e.detail.value });
    },

    // 切换密码可见性
    togglePasswordVisible() {
        this.setData({ passwordVisible: !this.data.passwordVisible });
    },

    // 登录
    onLogin() {
        const { account, password } = this.data;

        if (!account.trim()) {
            wx.showToast({ title: '请输入账号', icon: 'none' });
            return;
        }
        if (!password.trim()) {
            wx.showToast({ title: '请输入密码', icon: 'none' });
            return;
        }

        this.setData({ loading: true });

        // TODO: 调用后端登录接口
        wx.showToast({ title: '登录成功', icon: 'success' });
        this.setData({ loading: false });

        // 登录成功后跳转到首页
        // wx.switchTab({ url: '/pages/home/home' });
    },

    // 注册
    onRegister() {
        wx.showToast({ title: '注册功能开发中', icon: 'none' });
        // wx.navigateTo({ url: '/pages/register/register' });
    },

    // 忘记密码
    onForgotPassword() {
        wx.showToast({ title: '忘记密码功能开发中', icon: 'none' });
        // wx.navigateTo({ url: '/pages/forgot-password/forgot-password' });
    },
});
