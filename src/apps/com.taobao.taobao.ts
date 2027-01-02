import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.taobao.taobao',
  name: '淘宝',
  groups: [
    //26.12.16-27.01.03 天猫超市-天天签到
    //26.12.16|26.12.20|26.12.25|
    //https://pages-fast.m.taobao.com/wow/an/cs/cs-main-sign-ssr/luck-sign?wh_ttid=phone
    {
      key: 10,
      name: '天猫超市-好运签-做任务',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.taobao.themis.container.app.TMSActivity',
        'com.taobao.android.tbabilitykit.pop.StdPopContainerActivity',
      ],
      rules: [
        {
          key: 0,
          name: '去签到',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去签到"] <n View <n View <n View <n View <n View < WebView < * <n WebView < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text="去签到"] <n View <n View <n View <n View <n View < WebView < * <n WebView < RelativeLayout < FrameLayout < ViewPager < RelativeLayout < [vid="tms_tab_content_view"]',
          ],
          activityIds: ['com.taobao.tao.TBMainActivity'],
        },
        {
          key: 1,
          name: '领任务',
          actionDelay: 2000,
          anyMatches: [
            '@[text="领任务"] - [text~="分享.*"] <n View[clickable=true] <n View <n View <n View < View <n View < WebView < * <n WebView < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text="领任务"] - [text~="分享.*"] <n View[clickable=true] <n View <n View <n View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="领奖励"] <n View[clickable=true] <n View <n View <n View < View <n View < WebView < * <n WebView < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text="领奖励"] <n View[clickable=true] <n View <n View <n View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '任务已完成 快去领奖励',
          action: 'back',
          matches: [
            '[text="快去领奖励"] -n [text="任务已完成"] <n @[desc="任务已完成 快去领奖励"][clickable=true] <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '领奖励',
          anyMatches: [
            '@[text="领奖励"] <n View[clickable=true] <n View <n View <n View < View <n View < WebView < * <n WebView < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text="领奖励"] <n View[clickable=true] <n View <n View <n View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '赚好运金 兑好礼-×',
          anyMatches: [
            '@Image[width=height][clickable=true] - [text="赚好运金 兑好礼"] < View < View <n View < View <n View < WebView < * <n WebView < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@Image[width=height][clickable=true] - [text="赚好运金 兑好礼"] < View < View <n View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text~="领任务|领奖励"] - [text~="分享.*"] <n View[clickable=true] <n View <n View <n View < View <n View < WebView < * <n WebView < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text~="领任务|领奖励"] - [text~="分享.*"] <n View[clickable=true] <n View <n View <n View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          key: 5,
          name: '去补签',
          actionMaximum: 1,
          anyMatches: [
            '@Image <n View[clickable=true] - [text="赚好运金"] <n View <n View <n View <n View < View < WebView < * <n WebView < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@Image <n View[clickable=true] - [text="赚好运金"] <n View <n View <n View <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="立即补签"][clickable=true] <n View <n View <n View <n View < View <n View <n View <n View < WebView < * <n WebView < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text="立即补签"][clickable=true] <n View <n View <n View <n View < View <n View <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          key: 6,
          name: '立即补签',
          anyMatches: [
            '@[text="立即补签"][clickable=true] <n View <n View <n View <n View < View <n View <n View <n View < WebView < * <n WebView < FrameLayout < FrameLayout < [id="android:id/content"]',
            '@[text="立即补签"][clickable=true] <n View <n View <n View <n View < View <n View <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
      ],
    },
    //薅羊毛 赚话费
    {
      key: 20,
      name: '薅羊毛 赚话费',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.taobao.tao.welcome.Welcome',
        'com.taobao.themis.container.app.TMSActivity',
      ],
      rules: [
        {
          key: 0,
          name: '待领',
          actionMaximum: 1,
          anyMatches: [
            'TextView < @View[clickable=true] - TextView - TextView < View <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            'TextView < @View[clickable=true] - TextView - TextView < View <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
          excludeMatches: [
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
        },
        {
          key: 1,
          name: '每日签到-立即领取',
          anyMatches: [
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
        },
        {
          key: 2,
          name: '签到奖励',
          anyMatches: [
            '[text="签到奖励"] <n View[index=parent.childCount.minus(1)] < @[id="feedBubble"][clickable=true] <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '[text="签到奖励"] <n View[index=parent.childCount.minus(1)] < @[id="feedBubble"][clickable=true] <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
          excludeMatches: [
            'TextView < @View[clickable=true] - TextView - TextView < View <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            'TextView < @View[clickable=true] - TextView - TextView < View <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
        },
        {
          key: 3,
          name: '产粮机',
          anyMatches: [
            '[text="装满啦"] <n @View[clickable=true] < View <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '[text="装满啦"] <n @View[clickable=true] < View <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
          excludeMatches: [
            'TextView < @View[clickable=true] - TextView - TextView < View <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            'TextView < @View[clickable=true] - TextView - TextView < View <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '[text="签到奖励"] <n View[index=parent.childCount.minus(1)] < @[id="feedBubble"][clickable=true] <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '[text="签到奖励"] <n View[index=parent.childCount.minus(1)] < @[id="feedBubble"][clickable=true] <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '薅羊毛 赚话费-点击5个商品',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.taobao.android.detail.alittdetail.TTDetailActivity',
        'com.taobao.themis.container.app.TMSActivity',
      ],
      rules: [
        {
          key: 0,
          name: '商品点击',
          action: 'clickCenter',
          actionDelay: 2000,
          anyMatches: [
            '[text="商品点击"] <n View < @View[clickable=true] <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '[text="商品点击"] <n View < @View[clickable=true] <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
          excludeMatches: [
            'TextView < @View[clickable=true] - TextView - TextView < View <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            'TextView < @View[clickable=true] - TextView - TextView < View <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '@[text="立即领取"][clickable=true] <n View < View <n View <n View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '[text="签到奖励"] <n View[index=parent.childCount.minus(1)] < @[id="feedBubble"][clickable=true] <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '[text="签到奖励"] <n View[index=parent.childCount.minus(1)] < @[id="feedBubble"][clickable=true] <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '[text="装满啦"] <n @View[clickable=true] < View <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '[text="装满啦"] <n @View[clickable=true] < View <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '@[text="立即领取"][clickable=true] <n View <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '@[text="立即领取"][clickable=true] <n View <n View <n View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
            '[text="点击"] <n @View <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '浏览推荐商品领*g饲料-立即领取',
          anyMatches: [
            '@[text="立即领取"][clickable=true] <n View <n View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '@[text="立即领取"][clickable=true] <n View <n View <n View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
        },
        {
          preKeys: [3, 4, 5, 6, 7],
          key: 2,
          matches: [
            '@[desc="返回，按钮"][clickable=true] < FrameLayout < LinearLayout < FrameLayout < LinearLayout < [vid="actionbar_layout"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          matches: [
            '@View[index=0] < View[index=0] <n View < View < View < View <n View <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [2],
          key: 4,
          matches: [
            '@View[index=0] < View[index=1] <n View < View < View < View <n View <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [2],
          key: 5,
          matches: [
            '@View[index=1] <n View[index=0] < View < View < View < View <n View <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [2],
          key: 6,
          matches: [
            '@View[index=1] <n View[index=1] <n View < View < View < View <n View <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          preKeys: [2],
          key: 7,
          matches: [
            '@View[index=2] <n View[index=0] < View < View < View < View <n View <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
        },
        {
          key: 8,
          anyMatches: [
            '[text="任务已完成"] < @View[clickable=true] <n View <n View <n View < View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
            '[text="任务已完成"] < @View[clickable=true] <n View <n View <n View < View < WebView < * <n WebView < FrameLayout < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
        },
      ],
    },
    //芭芭农场
    {
      key: 30,
      name: '芭芭农场',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.taobao.tao.welcome.Welcome',
        'com.taobao.themis.container.app.TMSActivity',
      ],
      rules: [
        {
          key: 0,
          name: '点击领取',
          anyMatches: [
            '@Button[text~=".*点击领取"][clickable=true] <n View < View <n View < View < View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [vid="tms_fragment_container" || id="android:id/content"]',
            '@[text="点击领取"] <n View + Button[text~=".*点击领取"][clickable=true] <n View <n View < View <n View < View < View < View <n View < WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup < [vid="tms_fragment_container"]',
          ],
        },
      ],
    },
    {
      key: 398,
      name: '百度地图-点商品',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['com.alibaba.triver.container.TriverMainActivity'],
      rules: [
        {
          key: 0,
          name: '任务指引',
          matches: [
            '@[text~=".*领取.*"][clickable=true] < LinearLayout < ScrollView <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '弹窗-×',
          matches: [
            '@TextView - [id="J_red_dlg_wrap"] <n View < View <n View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
          ],
        },
        {
          key: 2,
          name: '淘宝福利红包-恭喜获得-去会场逛逛-×',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.5',
          },
          actionDelay: 1000,
          matches: [
            '@TextView[index=parent.childCount.minus(1)] -n [text="恭喜获得"] <n View < View <n View < View <n View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
          ],
        },
        {
          key: 3,
          name: '去购买|一键领取优惠|领取',
          anyMatches: [
            '[text="更多精选商品推荐"] - @TextView <n View < [id="J_u_root"] < View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
            '@TextView - [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
            '@TextView < View < [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
            '@[text="领取"] <n View < View < [id$="One-coupons-boom-container"] < View <n View < [id="J_u_root"] < View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
          ],
          excludeMatches: [
            '@TextView - [id="J_red_dlg_wrap"] <n View < View <n View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
            '@[text="正在跳转详情页..."] -n [text="恭喜你, 获得优惠"] <n View < View <n View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
            '@TextView[index=parent.childCount.minus(1)] -n [text="恭喜获得"] <n View < View <n View < View <n View < WebView < * <n [id="com.taobao.taobao.triver_taobao:id/triver_webview_id"]',
          ],
        },
        {
          key: 4,
          name: '商品弹窗',
          fastQuery: true,
          action: 'back',
          matches: [
            '@[vid="fl_tt_detail_inside_container"] <n LinearLayout <n FrameLayout < FrameLayout < LinearLayout <n FrameLayout < LinearLayout < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.taobao.android.tbabilitykit.pop.StdPopActivityGroup',
          ],
        },
        {
          preKeys: [4],
          key: 5,
          name: '淘金币-返回-<',
          action: 'back',
          matches: [
            '[text="返回"] < @View[clickable=true] < View < View < View <n View <n WebView < * <n WebView < RelativeLayout < RelativeLayout < ViewGroup <n [id="android:id/content"]',
          ],
          activityIds: ['com.taobao.themis.container.app.TMSActivity'],
        },
        {
          preKeys: [3],
          key: 6,
          name: '商品页-<',
          action: 'back',
          actionDelay: 2000,
          matches: [
            '@[desc="返回，按钮"][clickable=true] < FrameLayout < LinearLayout < FrameLayout < LinearLayout < [vid="actionbar_layout"]',
          ],
          activityIds: [
            'com.taobao.themis.container.app.TMSActivity',
            'com.taobao.android.detail.alittdetail.TTDetailActivity',
          ],
        },
        {
          key: 7,
          name: '任务已完成',
          matches: [
            '@[text="返回"][clickable=true] <n LinearLayout < ScrollView <n LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 399,
      name: '一淘-跳过',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          name: '去百亿补贴完成任务',
          matches: [
            '@[text^="去百亿补贴完成任务"][clickable=true] <n View < View < View < [id="root"] < View < WebView < * <n WebView < RelativeLayout - [vid="tms_title_bar"]',
          ],
          activityIds: ['com.taobao.themis.container.app.TMSActivity'],
        },
        {
          preKeys: [0, 1],
          key: 1,
          name: '淘宝首页-百亿补贴-活动横幅',
          matches: [
            'FrameLayout - @FrameLayout - FrameLayout < FrameLayout < FrameLayout < FrameLayout <n RecyclerView < FrameLayout <n ViewPager <n ViewGroup < LinearLayout < FrameLayout < ViewPager < FrameLayout <n [vid="home_swipe_refresh"]',
          ],
          activityIds: ['com.taobao.tao.TBMainActivity'],
        },
        {
          preKeys: [0],
          key: 2,
          name: '淘宝首页-百亿补贴',
          matches: [
            '[desc="百亿补贴"] < LinearLayout <n @[desc="百亿补贴"][clickable=true] < [desc="百亿补贴"]',
          ],
          activityIds: ['com.taobao.tao.TBMainActivity'],
        },
      ],
    },
    //功能应用类
    {
      key: 400,
      name: '温馨提示-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="同意"][vid="provision_positive_button"][clickable=true] < LinearLayout -n FrameLayout > [text="温馨提示"][vid="provision_title_text"]',
          ],
          activityIds: ['com.taobao.tao.welcome.Welcome'],
        },
      ],
    },
    {
      key: 401,
      name: '剪贴板信息-取消',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="取消"][clickable=true] < LinearLayout < ScrollView - * [text="剪贴板信息"]',
          ],
          activityIds: ['com.alibaba.triver.container.TriverMainActivity'],
        },
      ],
    },
    //首页广告类
    {
      key: 500,
      name: '首页广告-跳过',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      matchTime: 10000,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[vid="ll_close"][clickable=true] > [text="跳过"][vid="tv_close"] + [text~="[0-9]"][vid="tv_countdown"]',
          ],
          activityIds: ['com.taobao.themis.container.app.TMSActivity'],
        },
      ],
    },
    {
      key: 501,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          fastQuery: true,
          matches: [
            '@[desc="关闭按钮"][clickable=true] - [vid="poplayer_native_state_id"] < FrameLayout < [vid="poplayer_inner_view"]',
            '@Image[clickable=true] < View <n View < View <n [id="mayfly-modal-wrapper"] <n View <n View < WebView < * <n WebView < RelativeLayout < [vid="tms_tab_content_view"]',
            '@Image[clickable=true] < View <n View < View <n [id="mayfly-modal-wrapper"] <n View < View <n View < WebView < * <n WebView < RelativeLayout < FrameLayout < ViewPager < RelativeLayout < [vid="tms_tab_content_view"]',
          ],
          activityIds: [
            'com.taobao.tao.welcome.Welcome',
            'com.taobao.tao.TBMainActivity',
          ],
        },
      ],
    },
  ],
});
