// NEWS shown on the homepage (newest 4) and on news.html (all), newest first.
// To add an item, copy one block, put it at the top, and change the fields:
//   date:     "Dec 2026"  (shown as 2026.12 on the Chinese page)
//   title:    short headline in English (optional)
//   title_zh: short headline in Chinese (optional)
//   text:     English text
//   text_zh:  Chinese text (optional; if left out, the English text is shown on the Chinese page too)
//   page:     a page with the full story, e.g. "news/2026-image-best-oral-award.html" (optional)
// You may use simple links in the text: <a href="https://...">link text</a>
window.NEWS = [
  {"date": "Dec 2026", "title": "New preprint on depth-progressive diffusion regularization for full-waveform inversion", "title_zh": "预印本发布｜全波形反演中的深度递进式扩散正则化", "text": "In our new preprint, Tariq Alkhalifah and I explore how to introduce a diffusion prior as full-waveform inversion converges from shallow to deep. We test how strongly to apply that prior when the geology differs from the training examples.", "text_zh": "我与 Tariq Alkhalifah 教授在新预印本中提出 DPDiffFWI，让扩散正则化顺应全波形反演由浅入深的收敛过程。我们还考察了当目标构造与训练样本差异较大时，先验约束的强弱如何影响反演结果。", "page": "news/2026-dpdifffwi.html"},
  {"date": "Dec 2026", "title": "New preprint on self-supervised DAS denoising with MTIDR", "title_zh": "预印本发布｜用平均教师模型改进 DAS 数据自监督去噪", "text": "Can a network learn to remove noise without gradually erasing weak arrivals from its own training targets? We introduce MTIDR and test it on synthetic DAS data, a vertical seismic profile and records from Utah FORGE.", "text_zh": "没有干净的训练标签时，怎样避免网络把微弱的地震信号也当作噪声逐轮去掉？我们提出 MTIDR，并在合成数据、井中垂直地震剖面和 Utah FORGE 的分布式光纤声波传感（DAS）记录上进行了验证。", "page": "news/2026-mtidr-das.html"},
  { date: "Dec 2026",
    title: "Geophysics accepts our paper on physics-informed diffusion for elastic wave-mode separation",
    title_zh: "基于物理约束扩散模型的弹性波场分离论文被 Geophysics 接收",
    text: "Our paper <em>Physics-informed conditional diffusion model for generalizable elastic wave-mode separation</em>, with Xinru Mu and Tariq Alkhalifah, has been accepted for publication in Geophysics.",
    text_zh: "我们与 Xinru Mu、Tariq Alkhalifah 合作的论文 <em>Physics-informed conditional diffusion model for generalizable elastic wave-mode separation</em> 已被 Geophysics 接收。",
    page: "news/2026-picdm-geophysics.html" },
  { date: "Dec 2026",
    title: "Self-supervised multiple suppression paper accepted in Geophysics",
    title_zh: "自监督表面相关多次波压制论文被 Geophysics 接收",
    text: "Our paper <em>Self-supervised seismic surface-related multiple suppression with multidimensional convolution</em>, with Ning Wang and Tariq Alkhalifah, has been accepted for publication in Geophysics.",
    text_zh: "我们与 Ning Wang、Tariq Alkhalifah 合作的论文 <em>Self-supervised seismic surface-related multiple suppression with multidimensional convolution</em> 已被 Geophysics 接收。",
    page: "news/2026-ssl-mdc-geophysics.html" },
  { date: "Dec 2026",
    title: "Best Oral Award for Integrated Geosciences at IMAGE 2026",
    title_zh: "荣获 IMAGE 2026 综合地球科学最佳口头报告奖",
    text: "Our oral presentation <em>Learning to propagate: Seismic wavefield modeling with diffusion models</em> received the Best Oral Award for Integrated Geosciences at IMAGE 2026, hosted by SEG and AAPG.",
    text_zh: "我们的口头报告 <em>Learning to propagate: Seismic wavefield modeling with diffusion models</em> 在 SEG 与 AAPG 联合主办的 IMAGE 2026 大会上荣获综合地球科学最佳口头报告奖。",
    page: "news/2026-image-best-oral-award.html" },
  { date: "Nov 2026",
    text: "My personal website is now live. News and updates will be posted here, so stay tuned.",
    text_zh: "我的个人网站正式上线，今后的动态将在这里发布，欢迎关注。" },
];
