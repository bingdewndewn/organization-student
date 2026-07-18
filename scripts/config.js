window.SITE_CONFIG = {
    // 站点基本信息
    SITE_NAME: '成都石室中学团委秘书处',

    // 导航菜单
    NAV_LINKS: [
        { name: '首页',   url: 'index.html',      page: 'index'      },
        { name: '活动集锦', url: 'activities.html', page: 'activities' },
        { name: '招新',   url: 'recruit.html',    page: 'recruit'    },
        { name: '联系我们', url: 'contact.html',   page: 'contact'   }
    ],

    // 联系方式（请联系我们页面使用）
    CONTACT: {
        wechat1: '秘书处官方微信',
        wechat2: '秘书处负责同学',
        email: 'shishi_tuanwei@example.com'
    }
};

console.log('✅ 站点配置已加载', window.SITE_CONFIG);
