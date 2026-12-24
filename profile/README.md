<picture>
  <source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/PDSU-SLsec/.github/main/profile/assets/masthead-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="https://raw.githubusercontent.com/PDSU-SLsec/.github/main/profile/assets/masthead-light.svg">
  <img src="https://raw.githubusercontent.com/PDSU-SLsec/.github/main/profile/assets/masthead-light.svg" alt="SLsec — Prove. Learn. Evolve. Student-led cybersecurity research organization" width="100%">
</picture>

<div align="center">

**Prove. Learn. Evolve.**

SLsec 是平顶山学院信息工程学院学生主导的网络安全技术研究组织，关注网络攻防、底层系统、逆向工程、物联网与硬件安全、密码学等方向。以实践求证，以学习拓界，以共享进化。

<sub><a href="https://slsec.top/">官方站点</a> · <a href="#关于-slsec">关于</a> · <a href="#研究方向">研究方向</a> · <a href="#开源项目">开源项目</a> · <a href="#成员与知识">成员与知识</a> · <a href="#加入我们">加入我们</a></sub>

</div>

<sub><b>01 — ABOUT</b></sub>

## 关于 SLsec

SLsec 是一个以**实践、研究与知识共享**为核心的学生技术组织。我们不设填鸭式课堂，也不把标准答案当作终点：安全研究始于亲手复现一个问题，成于把过程讲清楚，最终沉淀为他人可以复用、可以检验的成果。

我们希望每位成员都能在这里找到愿意长期投入的方向，在真实的题目、开源项目与技术写作中，把好奇变成可验证的能力。

- **实践优先** —— 先动手验证，再下结论；每一道题、每一个漏洞，都尽量在靶场或真实环境中复现。
- **开源协作** —— 工具、平台与学习资料以开源方式发布，让成果能够被复用、审计与改进。
- **技术积累** —— 把踩过的坑写成 Writeup、手册、速查卡片与出题笔记，留给下一届成员。
- **独立思考** —— 不迷信标准答案，先形成自己的判断，再在讨论与复盘中修正。
- **可验证的研究成果** —— 以可复现的实验、可运行的代码和可公开审阅的文档作为输出标准。

<sub><b>02 — RESEARCH AREAS</b></sub>

## 研究方向

我们围绕以下五个方向开展学习、训练与研究。每个方向都从基础出发，最终落到真实的题目、代码与可复现的实验上。

### 01 · Web Security & Penetration Testing

Web 应用与内网攻防。研究常见漏洞的成因、利用链与修复方式，覆盖代码审计、渗透测试、内网横向与防御演练。

### 02 · Binary Exploitation & Reverse Engineering

二进制利用与逆向工程。从汇编、调试器与二进制分析入手，理解程序在内存中的真实行为，研究栈与堆漏洞的利用及保护机制绕过。

### 03 · System Programming & Low-level Development

系统编程与底层开发。深入操作系统接口、网络协议栈、容器与虚拟化等底层实现，用 C、Rust 等系统级语言把安全理解做成可运行的工具与系统。

### 04 · IoT & Hardware Security

物联网与硬件安全。面向路由器、嵌入式设备与物联网终端，研究固件提取、协议分析、硬件调试与仿真。

### 05 · Cryptography & Applied Mathematics

密码学与应用数学。从数论与代数基础出发，理解经典密码算法的构造与分析，并关注它们在协议与系统中的实际使用方式。

<sub><b>03 — OPEN SOURCE</b></sub>

## 开源项目

我们尽量把平台、题库与知识库的源码公开，让外部可以阅读、部署、审计，也可以在此基础上继续构建。以下为当前公开仓库中最具代表性的项目。

### [writeup-platform](https://github.com/PDSU-SLsec/writeup-platform)

<sub>Rust · Axum · PostgreSQL · Vue 3 · AGPL-3.0</sub>

