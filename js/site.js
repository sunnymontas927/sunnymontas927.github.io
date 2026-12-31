// Small scripts for the site: the language switch, the news list on the
// homepage and the publication lists on publications.html.
// Content lives in data/*.js.

(function () {
  "use strict";

  var ME = "Shijun Cheng";
  var root = document.documentElement;

  function el(tag, cls, html) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (html != null) node.innerHTML = html;
    return node;
  }

  function esc(text) {
    return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  // Same text in both languages: <span class="en">...</span><span class="zh">...</span>
  function both(en, zh) {
    return '<span class="en">' + en + '</span><span class="zh">' + (zh == null ? en : zh) + "</span>";
  }

  // ---- Language switch (English / Chinese) ----
  var titles = { en: document.title, zh: null };
  var titleEl = document.querySelector("title");
  if (titleEl) titles.zh = titleEl.getAttribute("data-zh");

  function setLang(lang) {
    root.setAttribute("data-lang", lang);
    root.lang = lang === "zh" ? "zh-CN" : "en";
    document.title = (lang === "zh" && titles.zh) ? titles.zh : titles.en;
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }

  setLang(root.getAttribute("data-lang") === "zh" ? "zh" : "en");

  var langBtn = document.getElementById("lang-btn");
  if (langBtn) {
    langBtn.addEventListener("click", function () {
      setLang(root.getAttribute("data-lang") === "zh" ? "en" : "zh");
    });
  }

  // ---- Homepage: news ----
  var MONTHS = { Jan: 1, Feb: 2, Mar: 3, Apr: 4, May: 5, Jun: 6, Jul: 7, Aug: 8, Sep: 9, Oct: 10, Nov: 11, Dec: 12 };

  // "Dec 2026" -> "2026.12" for the Chinese view; anything else is shown as written.
  function zhDate(date) {
    var m = /^([A-Za-z]{3})[a-z]*\.?\s+(\d{4})$/.exec(String(date).trim());
    if (!m || !MONTHS[m[1]]) return esc(date);
    var month = MONTHS[m[1]];
    return m[2] + "." + (month < 10 ? "0" : "") + month;
  }

  var newsBox = document.getElementById("news-list");
  if (newsBox && window.NEWS) {
    newsBox.innerHTML = "";
    var limit = parseInt(newsBox.getAttribute("data-limit"), 10) || window.NEWS.length;
    window.NEWS.slice(0, limit).forEach(function (item) {
      var row = el("div", "news-item");
      row.appendChild(el("div", "date", both(esc(item.date), item.date_zh ? esc(item.date_zh) : zhDate(item.date))));
      var body = el("div", "body");
      if (item.title) {
        var title = both(item.title, item.title_zh || item.title);
        if (item.page) title = '<a href="' + esc(item.page) + '">' + title + "</a>";
        body.appendChild(el("div", "title", title));
      }
      // text may contain simple links; text_zh is optional and falls back to the English text
      body.appendChild(el("div", "text", both(item.text, item.text_zh || item.text)));
      if (item.page) {
        body.appendChild(el("a", "more", both("Read more →", "阅读全文 →"))).href = item.page;
      }
      row.appendChild(body);
      newsBox.appendChild(row);
    });
  }

  // ---- Publications page ----
  // Chinese wording for the status badge, e.g. "Under review in Geophysics" -> "Geophysics 审稿中"
  function zhStatus(s) {
    var m = /^Under review in (.+)$/i.exec(s);
    if (m) return esc(m[1]) + " 审稿中";
    var map = { "preprint": "预印本", "accepted": "已接收", "under review": "审稿中", "in press": "印刷中", "published": "已发表", "submitted": "已投稿" };
    return map[s.toLowerCase()] || esc(s);
  }

  function renderList(targetId, items) {
    var box = document.getElementById(targetId);
    if (!box || !items) return;
    box.innerHTML = "";
    var years = [];
    items.forEach(function (p) { if (years.indexOf(p.y) < 0) years.push(p.y); });
    years.sort(function (a, b) { return b - a; });

    years.forEach(function (year) {
      var group = el("div", "year-group");
      group.appendChild(el("h3", null, String(year)));
      var list = el("ol");
      items.filter(function (p) { return p.y === year; }).forEach(function (p) {
        var li = el("li", "pub");
        li.appendChild(el("div", "title", esc(p.t)));

        var authors = p.a.map(function (name) {
          var safe = esc(name);
          return name.indexOf(ME) === 0 ? "<b>" + safe + "</b>" : safe;
        }).join(", ");
        li.appendChild(el("div", "authors", authors));

        var venue = "<em>" + esc(p.v) + "</em>" + (p.d ? ", " + esc(p.d) : "");
        if (p.s) venue += '<span class="status">' + both(esc(p.s), zhStatus(p.s)) + "</span>";
        li.appendChild(el("div", "venue", venue));

        if (p.link || p.code || p.pdf || p.news) {
          var links = el("div", "pub-links");
          // A bare file name such as "gno.pdf" points into assets/papers/
          if (p.pdf) links.appendChild(extLink(/[\/:]/.test(p.pdf) ? p.pdf : "assets/papers/" + p.pdf, "PDF"));
          if (p.link) links.appendChild(extLink(p.link, both("Paper", "论文")));
          if (p.code) links.appendChild(extLink(p.code, both("Code", "代码")));
          if (p.news) {
            var story = el("a", null, both("Research summary", "研究解读"));
            story.href = p.news;
            links.appendChild(story);
          }
          li.appendChild(links);
        }
        list.appendChild(li);
      });
      group.appendChild(list);
      box.appendChild(group);
    });
  }

  function extLink(href, label) {
    var a = el("a", null, label);
    a.href = href;
    a.target = "_blank";
    a.rel = "noopener";
    return a;
  }

  renderList("journal-list", window.JOURNALS);
  renderList("conference-list", window.CONFERENCES);

  function setCount(cls, items) {
    if (!items) return;
    Array.prototype.forEach.call(document.querySelectorAll("." + cls), function (n) {
      n.textContent = items.length;
    });
  }
  setCount("journal-count", window.JOURNALS);
  setCount("conference-count", window.CONFERENCES);

  // Tabs: All / Journal / Conference
  var tabs = document.querySelectorAll(".tabs button");
  Array.prototype.forEach.call(tabs, function (btn) {
    btn.addEventListener("click", function () {
      var show = btn.getAttribute("data-show");
      Array.prototype.forEach.call(tabs, function (b) {
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      var j = document.getElementById("journals");
      var c = document.getElementById("conferences");
      if (j) j.hidden = show === "conferences";
      if (c) c.hidden = show === "journals";
    });
  });
})();
