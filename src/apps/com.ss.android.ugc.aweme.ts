import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.ss.android.ugc.aweme',
  name: '抖音',
  groups: [
    //21.12.22开始 抖音月付·月付金
    {
      key: 10,
      name: '月付金-签到可得',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bullet.ui.BulletContainerActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '[text="签到可得"] <n @View[clickable=true] < View < View <n View < View < View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          matches: ['@ImageButton[clickable=true] -n [text="签到成功 月付金"]'],
        },
      ],
    },
    {
      key: 11,
      name: '月付金-赚月付金',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          actionDelay: 2000,
          matches: [
            '@[text="去完成"] - [getChild(1).text!~="一键.*|.*笔.*"] < View <n View < View < View <n View <n View < View < View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '[text="签到可得"] <n @View[clickable=true] < View < View <n View < View < View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
            '@ImageButton[clickable=true] -n [text="签到成功 月付金"]',
          ],
          activityIds: ['.bullet.ui.BulletContainerActivity'],
        },
        {
          preKeys: [0],
          key: 1,
          name: '浏览难不倒你吧小游戏得月付金',
          actionDelay: 15000,
          matches: [
            '@[desc="关闭"] <n ViewGroup - FrameLayout > [desc="游戏中心"]',
          ],
          activityIds: [
            'com.minigame.merge.miniapphost.placeholder.MiniGameActivity',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '退出游戏',
          matches: ['@ImageView - ViewGroup < ViewGroup - ScrollView'],
          activityIds: [
            'com.minigame.merge.miniapphost.placeholder.MiniGameActivity',
          ],
        },
        {
          preKeys: [0],
          key: 3,
          name: '浏览钱包页面',
          action: 'back',
          actionDelay: 15000,
          matches: [
            '[id*="plugin"] <n FrameLayout < FrameLayout - * @ViewGroup < ViewGroup < ViewGroup <n FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['.cjpay.hostimpl.container.CJLiveDummyActivity'],
        },
        {
          preKeys: [0],
          key: 4,
          name: '浏览天天开宝箱活动',
          actionDelay: 5000,
          action: 'back',
          matches: [
            'FrameLayout > FrameLayout > ViewGroup > FrameLayout > ImageView + TextView',
          ],
          activityIds: [
            'com.bytedance.android.shopping.store.tabkit.container.TabKitActivity',
          ],
        },
        {
          preKeys: [0],
          key: 5,
          name: '月付金-浏览好物竞拍得月付金',
          action: 'back',
          actionDelay: 15000,
          matches: [
            'FrameLayout < [id*="plugin"] - FrameLayout < FrameLayout < FrameLayout',
          ],
          activityIds: ['.live.LiveDummyActivity'],
        },
      ],
    },
    {
      key: 19,
      name: '抖音月付-弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          anyMatches: [
            '@[name*="Image"][clickable=true] < View < View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
            '@[desc="关闭弹窗"][width=height][clickable=true] <n View <n AlertDialog <n View < View < WebView < WebView < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
            '@[desc="关闭弹窗"][width=height][clickable=true] <n View <n AlertDialog <n View < View < View < WebView < WebView < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
            '@Image[width=height] < View[clickable=true] < View <n View < View <n View < View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            '.bullet.ui.BulletContainerActivity',
            '.cjpay.hostimpl.container.CJLiveDummyActivity',
          ],
        },
      ],
    },
    //26.07.20-26.08.20 理财-发财金
    {
      key: 20,
      name: '理财-弹窗广告',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.bullet.ui.BulletContainerActivity',
        'com.tt.miniapphost.placeholder.MiniAppHostStackActivity',
        'com.bytedance.kmp.open_platform.kmp_miniapp_business_impl.process.container.MiniAppHostStackActivity',
        'com.bytedance.kmp.open_platform.kmp_miniapp_business_impl.process.container.MiniAppChildProcessMultiInsActivity',
      ],
      rules: [
        {
          key: 0,
          name: '弹窗-×',
          anyMatches: [
            '@ImageView[width=height] - ImageView < ViewGroup - ScrollView < ViewGroup <n FrameLayout < FrameLayout',
            'ViewGroup[index=parent.childCount.minus(1)] - ViewGroup - ViewGroup - @ImageView[width=height] < ViewGroup - ScrollView < ViewGroup <n FrameLayout < FrameLayout',
            'ImageView[width=height][index=parent.childCount.minus(1)] - ViewGroup < ViewGroup - ScrollView < ViewGroup <n FrameLayout < FrameLayout < ViewFactoryHolder < View < View < View < View < View < View < View < View < ComposeView < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '发财金-签到领-更多 >',
          actionDelay: 2000,
          matches: [
            'ImageView -n @ImageView[width=height] < ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView <n ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView < FrameLayout < FrameLayout < ViewFactoryHolder < View < View < View < View < View < View < View < View < ComposeView < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 21,
      name: '理财-发财金-立即签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.bytedance.android.anniex.container.AnnieXHostActivity',
      ],
      rules: [
        {
          key: 0,
          name: '立即签到',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.43',
          },
          actionDelay: 2000,
          actionMaximum: 1,
          matches: [
            'ImageView -n ImageView - ViewGroup < @LinearLayout < HorizontalScrollView < ScrollView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            'ViewGroup <n @ViewGroup < ViewGroup <n ViewGroup <n FrameLayout < FrameLayout < FrameLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
            'ImageView[width<=0] < @ViewGroup -n ImageView - ViewGroup < LinearLayout < HorizontalScrollView < ScrollView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '签到成功 恭喜获得-开心收下',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.8',
          },
          actionDelay: 1000,
          matches: [
            'ViewGroup <n @ViewGroup < ViewGroup <n ViewGroup -n ScrollView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 22,
      name: '理财-*发财金已到账',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          key: 0,
          name: '逛商城福利-弹窗-×',
          matches: [
            '@ImageView[width=height] < ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['.live.LiveDummyActivity'],
        },
        {
          key: 1,
          name: '逛商城福利/浏览行情信息20秒',
          action: 'back',
          matches: [
            'ImageView < FrameLayout - [id*="cj_plugin"] < FrameLayout < FrameLayout - LinearLayout >n [id="android:id/content"]',
          ],
          excludeMatches: [
            '@ImageView < ViewGroup < ViewGroup < ViewGroup <n ViewGroup <n FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            '.live.LiveDummyActivity',
            'com.tt.miniapphost.placeholder.MiniAppHostStackActivity',
            'com.bytedance.kmp.open_platform.kmp_miniapp_business_impl.process.container.MiniAppHostStackActivity',
          ],
        },
        {
          key: 2,
          name: '浏览投资日历20秒',
          matches: [
            'ImageView < FrameLayout - [id*="cj_plugin"] < FrameLayout < FrameLayout - * @[desc="返回按钮"] <n View < View < View',
          ],
          activityIds: ['.bullet.ui.BulletContainerActivity'],
        },
        {
          key: 3,
          name: '浏览投资日历-一键添加自选-×',
          matches: [
            '[text="一键添加自选"] <n View -n @[desc="关闭"][clickable=true] < View <n View -n View',
          ],
          activityIds: ['.bullet.ui.BulletContainerActivity'],
        },
        {
          key: 4,
          name: '浏览抖音保险15秒',
          matches: [
            'ImageView < FrameLayout - [id*="cj_plugin"] < FrameLayout < FrameLayout - * @[desc="关闭页面"][clickable=true] <n View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.bytedance.android.anniex.container.AnnieXHostActivity',
          ],
        },
        {
          key: 5,
          name: '钱包页',
          action: 'back',
          matches: [
            'ImageView < FrameLayout - [id*="cj_plugin"] < FrameLayout < FrameLayout - * @ViewGroup < ViewGroup + ViewGroup[height=0] <n FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['.cjpay.hostimpl.container.CJLiveDummyActivity'],
        },
        {
          key: 6,
          name: '任务完成 恭喜获得-开心收下',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.8',
          },
          actionDelay: 1000,
          matches: [
            'ImageView[height>0] < @ViewGroup < ViewGroup - ViewGroup < ViewGroup - ScrollView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: [
            'com.bytedance.android.anniex.container.AnnieXHostActivity',
          ],
        },
      ],
    },
    {
      key: 23,
      name: '理财-抽奖',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bullet.ui.BulletContainerActivity'],
      rules: [
        {
          key: 0,
          name: '抽发财金',
          matches: [
            '@ViewGroup[childCount=0] - ImageView <n LinearLayout < HorizontalScrollView < ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '恭喜抽中奖品',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.8',
          },
          actionDelay: 1000,
          matches: [
            'ImageView[height>0] < @ViewGroup < ViewGroup - ViewGroup < ViewGroup - ScrollView < FrameLayout < FrameLayout < FrameLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //福利中心
    {
      key: 30,
      name: '福利中心-连续签到领奖励',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bullet.ui.BulletContainerActivity'],
      rules: [
        {
          key: 0,
          name: '今日签到',
          matches: [
            '@[text="今日签到"] <n View <n View < AlertDialog < View <n View <n View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '恭喜获得奖励-开心收下',
          matches: [
            '@[desc="开心收下"] <n View < View < AlertDialog < View <n View <n View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '弹窗-×',
          anyMatches: [
            '@[desc="关闭"] <n AlertDialog < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
            '@[desc="关闭"] <n AlertDialog < View <n View <n View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[text="今日签到" || desc="开心收下"] <n View <n View < AlertDialog < View <n View <n View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //今日待办|日常任务
    {
      key: 31,
      name: '福利中心-今日待办|日常任务',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bullet.ui.BulletContainerActivity'],
      rules: [
        {
          key: 31,
          name: '去完成',
          actionDelay: 2000,
          anyMatches: [
            '@[text="去完成"] <n View <n ListView <n View <n View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
            '@[text="去完成"] <n View <n ListView <n View <n View <n View < View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
          excludeMatches: [
            '@[desc="关闭"] <n AlertDialog < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
            '@[desc="关闭"] <n AlertDialog < View <n View <n View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
            '@[text="去领奖"][clickable=true] <n View < View < View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
            '@[desc="关闭弹窗"] <n View < View <n View < View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          name: '去领奖',
          key: 11,
          matches: [
            '@[text="去领奖"][clickable=true] <n View < View < View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 12,
          name: '恭喜获得额外奖励-立即收下-×',
          matches: [
            '@[desc="关闭弹窗"] - [text="立即收下"] <n View < View <n View < View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [31],
      key: 32,
      name: '福利中心-去完成-从钱包进入(保险页面|「看病报销」)',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.cjpay.hostimpl.container.CJLiveDummyActivity'],
      rules: [
        {
          preKeys: [31],
          key: 0,
          action: 'back',
          actionDelay: 5000,
          matches: [
            '@[desc^="保险"] <n ViewGroup < ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView <n ViewGroup <n FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [31],
      key: 33,
      name: '福利中心-去完成-体验抽奖',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bullet.ui.BulletContainerActivity'],
      rules: [
        {
          preKeys: [31],
          key: 0,
          action: 'back',
          actionDelay: 5000,
          matches: [
            'TextView[width=0][index=parent.childCount.minus(1)] - @TextView[clickable=true] < View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [31],
      key: 34,
      name: '福利中心-去完成-浏览(看病保频道|保险产品)',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.bytedance.android.anniex.container.AnnieXHostActivity',
      ],
      rules: [
        {
          preKeys: [31],
          key: 0,
          action: 'clickCenter',
          actionDelay: 1000,
          anyMatches: [
            '@[desc="关闭页面"][clickable=true] <n View <n View < View - [getChild(0).text="恭喜完成任务"] < View < WebView < WebView < FrameLayout < FrameLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
            '@[desc="关闭页面"][clickable=true] <n View <n View < View < View - [getChild(0).text="恭喜完成任务"] < View < WebView < WebView < FrameLayout < FrameLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [31],
      key: 35,
      name: '福利中心-去完成-搜索(看病保进入频道|「抖音保险」)',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.search.activity.SearchResultActivity'],
      rules: [
        {
          preKeys: [31],
          key: 0,
          anyMatches: [
            '@[desc="关闭页面"][clickable=true] <n View <n View < View < WebView < WebView < FrameLayout < FrameLayout <n LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 1, 31],
          key: 1,
          action: 'back',
          actionDelay: 5000,
          matches: [
            '[text~="看病保|抖音保险"] < FrameLayout < ViewGroup - FrameLayout > @[desc="返回"][clickable=true] < FrameLayout <n RelativeLayout <n RelativeLayout < LinearLayout <n FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [1, 2],
          key: 2,
          action: 'back',
          matches: [
            '@[desc="返回"][clickable=true] < FrameLayout <n RelativeLayout <n RelativeLayout < LinearLayout <n FrameLayout < FrameLayout <n FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [31],
      key: 36,
      name: '福利中心-查看账单',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.cjpay.hostimpl.container.CJLiveDummyActivity'],
      rules: [
        {
          preKeys: [1, 31],
          key: 0,
          name: '弹窗-×',
          matches: [
            '@[desc="关闭"][clickable=true] <n View <n View < WebView < WebView < FrameLayout < FrameLayout <n LinearLayout <n FrameLayout < RelativeLayout < FrameLayout <n ViewGroup < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 31],
          key: 1,
          action: 'back',
          actionDelay: 5000,
          matches: [
            'ViewGroup[index=parent.childCount.minus(1)] - @ViewGroup - ViewGroup - ViewGroup < FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '残忍离开',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.928',
          },
          actionDelay: 1000,
          matches: [
            'ViewGroup[index=parent.childCount.minus(1)] - @ViewGroup - ViewGroup - ViewGroup - ViewGroup < FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
            'ViewGroup[index=parent.childCount.minus(1)] < @ViewGroup < ViewGroup < FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [31],
      key: 37,
      name: '福利中心-看电费账单',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        'com.bytedance.android.anniex.container.AnnieXHostActivity',
      ],
      rules: [
        {
          preKeys: [1, 31],
          key: 0,
          name: '弹窗-×',
          anyMatches: [
            '@[desc="关闭"][clickable=true] <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
            '@[desc="关闭"][clickable=true] <n View <n View < WebView < WebView < FrameLayout < FrameLayout <n LinearLayout <n FrameLayout < RelativeLayout < FrameLayout <n ViewGroup < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0, 31],
          key: 1,
          action: 'back',
          actionDelay: 5000,
          matches: [
            '@[desc="返回"][clickable=true] < View < View < View < WebView < WebView < FrameLayout < FrameLayout <n LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [31],
      key: 38,
      name: '福利中心-逛理财福利',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.live.LiveDummyActivity'],
      rules: [
        {
          preKeys: [31],
          key: 0,
          action: 'back',
          actionDelay: 5000,
          matches: [
            'Image < @View[clickable=true] < View < [id="JS_PageHeader"] < [id="JS_PageLayout"] < View < View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '我知道了',
          matches: [
            '@[text="我知道了"][clickable=true] <n View <n View <n View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 2,
          name: '离开',
          matches: [
            '@[text="离开"][clickable=true] <n View < AlertDialog < View <n View < WebView < WebView < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      scopeKeys: [31],
      key: 39,
      name: '福利中心-逛充值中心',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: [
        '.main.MainActivity',
        '.live.LiveDummyActivity',
        '.cjpay.hostimpl.container.CJLiveDummyActivity',
      ],
      rules: [
        {
          preKeys: [31],
          key: 0,
          action: 'back',
          matches: [
            '@ViewGroup[index=parent.childCount.minus(1)] < ViewGroup < ViewGroup < ViewGroup <n FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '我',
          matches: [
            '@[text="我"] < RelativeLayout < RelativeLayout < RelativeLayout <n FrameLayout < FrameLayout <n [vid="root_view"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '我的钱包',
          matches: [
            '@[desc="我的钱包"][clickable=true] <n View < View < ComposeView < HorizontalScrollView < ViewGroup <n LinearLayout <n ViewGroup < [vid="scroll_layout"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          name: '保险',
          matches: [
            '@[desc^="保险"] <n ViewGroup < ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView <n ViewGroup <n FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '福利中心',
          actionDelay: 5000,
          matches: [
            '[text="福利中心"] - Image < @View[clickable=true] <n View <n View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < FrameLayout < LinearLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 40,
      name: '福利中心-去懂车帝',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bullet.ui.BulletContainerActivity'],
      rules: [
        {
          key: 0,
          matches: [
            '@ImageView[clickable=true] < LinearLayout + [text="懂车帝"] <n FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
        },
      ],
    },
    //任务中心
    {
      key: 50,
      name: '任务中心-天天预约领金币-看视频*秒领',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bullet.ui.BulletContainerActivity'],
      rules: [
        {
          key: 0,
          name: '看视频*秒领',
          matches: [
            'HorizontalScrollView > LinearLayout > ViewGroup > @[desc="看视频"] + [desc~="[0-9]+"] + [desc="秒"] + [desc="领"] + [desc="直接领"]',
          ],
        },
        {
          key: 1,
          name: '看*秒领预约奖励',
          swipeArg: {
            start: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.75',
            },
            end: {
              x: 'screenWidth*0.5',
              y: 'screenHeight*0.25',
            },
            duration: 200,
          },
          actionMaximum: 10,
          actionCd: 5000,
          anyMatches: [
            '@[desc="视频"][vid="viewpager"] <<n * +n * [text~="看00:[0-9][0-9]领预约奖励"]',
            '@[desc="视频"][vid="viewpager"] <<n * +n * [text~="00:[0-9][0-9]"]',
          ],
          activityIds: ['.main.MainActivity'],
        },
        {
          key: 2,
          name: '点击领预约奖励',
          action: 'clickCenter',
          anyMatches: [
            '@[text="点击领预约奖励"]',
            'FrameLayout > @ViewGroup[clickable=true] > View + FrameLayout > LinearLayout > ImageView',
          ],
          activityIds: ['.main.MainActivity'],
        },
        {
          key: 3,
          name: '一键领取',
          matches: [
            '@[desc="一键领取"][index=parent.childCount.minus(1)] < ViewGroup <n ViewGroup < LinearLayout < HorizontalScrollView < ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
          excludeMatches: [
            'ImageView < ViewGroup < ViewGroup - @ViewGroup < LinearLayout < HorizontalScrollView < ScrollView - ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
        },
        {
          key: 4,
          name: '金币领取成功-开心收下',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.675',
          },
          matches: [
            'ImageView < ViewGroup < ViewGroup - @ViewGroup < LinearLayout < HorizontalScrollView < ScrollView - ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
        },
        {
          key: 5,
          name: '立即预约领金币',
          matches: [
            'ViewGroup - @ViewGroup - ViewGroup - ImageView - ViewGroup < ViewGroup - ViewGroup < LinearLayout < HorizontalScrollView < ScrollView - ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
        },
        {
          key: 6,
          name: '立即预约领取',
          matches: [
            '@[desc="立即预约领取"] < ViewGroup <n ViewGroup < LinearLayout < HorizontalScrollView < ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
          excludeMatches: [
            'ViewGroup - @ViewGroup - ViewGroup - ImageView - ViewGroup < ViewGroup - ViewGroup < LinearLayout < HorizontalScrollView < ScrollView - ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
        },
        {
          key: 7,
          name: '恭喜预约成功',
          matches: [
            'ImageView - @ImageView[width=height] < ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
        },
        {
          key: 8,
          name: '恭喜预约成功-×',
          position: {
            left: 'width * 0.91',
            top: 'height * 0.13',
          },
          actionDelay: 2000,
          matches: [
            'ViewGroup < ViewGroup < @ViewGroup - ViewGroup < LinearLayout < HorizontalScrollView < ScrollView - ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
        },
        {
          key: 9,
          name: '恭喜获得惊喜奖励-×',
          action: 'clickCenter',
          matches: [
            'ViewGroup - ViewGroup - @ImageView[width=height] < ViewGroup - ViewGroup < LinearLayout < HorizontalScrollView < ScrollView - ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
        },
        {
          key: 10,
          name: '返回',
          action: 'back',
          anyMatches: [
            '[desc="直接领"] -n [getChild(0).desc="看视频"] - @ViewGroup < ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
            'ViewGroup[index=parent.childCount.minus(1)] - @[desc="一键领取"] < ViewGroup <n ViewGroup < LinearLayout < HorizontalScrollView < ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
        },
      ],
    },
    {
      key: 51,
      name: '任务中心-天天预约领金币-立即领取',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.bullet.ui.BulletContainerActivity'],
      rules: [
        {
          key: 0,
          name: '立即领取',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.8',
          },
          matches: [
            'TextureView < FrameLayout <n @ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
          excludeMatches: [
            'HorizontalScrollView > LinearLayout[childCount=2] > ViewGroup > ViewGroup > ViewGroup + @ViewGroup + ViewGroup',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '金币领取成功',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.555',
          },
          matches: [
            'HorizontalScrollView > LinearLayout[childCount=2] > ViewGroup > ViewGroup > ViewGroup + @ViewGroup + ViewGroup',
          ],
        },
        {
          key: 2,
          name: '选择你的惊喜奖励-选我',
          position: {
            left: 'width * 0.5',
            top: 'height * 0.8',
          },
          matches: [
            'ViewGroup[childCount>3] - ViewGroup[childCount>3] < @ViewGroup  + ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView < FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
        },
        {
          key: 3,
          name: '金币预约成功-我知道了-×',
          matches: [
            '@ImageView[width=height] <n ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView <n FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
        },
        {
          key: 4,
          name: '明天*点可领-返回',
          action: 'back',
          matches: [
            '@[desc~="明天.*点可领"] <n ViewGroup <n ViewGroup < ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView <n FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
          excludeMatches: [
            '@ImageView[width=height] <n ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView <n FrameLayout < FrameLayout < FrameLayout < FrameLayout < [vid="root_layout"]',
          ],
        },
        {
          preKeys: [4],
          key: 5,
          name: '提醒我来领-返回',
          action: 'back',
          matches: [
            'ScrollView > HorizontalScrollView > LinearLayout > ViewGroup + ViewGroup > ViewGroup + ImageView',
          ],
        },
      ],
    },
    //26.09.01-26.12.31 我的钱包-支付积分
    {
      key: 70,
      name: '我的钱包-今日签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.cjpay.hostimpl.container.CJLiveDummyActivity'],
      rules: [
        {
          key: 0,
          name: '立即签到',
          matches: [
            '[desc="返回 按钮"] - @ViewGroup[childCount=1] -n ViewGroup[childCount=1] < ViewGroup <n FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          preKeys: [0],
          key: 71,
          name: '×',
          position: {
            left: 'width*0.5',
            top: 'height*1.1',
          },
          actionDelay: 2000,
          matches: [
            '[desc="返回 按钮"] - ViewGroup[childCount=0] -n @ViewGroup[childCount=1] < ViewGroup <n FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 71,
      name: '我的钱包-弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.cjpay.hostimpl.container.CJLiveDummyActivity'],
      rules: [
        {
          key: 0,
          name: '放心借限时福利-一键领取',
          position: {
            left: 'width*0.5',
            top: 'height*0.788',
          },
          actionDelay: 1000,
          matches: [
            'ImageView[index=parent.childCount.minus(1)] < @ViewGroup <n FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '放心借限时福利-一键领取-×',
          matches: [
            '[text="21481b2d18854cc1981379915639d0d2~tplv-20ashz96qn-1"] < View + @[desc="关闭"][clickable=true] <n View <n View < WebView < WebView < FrameLayout < FrameLayout <n LinearLayout <n FrameLayout < RelativeLayout < FrameLayout <n ViewGroup < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '抖音支付-开心收下-×',
          matches: [
            '@ImageView[width=height] <n ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView < ViewGroup < FrameLayout < FrameLayout < FrameLayout <n LinearLayout <n FrameLayout < RelativeLayout < FrameLayout <n ViewGroup < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '提前缴燃气费-点击收下-×',
          matches: [
            '@[desc="close"][width=height] <n View < View < AlertDialog < View < WebView < WebView < FrameLayout < FrameLayout <n LinearLayout <n FrameLayout < RelativeLayout < FrameLayout <n ViewGroup < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 99,
      name: '抖音支付-半屏弹窗',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.cjpay.DyPayRooterActivity'],
      rules: [
        {
          key: 0,
          name: '推荐开通小额免密支付-×',
          matches: [
            '@ImageView[width=height][index=parent.childCount.minus(1)] < ViewGroup +n [desc="同意协议并安全开通"] <n ViewGroup < ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView < FrameLayout < FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 100,
      name: '支付成功',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.live.LiveDummyHybridTransparentActivity'],
      rules: [
        {
          key: 0,
          name: '弹窗广告-×',
          anyMatches: [
            '@[name*="Image"][width=height][index=parent.childCount.minus(1)] < View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
            '@[name*="Image"][width=height][index=parent.childCount.minus(1)] < View < View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 1,
          name: '半屏弹窗-×-放心借',
          matches: [
            '[name*="Image"] < View -n @[name*="Image"][width=height] < View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 2,
          name: '仍要关闭',
          matches: [
            '@[desc="仍要关闭"][clickable=true] < View <n View < View < View < View <n View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 3,
          name: '返回商户',
          actionDelay: 5000,
          matches: [
            'ViewGroup < @[desc="返回商户"] <n LinearLayout < HorizontalScrollView < ScrollView <n FrameLayout < FrameLayout < FrameLayout < LinearLayout <n FrameLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    //功能应用类
    {
      key: 400,
      name: '个人信息保护指引-同意',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          matches: [
            '@[text="同意"][clickable=true] <n LinearLayout - * [text="个人信息保护指引"] < LinearLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 401,
      name: '未成年人模式-不再提醒',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          key: 0,
          matches: [
            '[desc="关闭"] - LinearLayout > [text="未成年人模式"] +n LinearLayout > @[text="不再提醒"][clickable=true]',
          ],
          activityIds: ['.main.MainActivity'],
        },
      ],
    },
    //首页广告类
    {
      key: 501,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      activityIds: [
        '.wallet.ui.WalletActivity',
        '.live.LiveDummyHybridTransparentActivity',
        '.cjpay.hostimpl.container.CJLiveDummyActivity',
      ],
      rules: [
        {
          key: 11,
          matches: [
            '[desc="开心收下"] -n @ImageView <n ViewGroup <n LinearLayout < HorizontalScrollView < ScrollView < ViewGroup < FrameLayout < FrameLayout < FrameLayout <n LinearLayout <n FrameLayout < RelativeLayout < FrameLayout <n ViewGroup < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
    {
      key: 502,
      name: '半屏广告-×',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'activity',
      activityIds: ['.cjpay.hostimpl.container.CJLiveDummyActivity'],
      rules: [
        {
          key: 502,
          matches: [
            '@ImageButton[width=height][clickable=true] < View < View < View < WebView < WebView < FrameLayout < FrameLayout < FrameLayout < LinearLayout < FrameLayout < [id="android:id/content"]',
          ],
        },
      ],
    },
  ],
});