面向 [ret2shell](https://github.com/ret2shell/ret2shell) 训练场与赛事的自托管 CTF Writeup 提交平台。选手使用 ret2shell 验证码单点登录，提交 PDF / DOCX 格式的 Writeup；赛事管理员可在线阅读、查重、批量打包下载与管理提交。界面支持简体中文、繁体中文、英文与日文，提供 Docker Compose 一键部署。

### [CTF-Newbie-Sandbox](https://github.com/PDSU-SLsec/CTF-Newbie-Sandbox)

<sub>题库源码 · Web / Reverse / Pwn / Crypto / Misc / AI Security</sub>

与实验室公开的《平院网安 CTF 入门学习手册》配套的出题库，按手册章节组织为 Web 安全、逆向工程、二进制安全、密码学、Misc 与 AI 安全六个方向。题目难度递进，包含出题源码，供新生在学完对应章节后动手练习。

### [PDSU-SLsec.github.io](https://github.com/PDSU-SLsec/PDSU-SLsec.github.io)

<sub>VuePress 2 · Theme Hope · GitHub Actions · 知识库</sub>

实验室官方站点与技术知识库的源码，线上地址为 [slsec.top](https://slsec.top/)。内容覆盖 CTF 入门手册、Writeup 与出题笔记、技术沙龙资料、技术文章、Wiki 速查与运维记录；推送至 `main` 后由 GitHub Actions 自动构建并发布。

<sub>更多公开仓库：[slsec-recruit-2026](https://github.com/PDSU-SLsec/slsec-recruit-2026)（2026 招新宣讲演示文稿，纯静态 HTML，AGPL-3.0） · [slsec-recruit-video](https://github.com/PDSU-SLsec/slsec-recruit-video)（2026 招新宣传片生成源码，Remotion + React + TypeScript，AGPL-3.0）</sub>

<sub><b>04 — MEMBERS & KNOWLEDGE</b></sub>

## 成员与知识

SLsec 的积累来自每一届成员的记录与分享。我们鼓励每位成员建立自己的技术博客，持续记录学习过程、实验记录、漏洞分析、技术研究与项目成果。写下来，是把模糊的直觉变成可检验知识的第一步；公开出来，则让个人的学习汇入集体的知识体系。

### Members

以下为 SLsec 实验室当前成员。头像与 ID 均链接至各自的 GitHub 主页；标注博客的成员同时列出其个人技术博客（来自[成员博客 · 友链](https://slsec.top/friends/)）。

<table width="100%">
<tr>
<td align="center" width="50%"><a href="https://github.com/1uoshu"><img src="https://github.com/1uoshu.png?size=160" width="72" height="72" alt="1uoshu"></a><br><strong><a href="https://github.com/1uoshu">1uoshu</a></strong><br><sub><a href="https://1uoshu.github.io/">1uoshu.github.io</a></sub></td>
<td align="center" width="50%"><a href="https://github.com/732521151"><img src="https://github.com/732521151.png?size=160" width="72" height="72" alt="732521151"></a><br><strong><a href="https://github.com/732521151">732521151</a></strong></td>
</tr>
<tr>
<td align="center" width="50%"><a href="https://github.com/badDing137891"><img src="https://github.com/badDing137891.png?size=160" width="72" height="72" alt="badDing137891"></a><br><strong><a href="https://github.com/badDing137891">badDing137891</a></strong></td>
<td align="center" width="50%"><a href="https://github.com/better-learn-2026"><img src="https://github.com/better-learn-2026.png?size=160" width="72" height="72" alt="better-learn-2026"></a><br><strong><a href="https://github.com/better-learn-2026">better-learn-2026</a></strong></td>
</tr>
<tr>
<td align="center" width="50%"><a href="https://github.com/eleven97592"><img src="https://github.com/eleven97592.png?size=160" width="72" height="72" alt="eleven97592"></a><br><strong><a href="https://github.com/eleven97592">eleven97592</a></strong></td>
<td align="center" width="50%"><a href="https://github.com/kanaD3-Chan"><img src="https://github.com/kanaD3-Chan.png?size=160" width="72" height="72" alt="kanaD3-Chan"></a><br><strong><a href="https://github.com/kanaD3-Chan">kanaD3-Chan</a></strong><br><sub><a href="https://kanade-chan.top/">kanade-chan.top</a></sub></td>
</tr>
<tr>
<td align="center" width="50%"><a href="https://github.com/keyao1"><img src="https://github.com/keyao1.png?size=160" width="72" height="72" alt="keyao1"></a><br><strong><a href="https://github.com/keyao1">keyao1</a></strong></td>
<td align="center" width="50%"><a href="https://github.com/ksjq"><img src="https://github.com/ksjq.png?size=160" width="72" height="72" alt="ksjq"></a><br><strong><a href="https://github.com/ksjq">ksjq</a></strong></td>
</tr>
<tr>
<td align="center" width="50%"><a href="https://github.com/MaoNing1123"><img src="https://github.com/MaoNing1123.png?size=160" width="72" height="72" alt="MaoNing1123"></a><br><strong><a href="https://github.com/MaoNing1123">MaoNing1123</a></strong></td>
<td align="center" width="50%"><a href="https://github.com/miku06w"><img src="https://github.com/miku06w.png?size=160" width="72" height="72" alt="miku06w"></a><br><strong><a href="https://github.com/miku06w">miku06w</a></strong></td>
</tr>
<tr>
<td align="center" width="50%"><a href="https://github.com/Rey-oii1224"><img src="https://github.com/Rey-oii1224.png?size=160" width="72" height="72" alt="Rey-oii1224"></a><br><strong><a href="https://github.com/Rey-oii1224">Rey-oii1224</a></strong></td>
<td align="center" width="50%"><a href="https://github.com/shuang-du"><img src="https://github.com/shuang-du.png?size=160" width="72" height="72" alt="shuang-du"></a><br><strong><a href="https://github.com/shuang-du">shuang-du</a></strong></td>
</tr>
<tr>
<td align="center" width="50%"><a href="https://github.com/taodongyu"><img src="https://github.com/taodongyu.png?size=160" width="72" height="72" alt="taodongyu"></a><br><strong><a href="https://github.com/taodongyu">taodongyu</a></strong></td>
<td align="center" width="50%"><a href="https://github.com/wave-sky71"><img src="https://github.com/wave-sky71.png?size=160" width="72" height="72" alt="wave-sky71"></a><br><strong><a href="https://github.com/wave-sky71">wave-sky71</a></strong></td>
</tr>
</table>

<!--
维护者备注（渲染时不可见）：
- Members 区列出组织当前全部成员（https://github.com/orgs/PDSU-SLsec/people），只写 GitHub ID，不写真实姓名、年级或研究方向。
- 头像使用 GitHub 公开头像地址 https://github.com/<ID>.png?size=160；博客链接以 https://slsec.top/friends/ 为准，仅给确有公开博客的成员标注。
- 成员变动时请同步更新本表（按 GitHub ID 字母序、每行两位排列）。
- 头图由 profile/assets/source/build-masthead.mjs 生成；修改文案或配色后运行
  `node profile/assets/source/build-masthead.mjs` 重新生成两张 SVG。
-->

### 知识库与公共输出

实验室把日常学习与研究成果持续整理在公开站点与仓库中，供成员与访客查阅：

- [CTF 入门手册](https://slsec.top/ctf/) —— 从学习方法、通用基础到六大方向与工具清单的零基础教程。
- [Writeup 与出题笔记](https://slsec.top/ctf/writeup/) —— 赛题解析、内部训练题解与出题过程记录。
- [Wiki 速查](https://slsec.top/wiki/ctf/) —— Web、Reverse、Pwn、Crypto、Misc 等方向的速查卡片。
- [技术文章](https://slsec.top/articles/) 与 [沙龙资料](https://slsec.top/salon/) —— 开发随记、经验总结、分享材料与复盘。
- [参与贡献](https://slsec.top/contribute/) —— 如何向知识库提交内容、勘误与改进。

<sub><b>05 — JOIN US</b></sub>

## 加入我们

我们不设填鸭式课堂，也不以现成答案作为学习的终点。如果你愿意自己提出问题、动手验证，并把过程讲清楚，这里随时欢迎你。

### 我们期待这样的成员

1. **明确自己的技术发展方向** —— 在广泛尝试之后，选定一个愿意长期投入的方向。
2. **建立自己的知识体系** —— 用博客、笔记与代码仓库把零散的知识连接起来。
3. **通过项目驱动学习** —— 在真实的题目、工具或平台中学习，而不是停留在教程里。
4. **定期输出技术成果** —— 把学习过程、实验记录与漏洞分析写成可阅读、可复查的内容。
5. **积极参与开源协作** —— 把有价值的成果开源，也参与实验室与外部的开源项目。

### 从这里开始

1. **学会如何学习** —— 阅读[在第一步之前](https://slsec.top/ctf/before-begin.html)与[第一步](https://slsec.top/ctf/first-step.html)，了解自驱学习的方法与 CTF 的各个方向。
2. **完成第一个挑战** —— 在[第一步](https://slsec.top/ctf/first-step.html)一文中找到隐藏的 flag，并提交到[提交页](https://slsec.top/assets/html/first-ctf.html)；也可以在 [CTF 入门手册](https://slsec.top/ctf/) 中任选一个方向开始练习。
3. **加入招新群** —— QQ 群 `1093791593`，入群请填写「院系-专业-学号」。最新安排见[招新宣传](https://slsec.top/ctf/%E6%8B%9B%E6%96%B0%E5%AE%A3%E4%BC%A0.html)。
4. **线下交流** —— 实验室位于科技楼 S605B；到访前请先在群内联系负责人，确认是否方便。

---

<div align="center">
  <sub>
    <a href="https://slsec.top/">官方站点</a> · <a href="https://slsec.top/ctf/">知识库</a> · <a href="https://slsec.top/contribute/">参与贡献</a> · <a href="https://github.com/PDSU-SLsec">GitHub</a>
    <br><br>
    © SLsec · 平顶山学院信息工程学院网络安全实验室
    <br>
    企业合作与赞助请通过平顶山学院信息工程学院联系实验室指导老师
  </sub>
</div>
