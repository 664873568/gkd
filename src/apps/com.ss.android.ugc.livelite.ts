import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.ss.android.ugc.livelite',
  name: '抖音商城',
  groups: [
    //功能应用类
    {
      key: 40,
      name: '检测到更新',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'app',
      rules: [
        {
          matches: ['@[text="以后再说"] < LinearLayout -n [text="检测到更新"]'],
          activityIds: ['com.ss.android.ugc.aweme.main.MainActivity'],
        },
      ],
    },
  ],
});
