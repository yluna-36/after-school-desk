# 放学后的书桌

[在窗边写笔记 ↗](https://yluna-36.github.io/inner/lab/attempts/noa-pet/#noa/work)　·　[舞狮敲鼓 ↗](https://yluna-36.github.io/inner/lab/attempts/noa-pet/#uniform/lion)　·　[钢琴小夜曲 ↗](https://yluna-36.github.io/inner/lab/attempts/noa-pet/#evening/recital)

[![窗边的诺亚在桌上写笔记](cover.webp)](https://yluna-36.github.io/inner/lab/attempts/noa-pet/)

把「写笔记」调到 **0.25 倍速**，看金色笔帽后面那缕头发。最早它会跟着笔尖弯。把手、笔和袖口分出来，再补齐被挡住的头发，才让它只跟着头动。

拖着桌宠左右跑一圈，松手后点她打招呼。换到双人模式，试试[悄悄对视](https://yluna-36.github.io/inner/lab/attempts/noa-pet/#uniform/glance)，看看谁先转头。

## 素材与分工

这是我做的非官方同人桌宠。三位角色出自[《蔚蓝档案》](https://www.bluearchive-cn.com/)，游戏著作权人为 [NEXON Games](https://halfanniv.bluearchive-cn.com/)。下列角色设计和立绘署名按 [Schale DB](https://schaledb.com/student) 的对应服装版本列出。

| 桌宠 | 造型和画面参考 | 我的工作 · YLUNA |
| --- | --- | --- |
| 生盐诺亚 | [常服版](https://wiki.biligame.com/ba/Noa)的角色设计为 Hwansang，立绘画师为 DoReMi。 | 把手、袖口和笔单独分层，补齐发丝，调校笔尖落纸、停笔和抬头的节奏。 |
| 天雨亚子与空崎日奈 · 工作服 | [亚子](https://schaledb.com/student/ako)和[日奈](https://schaledb.com/student/hina)的常服设计与立绘均署名 DoReMi。日奈的造型还参考了[音彗こめと的漫画《勘違いヒナちゃん》](https://x.com/otohacomet_888/status/2003398746965705016)。 | 把两人转头的时间错开，做出「悄悄对视」，再编排递饭团、舞狮敲鼓等小剧场。 |
| 亚子与日奈 · 礼服 | [亚子](https://schaledb.com/student/ako_dress)和[日奈](https://schaledb.com/student/hina_dress)的游戏礼服立绘均署名 DoReMi。另参考了游戏画面和漫画局部。 | 把弹琴、翻谱、起身和谢幕串成一场无声演出，用曲线画出纸页弯起的过程。 |

我用 OpenAI 图像生成工具辅助绘制关键姿势、动作帧和窗边背景，把桌面版的六组单人动作和双人小剧场整理成 WebP 图集和动作包，再用 Canvas 实现拖动、变速和逐帧查看。

日奈漫画的中文参考图另标有「里芙」「鲨鱼辣椒汉化」。工作服双人图、礼服日奈的漫画局部和亚子礼服参考图的具体作者与首发链接仍待核实。参考图的使用许可尚未核实。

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

网页版独立于电脑上的桌宠应用。角色与参考素材的权利归各自权利人所有。
