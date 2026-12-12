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
