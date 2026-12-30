# 我从 591 篇论文里选了 815 张图，做了一个大气科学图库

准备组会时，有没有遇到过这种情况？脑子里已经有了图的样子，却想不起在哪篇论文里见过。

比如，你想讲亚洲热浪的传播。图上最好有流函数异常作底色，有箭头表示波作用通量，还能并排对比两类热浪。可在文献库里搜“热浪”，翻了十几篇，看到的多是气温分布图。

于是我做了 **Atmos Atlas**，一个可以按“研究什么”和“怎么画”一起找图的大气科学网站。碰到不熟悉的指数，或者想弄明白图里的箭头怎么算，还可以接着查定义、看公式。

[打开 Atmos Atlas](https://jiuwanzhang02-cell.github.io/atmos-atlas/)　·　[论文图库](https://jiuwanzhang02-cell.github.io/atmos-atlas/#home)　·　[术语定义](https://jiuwanzhang02-cell.github.io/atmos-atlas/#definitions)　·　[研究方法](https://jiuwanzhang02-cell.github.io/atmos-atlas/#methods)

## 01　找图时，试试把两个条件放在一起

网站界面是英文的。打开 Gallery，在 **Topic（研究主题）** 里选 Heatwaves，再到 **Format（图件形式）** 里选 Wave activity flux，就能找到下面这张图。

![两类亚洲热浪的流函数扰动和波作用通量](docs/PMC12095606-4.jpg)

> Wang 等（2025），Nature Communications，图 4。原图未改动。[查看论文](https://doi.org/10.1038/s41467-025-60104-w) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

这张图值得借鉴的地方，是它把两个问题安排在了两个方向上。

**横着看，两类热浪有什么不同？** 左列是传播型热浪，右列是原地维持型热浪。底色表示 300 hPa 流函数扰动，箭头表示水平波作用通量。

**竖着看，接下来几天发生了什么？** 从上往下，依次是起始点气温达到峰值的当天、两天后和四天后。比较左右两列的后两行，就能看出传播路径附近的箭头有何差别。

下次要同时展示“两个试验”和“三个时次”，也可以试试这个排法。把试验放在不同列，把时次放在不同行，读者就知道该往哪里看。

图库目前支持 **24 个主题和 22 种图件形式**。想看某个模态的空间结构，可以选 EOF。想看降水带随时间如何移动，可以选 Hovmöller。打开图件还能放大看细节、查图注和 DOI，或收藏到当前浏览器。

遇到喜欢的配色，点 **Figure colours** 下的色块就能复制 HEX 色值。这里的颜色从图片中近似提取。下方的 Suggested palette 还提供连续、发散和分类三类配色建议。

## 图库收录了哪些期刊？

目前 GitHub 版共收录 **17 本期刊、591 篇论文、815 张图**。可以按期刊筛选，也可以在搜索框里输入 JC、CD、JGRA、ERL 等缩写。

**气象与气候专业期刊**

Journal of Climate、Climate Dynamics、Geophysical Research Letters、Journal of Geophysical Research: Atmospheres、Atmospheric Research、Environmental Research Letters、Atmospheric Chemistry and Physics。

**Nature 系列期刊**

[Nature Climate Change](https://jiuwanzhang02-cell.github.io/atmos-atlas/#home/ncc)、[Nature Geoscience](https://jiuwanzhang02-cell.github.io/atmos-atlas/#home/ngeo)、[Nature Water](https://jiuwanzhang02-cell.github.io/atmos-atlas/#home/nwater)、Nature Communications、Communications Earth & Environment、npj Climate and Atmospheric Science。

**综合与交叉学科期刊**

[PNAS](https://jiuwanzhang02-cell.github.io/atmos-atlas/#home/pnas)、Science Advances、One Earth、iScience。

## 02　连续热了 5 天，为什么统计结果会是 0？

假设某地连续 5 天的日最高气温都超过了当地对应日历日的第 90 百分位，这段时间的前一天和后一天都没超过。这算不算一次热浪？

打开 Definitions，先搜 [Heatwave（热浪）](https://jiuwanzhang02-cell.github.io/atmos-atlas/#definitions/heatwave)。如果采用连续至少 3 天超过上述阈值的研究定义，这 5 天就构成了 **1 次热浪**。

再搜 [WSDI（暖持续期指数）](https://jiuwanzhang02-cell.github.io/atmos-atlas/#definitions/wsdi)。它要求至少连续 6 天超过阈值，统计的是一年中落在这类持续暖期内的总天数。于是，同样这 5 天，对 WSDI 的贡献是 **0 天**。

> 读极端事件的图，我会先核对三件事。用什么变量？连续几天才算？纵轴数的是事件次数，还是天数？

[定义库](https://jiuwanzhang02-cell.github.io/atmos-atlas/#definitions)里有 210 个词条，分成三类。

**Indices｜144 个指数**　按大气、海洋、海气耦合、水文气候与极端事件、太阳活动分类。比如查 [NAO](https://jiuwanzhang02-cell.github.io/atmos-atlas/#definitions/nao)，可以对照站点气压差和高度场空间模态的算法，看看手头的指数是哪一种。

**Extremes｜20 个极端事件相关词条**　从热浪、寒潮、暴雨，到骤旱、野火、旱涝急转和复合热旱，重点说明判据、阈值和时间窗口。

**Concepts｜46 个基础概念**　从距平、主成分到位涡和罗斯贝波。碰到不熟悉的术语，可以顺着相关条目继续读。

## 03　EOF 图上方的百分数，能直接相加吗？

下面这张图研究的是非洲萨赫勒地区的降水。看第二行的观测结果，左图 C 标着 49.57%，右图 D 标着 8.13%。两个数加起来，代表什么？

![萨赫勒降水的前两个 EOF 模态](docs/PMC12366705-2.jpg)

> Wane 等（2025），Science Advances，图 2。原图未改动。[查看论文](https://doi.org/10.1126/sciadv.adu5415) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

C 和 D 是对同一份观测资料做 EOF 分析得到的前两个模态。两者合计解释了这份降水场 **57.70% 的方差**。到了第三行，资料换成了历史模拟，计算百分比时用到的总方差也变了，所以不能把两行的数字累加起来。

在 Methods 里打开 [EOF 分析](https://jiuwanzhang02-cell.github.io/atmos-atlas/#methods/eof)，可以从距平矩阵和面积权重开始，一步步看到空间模态、时间系数和方差贡献率是怎么算的。拖动示例中的滑块，还能看到多保留一个模态，累计解释方差会增加多少。

如果你想弄懂第一张热浪图里的箭头，可以查 [Takaya–Nakamura 波作用通量](https://jiuwanzhang02-cell.github.io/atmos-atlas/#methods/tn)。如果你在做气候变化检测与归因，可以打开 [最优指纹法](https://jiuwanzhang02-cell.github.io/atmos-atlas/#methods/fingerprint)，切换几组置信区间，看看“能否检测到信号”和“模拟幅度是否与观测相容”有什么区别。

[方法库](https://jiuwanzhang02-cell.github.io/atmos-atlas/#methods)目前收录 **13 种方法、33 组公式**，附有计算步骤、适用条件和参考文献。公式可以直接复制成 LaTeX，方便整理笔记。

## 在哪里打开 Atmos Atlas？

<img src="assets/atlas-qr.png" width="180" alt="Atmos Atlas 网站二维码">

> 微信长按识别二维码，打开 GitHub Pages 版

**网站**　<https://jiuwanzhang02-cell.github.io/atmos-atlas/>

**GitHub**　<https://github.com/jiuwanzhang02-cell/atmos-atlas>

如果你也有一类图总是很难找到，欢迎告诉我一个“研究主题＋图件形式”的组合。比如“东亚夏季风＋水汽通量剖面图”。

图库设计参考了 [SCI Figure Gallery](https://github.com/Chutj/sci-figure-gallery)，公式由 [KaTeX](https://katex.org/) 渲染。引用图件时，请核对原论文及单图授权，注明作者、出处、图号、许可和所做修改。

## 每周一，看看有哪些新图

**每周一北京时间上午 9 点**，[周更站点](https://atmos-atlas-zyd.smoky-tune-7022.chatgpt.site/)会自动检索新论文，筛选主题相关、标注清楚、授权明确的图件。遇到没有合适新图的一周，就保留现有内容。

GitHub Pages 展示的是仓库中的版本，目前与周更站点分开维护。想看最近一轮新增的图件，可以直接访问周更站点。
