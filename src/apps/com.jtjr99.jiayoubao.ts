import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.jtjr99.jiayoubao',
  name: '加油宝',
  groups: [
    //每日赚积分
    {
      key: 0,
      name: '每日赚积分-每日签到',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[text="我知道了"][clickable=true] - [text$="积分"] - [text*="签到成功"] <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
          activityIds: ['.base.BrowserFullScreen'],
        },
      ],
    },
    {
      key: 1,
      name: '每日赚积分-评论',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.base.BrowserFullScreen'],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] - [text=" 赚3积分"] - [text^="评论3条"] <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
          excludeMatches: [
            '@[text="我知道了"][clickable=true] - [text$="积分"] - [text*="签到成功"] <n View < View < WebView < WebView < [vid="frameLayout"]',
            '@[text="待领取"][clickable=true] - [text=" 赚3积分"] - [text^="评论3条"] <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '点赞',
          actionDelay: 1000,
          matches: [
            '@[desc="点赞"] < View[clickable=true] < View <n View <n View <n View <n View < View < View <n View <n View < View < View < View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          preKeys: [1],
          key: 2,
          name: '回复',
          actionDelay: 1000,
          matches: [
            '@[desc="回复"] < View[clickable=true] < View <n View <n View <n View <n View < View < View <n View <n View < View < View < View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          name: '写评论',
          actionDelay: 1000,
          matches: [
            '@EditText[clickable=true] < View -n [text^="评论"] <n View < View < View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          preKeys: [3],
          key: 4,
          position: {
            left: 'width * 0.53',
            top: 'height * 1.3',
          },
          actionDelay: 2000,
          matches: [
            '[text="发布"] -n @EditText[clickable=true] < View <n View -n [text^="评论"] <n View < View < View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          preKeys: [4],
          key: 5,
          position: {
            left: 'width * 0.25',
            top: 'height * 1.7',
          },
          actionDelay: 2000,
          matches: [
            '[text="发布"] -n @EditText[clickable=true] < View <n View -n [text^="评论"] <n View < View < View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          preKeys: [5],
          key: 6,
          actionDelay: 1000,
          matches: [
            '@[text="发布"][clickable=true] -n [text="666"] < View <n View -n [text^="评论"] <n View < View < View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          preKeys: [6, 7],
          key: 7,
          action: 'back',
          actionDelay: 1000,
          matches: [
            '@[id="headerLeft"] < View[clickable=true] < View < View < View < View < View < View < View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          preKeys: [7, 8],
          key: 8,
          action: 'back',
          actionDelay: 1000,
          matches: [
            '@[id="headerLeft"] < View[clickable=true] < View < View < View < View < View < View < View < View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          key: 9,
          name: '待领取',
          actionDelay: 3000,
          matches: [
            '@[text="待领取"][clickable=true] - [text=" 赚3积分"] - [text^="评论3条"] <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
      ],
    },
    {
      key: 2,
      name: '每日赚积分-点赞',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.base.BrowserFullScreen'],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] - [text=" 赚3积分"] - [text^="点赞3条"] <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
          excludeMatches: [
            '@[text~="去完成|待领取"][clickable=true] - [text=" 赚3积分"] - [text^="评论3条"] <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          name: '点赞',
          actionDelay: 1000,
          matches: [
            '@[desc="点赞"] < View[clickable=true] < View <n View <n View <n View <n View < View < View <n View <n View < View < View < View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          preKeys: [1, 2],
          key: 2,
          action: 'back',
          actionDelay: 1000,
          matches: [
            '@[id="headerLeft"] < View[clickable=true] < View < View < View < View < View < View < View < View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          key: 3,
          name: '待领取',
          actionDelay: 3000,
          matches: [
            '@[text="待领取"][clickable=true] - [text=" 赚3积分"] - [text^="点赞3条"] <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
      ],
    },
    {
      key: 3,
      name: '每日赚积分-答题',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.base.BrowserFullScreen', '.base.Browser'],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] - [text=" 赚2积分"] - [text="每日正确答题赢积分"] <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
          excludeMatches: [
            '@[text~="去完成|待领取"][clickable=true] - [text=" 赚3积分"] - [text^="点赞3条"] <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          key: 1,
          name: '每日答题奖励',
          actionDelay: 1000,
          matches: [
            '@[text^="A"][clickable=true] -n [text="每日答题奖励"] < View <n View <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
          excludeMatches: [
            '@[text$="知道了"][clickable=true] -n [text~="恭喜你答对了|很遗憾答错了"] < View < View <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          key: 2,
          name: '恭喜你答对了|很遗憾答错了-*知道了',
          actionDelay: 1000,
          matches: [
            '@[text$="知道了"][clickable=true] -n [text~="恭喜你答对了|很遗憾答错了"] < View < View <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          preKeys: [2],
          key: 3,
          action: 'back',
          actionDelay: 1000,
          matches: [
            '@[vid="iv_back"] < [vid="view_back"][clickable=true] < RelativeLayout < ViewGroup < LinearLayout < LinearLayout < [id="android:id/content"]',
          ],
        },
        {
          key: 4,
          name: '待领取',
          actionDelay: 3000,
          matches: [
            '@[text="待领取"][clickable=true] - [text=" 赚2积分"] - [text="每日正确答题赢积分"] <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
      ],
    },
    {
      key: 4,
      name: '每日赚积分-冲榜',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      activityIds: ['.base.BrowserFullScreen', '.base.Browser'],
      rules: [
        {
          key: 0,
          name: '去完成',
          actionDelay: 2000,
          matches: [
            '@[text="去完成"][clickable=true] - [text=" 赚2积分"] - [text="参与冲榜赢豪礼活动15s"] <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
          excludeMatches: [
            '@[text~="去完成|待领取"][clickable=true] - [text=" 赚2积分"] - [text="每日正确答题赢积分"] <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          preKeys: [0],
          key: 1,
          action: 'back',
          actionDelay: 16000,
          matches: [
            '@TextView < View[clickable=true] <n View < View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
        {
          key: 2,
          name: '待领取',
          actionDelay: 3000,
          matches: [
            '@[text="待领取"][clickable=true] - [text=" 赚2积分"] - [text="参与冲榜赢豪礼活动15s"] <n View < View < WebView < WebView < [vid="frameLayout"]',
          ],
        },
      ],
    },
    //功能应用类
    {
      key: 40,
      name: '喜欢加油宝吗?-高冷拒绝',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: [
            '@[text="高冷拒绝"][vid="btn_cancel"][clickable=true] -n [text="喜欢加油宝吗?"] < LinearLayout < RelativeLayout < FrameLayout < [id="android:id/content"]',
          ],
          activityIds: ['.module.asset.balance.BalancesActivity'],
        },
      ],
    },
    //首页广告类
    {
      key: 50,
      name: '首页广告-跳过',
      forcedTime: 60000,
      matchRoot: true,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: ['[text^="跳过"][vid="btn_skip"][clickable=true]'],
          activityIds: ['.module.ucenter.enter.SplashScreenActivity'],
        },
      ],
    },
    {
      key: 51,
      name: '弹窗广告-×',
      forcedTime: 60000,
      matchRoot: true,
      matchDelay: 1000,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '@[vid="iv_close"][clickable=true] < RelativeLayout <n LinearLayout < RelativeLayout < [id="android:id/content"]',
          ],
          activityIds: [
            '.module.home.MainTabActivity',
            '.module.ucenter.enter.SplashScreenActivity',
          ],
        },
      ],
    },
  ],
});
