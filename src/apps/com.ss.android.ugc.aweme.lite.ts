import { defineGkdApp } from '@gkd-kit/define';

export default defineGkdApp({
  id: 'com.ss.android.ugc.aweme.lite',
  name: '抖音极速版',
  groups: [
    //功能应用类
    {
      key: 40,
      name: '个人信息保护指引-同意',
      forcedTime: 60000,
      matchRoot: true,
      matchTime: 10000,
      actionMaximum: 1,
      resetMatch: 'activity',
      rules: [
        {
          matches: [
            '[text="个人信息保护指引"][vid="title"] < [vid="content_layout"] + * > @[text="同意"][clickable=true] + [text="不同意"]',
          ],
        },
      ],
    },
  ],
});
