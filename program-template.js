/* Renders program cards + detail sections from window.PROGRAMS (see programs.js).
   You normally never edit this file — only programs.js. */
(function () {
  var S = window.SITE, P = (window.PROGRAMS || []).filter(function (p) { return !p.hidden; });
  var esc = function (s) { return String(s).replace(/[&<>"']/g, function (c) { return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  var formUrl = function (p) { return S.formBase + (S.programEntry ? "&entry." + S.programEntry + "=" + encodeURIComponent(p.formValue || p.title) : ""); };
  var pill = function (t) { return '<span class="pill">' + esc(t) + '</span>'; };
  var stat = function (label, value) { return '<div class="fact"><p class="fact-l">' + esc(label) + '</p><p class="fact-v">' + esc(value) + '</p></div>'; };
  var box = function (html) { return '<div class="tbox">' + html + '</div>'; };
  var buttons = function (p) {
    return '<a href="' + formUrl(p) + '" target="_blank" rel="noopener" class="cta-button btn-sm">Apply Now</a>' +
           '<a href="' + formUrl(p) + '" target="_blank" rel="noopener" class="cta-button btn-sm">Refer a Friend</a>';
  };

  function card(p) {
    return '<div class="card">' +
      '<img src="' + esc(p.image) + '" alt="' + esc(p.title) + '" loading="lazy">' +
      '<h3 style="margin:12px 0 6px">' + esc(p.title) + '</h3>' +
      '<div class="pills">' + pill("Duration: " + p.duration) + pill("Level: " + p.level) + pill(p.mode) + '</div>' +
      (p.stack ? '<p class="stack">' + esc(p.stack) + '</p>' : '') +
      '<div class="btn-row" style="margin-top:16px">' + buttons(p) +
      '<a href="#learn-' + esc(p.id) + '" class="btn-ghost">Learn More</a></div></div>';
  }

  function roadmap(p) {
    return '<div class="stack-block"><h3>Curriculum</h3>' + p.roadmap.map(function (m) {
      return '<div class="month"><h4><span class="mtag">' + esc(m.month) + '</span> ' + esc(m.title) + '</h4>' +
        '<p class="msub">' + esc(m.subtitle) + '</p>' +
        '<div class="weeks">' + m.weeks.map(function (w) {
          return '<div class="week"><strong>Week ' + w.n + '</strong><p>' + esc(w.text) + '</p>' +
            (w.extra || []).map(function (e) { return '<p class="x"><b class="lbl lbl-' + esc(e[0].toLowerCase()) + '">' + esc(e[0]) + '</b> ' + esc(e[1]) + '</p>'; }).join('') + '</div>';
        }).join('') + '</div></div>';
    }).join('') + '</div>';
  }

  function projects(p) {
    return '<div class="stack-block"><h3>Choose your three projects</h3><p class="msub">' + esc(p.projectsIntro || "") + '</p>' +
      '<div class="projgrid">' + p.projects.map(function (j, i) {
        return '<div class="proj"><span class="ind">' + esc(j.industry) + '</span><h5>' + (i + 1) + '. ' + esc(j.name) + '</h5><p>' + esc(j.desc) + '</p>' +
          '<p class="x"><b class="lbl">Month 3</b> ' + esc(j.m3) + '</p><p class="x"><b class="lbl">Month 4</b> ' + esc(j.m4) + '</p></div>';
      }).join('') + '</div>' +
      (p.aiFeatures ? '<h4 style="margin:18px 0 6px">Give your capstone one AI feature, such as:</h4><ul class="list">' +
        p.aiFeatures.map(function (a) { return '<li><strong>' + esc(a[0]) + ':</strong> ' + esc(a[1]) + '</li>'; }).join('') + '</ul>' : '') +
      (p.note ? '<p class="msub" style="margin-top:12px">' + esc(p.note) + '</p>' : '') + '</div>';
  }

  function detail(p) {
    var id = p.id;
    var tabs = [];
    if (p.roadmap || p.curriculum) tabs.push(["curriculum", "Curriculum"]);
    if (p.projects) tabs.push(["projects", "Projects"]);
    tabs.push(["eligibility", "Eligibility"], ["fees", "Fees"], ["dates", "Important Dates"]);
    return '<section id="learn-' + esc(id) + '" class="detail-wrap"><div class="detail">' +
      '<div class="d-top"><div style="max-width:680px">' +
        '<p class="eyebrow">' + esc(p.title) + '</p><h2>' + esc(p.headline) + '</h2>' +
        (p.stack ? '<p class="stack">' + esc(p.stack) + '</p>' : '') +
        '<p class="intro">' + esc(p.intro) + '</p></div>' +
        '<div class="facts">' + stat("Duration", p.duration) + stat("Mode", p.mode) + stat("Level", p.level) + '</div></div>' +
      (p.stats ? '<div class="statrow">' + p.stats.map(function (s) { return '<div><b>' + esc(s[0]) + '</b><span>' + esc(s[1]) + '</span></div>'; }).join('') + '</div>' : '') +
      '<div class="two">' +
        box('<h3>Why this program</h3><ul class="list">' + p.why.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>') +
        box('<h3>What you will learn</h3><ul class="list">' + p.learn.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>') +
      '</div>' +
      '<nav class="subnav">' + tabs.map(function (t) { return '<a href="#' + esc(id) + '-' + t[0] + '">' + t[1] + '</a>'; }).join('') + '</nav>' +
      '<div id="' + esc(id) + '-curriculum">' +
        (p.roadmap ? roadmap(p) : '') +
        (p.curriculum ? '<h3>Curriculum</h3><div class="two">' + p.curriculum.map(function (c) { return '<div class="cbox"><strong>' + esc(c[0]) + ':</strong> ' + esc(c[1]) + '</div>'; }).join('') + '</div>' : '') +
      '</div>' +
      (p.projects ? '<div id="' + esc(id) + '-projects">' + projects(p) + '</div>' : '') +
      '<div id="' + esc(id) + '-eligibility"><h3>Eligibility</h3><p class="para">' + esc(p.eligibility) + '</p></div>' +
      '<div id="' + esc(id) + '-fees"><h3>Fees</h3><p class="para">' + esc(p.fees || S.defaultFees) + '</p></div>' +
      '<div id="' + esc(id) + '-dates" style="margin-bottom:24px"><h3>Important Dates</h3><p class="para">' + esc(p.dates || S.defaultDates) + '</p></div>' +
      '<div class="btn-row">' + buttons(p) + '</div>' +
    '</div></section>';
  }

  document.getElementById("program-cards").innerHTML = P.map(card).join("");
  document.getElementById("program-details").innerHTML = P.map(detail).join("");
  // Honour a #learn-… link that was opened directly (content is injected after load).
  if (location.hash && document.querySelector(location.hash.replace(/[^#\w-]/g, ""))) {
    document.querySelector(location.hash.replace(/[^#\w-]/g, "")).scrollIntoView();
  }
})();
