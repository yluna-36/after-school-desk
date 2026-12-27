# 放学后的书桌

[在窗边写笔记 ↗](https://yluna-36.github.io/inner/lab/attempts/noa-pet/#noa/work)　·　[舞狮敲鼓 ↗](https://yluna-36.github.io/inner/lab/attempts/noa-pet/#uniform/lion)　·　[钢琴小夜曲 ↗](https://yluna-36.github.io/inner/lab/attempts/noa-pet/#evening/recital)

[![窗边的诺亚在桌上写笔记](cover.webp)](https://yluna-36.github.io/inner/lab/attempts/noa-pet/)

把「写笔记」调到 **0.25 倍速**，看金色笔帽后面那缕头发。最早它会跟着笔尖弯。把手、笔和袖口分出来，再补齐被挡住的头发，才让它只跟着头动。

拖着桌宠左右跑一圈，松手后点她打招呼。换到双人模式，试试[悄悄对视](https://yluna-36.github.io/inner/lab/attempts/noa-pet/#uniform/glance)，看看谁先转头。

## 两种画法，共用一条进度条

| | 单人 | 双人 |
| --- | --- | --- |
| 画面 | 从 WebP 图集中裁出 192 × 208 的一格 | 从动作包按偏移量取 WebP 帧，绘到 384 × 416 的画布 |
| 转向 | 水平翻转跑步姿势 | 左右各有一组动作 |
| 定时 | 按动作设定步长 | 每一帧都有自己的停留时间 |

[desk.js](desk.js) 把拖动、点播、变速和逐帧定位接到同一套接口。快速换动作时会取消上一次加载，切到后台会暂停绘制。

[motion.js](motion.js) 只预解码当前帧前 5 步和后 10 步的窗口，跨场淡化时额外保留所需画面。跳出窗口的位图用完就释放。

**8.62 秒的《钢琴小夜曲》** 共用四个动作包。[动作表](motion.json) 里的 152 条记录展开为 184 个可定位的时间点。翻谱时，把一次停顿分成 33 步，共用同一张底图，只重画纸页的弧线。

## 本地运行

在仓库目录执行 `python3 -m http.server 8080 --bind 127.0.0.1`，打开 [本地页面](http://127.0.0.1:8080/)。动作素材由个人网站按需提供，首次播放需要联网。

用 Node.js 22 或更新版本运行 `node test.mjs`。测试使用模拟位图，对照 27 个动作包的长度检查全部索引、停留时间、取消加载与位图释放，无需联网。

《蔚蓝档案》非官方同人网页桌宠。角色与原素材权利归原权利人。此处展示网页版交互，独立于电脑上的桌宠应用。
