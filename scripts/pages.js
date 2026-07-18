/* ============================================================
   活动集锦 - 时间线数据 + 无限下滑加载
   ============================================================
   如需增删活动条目，直接编辑下方 TIMELINE_DATA 数组即可。
   每条记录字段：date(日期)、title(标题)、desc(描述)、image(图片地址)
   ============================================================ */

(function () {
    'use strict';

    // 图片生成接口（遵守图片资源规范）
    var IMG_API = 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=';
    var IMG_SUFFIX = '&image_size=landscape_4_3';

    function img(prompt) {
        return IMG_API + encodeURIComponent(prompt) + IMG_SUFFIX;
    }

    // 时间线数据（按时间倒序，最新的在前）
    var TIMELINE_DATA = [
        {
            date: '2026.10',
            title: '秋季文艺汇演',
            desc: '一年一度的校园文艺汇演如约而至，秘书处承担节目统筹与后台保障工作，灯光与掌声背后，是同学们无数个日夜的排练与坚持。',
            image: img('Chinese high school students dance performance on stage during school cultural festival, colorful stage lights, vibrant atmosphere, performance photography')
        },
        {
            date: '2026.09',
            title: '开学升旗仪式',
            desc: '新学期第一次升旗仪式，国旗护卫队步伐铿锵，全体师生肃立致敬，秘书处负责流程协调与现场秩序维护。',
            image: img('Chinese high school students solemn flag raising ceremony on sunny morning, national flag raised high, school plaza, bright blue sky, documentary photography')
        },
        {
            date: '2026.06',
            title: '社区志愿服务',
            desc: '秘书处组织团员走进社区，开展环境清洁与文明宣传志愿活动，用行动践行“服务社会”的青春诺言。',
            image: img('Chinese high school students wearing red volunteer vests cleaning up a community park, sunny day, community service documentary photography')
        },
        {
            date: '2026.05',
            title: '五四主题团日',
            desc: '为纪念五四运动，校团委举办主题团日活动，秘书处策划互动环节，引导同学们传承五四精神，激扬青春理想。',
            image: img('Chinese high school students in themed Youth League day activity, holding banners, group photo with smiles, school courtyard, festive atmosphere')
        },
        {
            date: '2026.04',
            title: '春季田径运动会',
            desc: '春日暖阳下的田径盛会，秘书处负责检录与成绩记录，看台上此起彼伏的加油声，是校园最热烈的风景。',
            image: img('Chinese high school students competing in a relay race on a school track field, cheering teammates, sunny day, dynamic sports photography')
        },
        {
            date: '2026.03',
            title: '博物馆社会实践',
            desc: '组织部分团员前往博物馆开展社会实践，在历史与文化的对话中拓宽视野，秘书处全程负责联络与后勤。',
            image: img('Chinese high school students visiting a museum on an educational field trip, listening to a guide, taking photos, learning atmosphere, documentary style')
        },
        {
            date: '2026.01',
            title: '学生干部培训营',
            desc: '为期两天的学生干部培训营，秘书处牵头组织破冰与研讨环节，帮助新任干部快速成长，凝聚团队力量。',
            image: img('Chinese high school student leaders in a leadership training workshop, brainstorming around a table with sticky notes, collaborative atmosphere, modern classroom')
        },
        {
            date: '2025.12',
            title: '一二·九主题团日',
            desc: '以“铭记历史·歌唱青春”为主题开展团日活动，秘书处统筹节目编排与物资准备，同学们用歌声致敬先辈。',
            image: img('Chinese high school students themed Youth League day celebration with red banners and balloons, group singing, school hall, warm festive lighting')
        },
        {
            date: '2025.11',
            title: '校园文化节',
            desc: '为期一周的校园文化节，秘书处协调各社团展演，从舞台搭建到流程衔接，处处都有秘书处同学忙碌的身影。',
            image: img('Chinese high school students performing cultural show on outdoor stage, colorful decorations, audience watching, vibrant school festival photography')
        },
        {
            date: '2025.10',
            title: '重阳敬老志愿行',
            desc: '重阳节之际，秘书处组织志愿者前往敬老院慰问老人，陪老人聊天、表演节目，传递温暖与陪伴。',
            image: img('Chinese high school students visiting elderly people at a nursing home, chatting and smiling warmly, volunteer service documentary photography')
        },
        {
            date: '2025.09',
            title: '新学期团员大会',
            desc: '新学期第一次团员大会顺利召开，秘书处负责会议记录与考勤，明确本学期工作方向与重点任务。',
            image: img('Chinese high school students attending a Youth League committee meeting in a modern classroom, taking notes attentively, warm natural lighting, documentary style')
        },
        {
            date: '2025.09',
            title: '开学典礼保障',
            desc: '新学年开学典礼上，秘书处承担签到引导与现场协调工作，以细致的服务迎接每一位石室学子归来。',
            image: img('Chinese high school students helping at a school opening ceremony entrance, welcoming students, bright morning light, school gate, documentary photography')
        }
    ];

    // 每次渲染的条目数
    var BATCH_SIZE = 4;

    var renderIndex = 0;
    var timelineEl = null;
    var loaderEl = null;
    var observer = null;
    var isLoading = false;

    function createItem(item, idx) {
        var side = idx % 2 === 0 ? 'left' : 'right';
        var div = document.createElement('div');
        div.className = 'timeline-item ' + side;
        div.setAttribute('data-aos', 'fade-up');

        div.innerHTML =
            '<span class="timeline-dot"></span>' +
            '<div class="timeline-card">' +
                '<img class="timeline-image" src="' + item.image + '" alt="' + escapeHtml(item.title) + '" loading="lazy" decoding="async">' +
                '<span class="timeline-date"><i class="far fa-calendar"></i> ' + escapeHtml(item.date) + '</span>' +
                '<h3 class="timeline-title">' + escapeHtml(item.title) + '</h3>' +
                '<p class="timeline-desc">' + escapeHtml(item.desc) + '</p>' +
            '</div>';

        return div;
    }

    function escapeHtml(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function renderBatch() {
        if (isLoading) return;
        isLoading = true;

        var end = Math.min(renderIndex + BATCH_SIZE, TIMELINE_DATA.length);
        var fragment = document.createDocumentFragment();

        for (; renderIndex < end; renderIndex++) {
            fragment.appendChild(createItem(TIMELINE_DATA[renderIndex], renderIndex));
        }

        timelineEl.appendChild(fragment);

        // 重新初始化 AOS，让新元素也有动画
        if (window.AOS) {
            window.AOS.refresh();
        }

        // 重新绑定图片悬停效果
        if (typeof initAnimatedImages === 'function') {
            initAnimatedImages();
        }

        // 全部渲染完成
        if (renderIndex >= TIMELINE_DATA.length) {
            showEndIndicator();
            if (observer) observer.disconnect();
        }

        isLoading = false;
    }

    function showEndIndicator() {
        loaderEl.innerHTML =
            '<span class="end-line"></span>' +
            '已浏览全部活动' +
            '<span class="end-line"></span>';
        loaderEl.classList.add('timeline-end');
    }

    function setupInfiniteScroll() {
        if (!('IntersectionObserver' in window)) {
            // 不支持时直接渲染全部
            while (renderIndex < TIMELINE_DATA.length) {
                renderBatch();
            }
            return;
        }

        observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting && renderIndex < TIMELINE_DATA.length) {
                    renderBatch();
                }
            });
        }, {
            rootMargin: '0px 0px 300px 0px',
            threshold: 0
        });

        observer.observe(loaderEl);
    }

    function init() {
        timelineEl = document.getElementById('timeline');
        loaderEl = document.getElementById('timelineLoader');

        if (!timelineEl) return;

        // 首屏先渲染一批
        renderBatch();

        // 设置无限下滑
        setupInfiniteScroll();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function initVideoPlayer() {
        var videoContainer = document.getElementById('videoContainer');
        if (!videoContainer) return;

        var videoCover = videoContainer.querySelector('.video-cover');
        var videoFrameContainer = videoContainer.querySelector('.video-frame-container');
        var autoplayIframe = document.getElementById('autoplayIframe');

        if (!videoCover || !videoFrameContainer || !autoplayIframe) return;

        videoCover.addEventListener('click', function () {
            videoCover.style.opacity = '0';
            videoFrameContainer.style.display = 'block';

            var realSrc = autoplayIframe.getAttribute('data-src');
            autoplayIframe.src = realSrc;

            setTimeout(function () {
                videoCover.style.display = 'none';
                autoplayIframe.style.opacity = '1';
            }, 50);
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initVideoPlayer);
    } else {
        initVideoPlayer();
    }
})();
