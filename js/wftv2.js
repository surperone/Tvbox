// 网飞TV（www.wangfei.tv）drpy2 规则 —— 2026-12-28 重写
// 适用：TVBox / FongMi 影视 / 影视仓 等支持 drpy2 的壳（api 填 drpy2 地址，ext 填本文件地址）
//
// ===== 原规则抓不到的原因（本次修复的点）=====
// 1. 站点改版成新版苹果CMS(mxtheme)主题：分类由拼音(dy/juji/...) 改为数字ID（1电影 2剧集 3综艺 4动漫 5纪录 47短剧），
//    列表地址 /vodshow/id/dy/page/1.html 以及原 mxpro 模板、筛选、搜索地址全部失效。
// 2. 站点的 /vodshow（筛选列表页）和 /vodsearch（搜索页）加了图形验证码（“系统安全验证”），程序抓不了。
//    所以分类列表改走站内 JSON 接口 /index.php/ajax/data（可翻页），搜索走 /index.php/ajax/suggest，
//    详情、播放仍走网页（/voddetail/{id}.html、/vodplay/...）。
// 3. 全站套了 Cloudflare 人机验证：TVBox 直接请求一律 403（Just a moment... / 请稍候…）。
//    必须带浏览器过验证后拿到的 cf_clearance Cookie，且 User-Agent 要和拿 Cookie 的浏览器完全一致；
//    另外 CF 对非浏览器客户端会间歇性 403，所以下面所有请求都内置了自动重试。
//
// ⚠️ cf_clearance 有有效期（当前这枚到 2027-12-28），并且绑定宽带出口 IP：
//    以后若 TVBox 突然整源加载失败，按文件末尾步骤重新抓一次 Cookie，替换下面 WF_CLEARANCE 的值即可。

var rule = {
	title: '网飞TV',
	host: 'https://www.wangfei.tv',
	url: '/vodtype/fyclass.html',
	searchUrl: '/vodsearch/wd/**.html',
	detailUrl: 'fyid',
	class_name: '电影&剧集&综艺&动漫&纪录&短剧',
	class_url: '1&2&3&4&5&47',
	play_parse: true,

	预处理: String.raw`js:
globalThis.__wf = (function () {
  var HOST = 'https://www.wangfei.tv';
  // ↓↓↓ Cloudflare 放行凭据：UA 必须与抓 cf_clearance 的浏览器一致 ↓↓↓
  var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/158.0.0.0 Safari/537.36';
  var WF_CLEARANCE = 'CuDm2jIylGfQDA0d30KC5jGcJbMrLpwxP_c9-vrl-3E0Chu7uyNUhfs9XMatdJY8oh6zB8llwmdeIEAoZgfGSEzDYYYGOLseeopNZjcsbgbZodT3tuJHziLKaFsB73Ru-krPSWOHH-d5G6VFVPQCSaJrAXUoNmpyHIu3f_KoSpJO-JFiy6JxMcsnSVmO0FV79s6a-e7M3BqQZbTPkt_jgtOVJcc30ToIGjJ3V3gCHDQuDyDKFrG8r0GE__0jm9g4kR35XOefyWBUAmk92c8EUifrqhKrJW_NIEjPePVBr3By_s0KZOKh2OMw0BHQLBy1nT3lihDrfeQMOeU7_SfyitFLpC9m2xJ8iEhaqTnjH1S0WrASl9WEwiDNnI2xSguH0blHA2Sxu3N4SNoD-oNf98fNFpBzdeLB3Xd2B36pdwmeguCmSdFZn_01ple2T5W8OC67mh3nujCMOwWQNPCgCGmI8Lxj_LS5G72FqC22_S_JGP9H59-JCAbNml_EcO4_MUn4P8CPtDPO1tGU9hQ3DLl9t2JDuBQ13PWTKWdFfV1avsoGRfNbaT7zbNlVB-o6CtsSwfDrgPJ2JKc5dQq2yAY5zwzoktoR22mwnMICx0Rxm7SX0Yjf3ybY-WREAJZKEkP_mIvbtqqbPgtMbXvR2LmhJJl0RoITNLf4T47Hbaj33vlsujQqvQGfcbkfe6kV8E7qrTTAGF78045WAekS0o8pOr6N_Bks2QPrtK2v-uPNFsm6QMOXnthF5ozZkuXIpFqupESuiDirgDe2FpS9plLlfmXzKeJVWKP0gt8uHWdb-P9I38xKRtD0gmVS_ium5vmWu2pIGYUVyRnCEnENWcr1Z_ENoNizYpF6gpPNPqn8UNHnNwMwYcLwyiBs7lLd0g3h5gh8icEiy4faVh0KtznhCayEpi7QSmI-Elkaw74uIqE8_75zv58nAEgxCePxfA1jOCgyBhO-JPk';
  var HTML_HEADERS = {
    'User-Agent': UA,
    'Cookie': 'cf_clearance=' + WF_CLEARANCE,
    'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
    'Sec-Fetch-Dest': 'document',
    'Sec-Fetch-Mode': 'navigate',
    'Sec-Fetch-Site': 'none',
    'Sec-Fetch-User': '?1',
    'Upgrade-Insecure-Requests': '1'
  };
  var JSON_HEADERS = {
    'User-Agent': UA,
    'Cookie': 'cf_clearance=' + WF_CLEARANCE,
    'Accept': 'application/json, text/plain, */*',
    'Accept-Language': 'zh-CN,zh;q=0.9,en;q=0.8',
    'Sec-Fetch-Dest': 'empty',
    'Sec-Fetch-Mode': 'cors',
    'Sec-Fetch-Site': 'same-origin',
    'Referer': HOST + '/'
  };

  function pause(ms) {
    if (typeof sleep === 'function') { try { sleep(ms); return; } catch (e) {} }
    var t = Date.now();
    while (Date.now() - t < ms) {}
  }

  // 判断是否被 Cloudflare 拦截 / 落入站内验证码页
  function isBlocked(t) {
    if (!t) return true;
    if (t.length < 8000 && /<title>(Just a moment|请稍候|系统安全验证)/.test(t)) return true;
    if (t.indexOf('cf_chl_opt') >= 0) return true;
    if (t.indexOf('challenge-error-text') >= 0) return true;
    if (t.indexOf('访问此数据需要输入验证码') >= 0) return true;
    return false;
  }

  // 带重试的请求：CF 对非浏览器客户端会成批返回 403，被拦就重试（连续被拦时逐步拉长间隔）
  function fetchText(url, headers, tries) {
    tries = tries || 10;
    for (var i = 0; i < tries; i++) {
      var txt = '';
      try { txt = request(url, { headers: headers }); } catch (e) { txt = ''; }
      if (txt && typeof txt !== 'string') { try { txt = String(txt); } catch (e2) { txt = ''; } }
      if (txt && !isBlocked(txt)) return txt;
      if (i < tries - 1) pause(i < 4 ? 120 : (i < 7 ? 400 : 800));
    }
    return '';
  }
  function getHtml(url, tries) { return fetchText(url, HTML_HEADERS, tries); }
  function getJson(url, tries) {
    var t = fetchText(url, JSON_HEADERS, tries);
    if (!t) return null;
    try { return JSON.parse(t); } catch (e) { return null; }
  }

  function dec(s) {
    return String(s == null ? '' : s)
      .replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#0?39;/g, "'")
      .replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
      .replace(/\u00a0/g, ' ').trim();
  }
  function text(s) { return dec(String(s || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ')); }
  function abs(u) {
    u = String(u || '').trim();
    if (!u) return '';
    if (/^https?:/i.test(u)) return u;
    if (u.indexOf('//') === 0) return 'https:' + u;
    return HOST + (u.charAt(0) === '/' ? '' : '/') + u;
  }
  function attr(tag, name) {
    var m = tag.match(new RegExp('(?:^|\\s)' + name + '\\s*=\\s*"([^"]*)"', 'i'));
    if (m) return m[1];
    m = tag.match(new RegExp('(?:^|\\s)' + name + "\\s*=\\s*'([^']*)'", 'i'));
    return m ? m[1] : '';
  }
  // 图片字段清洗：空值或 "/" 视为无图
  function pic(u) {
    u = String(u || '').trim();
    if (!u || u === '/' || u === '#') return '';
    return abs(u);
  }

  // 列表 HTML（首页/频道页）-> 影片数组
  function parseCards(html) {
    var out = [];
    if (!html) return out;
    var re = /<a\b([^>]*class="[^"]*module-poster-item[^"]*"[^>]*)>([\s\S]*?)<\/a>/g;
    var m;
    while ((m = re.exec(html)) !== null) {
      var tag = m[1], body = m[2];
      var href = attr(tag, 'href');
      var idm = href.match(/voddetail\/(\d+)\.html/);
      if (!idm) continue;
      var name = dec(attr(tag, 'title'));
      if (!name) {
        var tm = body.match(/class="module-poster-item-title"[^>]*>([\s\S]*?)<\/div>/);
        name = tm ? text(tm[1]) : '';
      }
      var pm = body.match(/<img\b[^>]*>/);
      var img = '';
      if (pm) img = pic(attr(pm[0], 'data-original') || attr(pm[0], 'data-src') || attr(pm[0], 'src'));
      var nm = body.match(/class="module-item-note"[^>]*>([\s\S]*?)<\/div>/);
      out.push({ vod_id: idm[1], vod_name: name, vod_pic: img, vod_remarks: nm ? text(nm[1]) : '' });
    }
    return out;
  }

  // 站内 JSON（ajax/data、ajax/suggest）-> 影片数组
  function fromApi(j) {
    var arr = (j && j.list) || [];
    var out = [];
    for (var i = 0; i < arr.length; i++) {
      var v = arr[i] || {};
      var id = v.vod_id || v.id || '';
      if (!id) continue;
      out.push({
        vod_id: String(id),
        vod_name: dec(v.vod_name || v.name || ''),
        vod_pic: pic(v.vod_pic || v.pic || ''),
        vod_remarks: dec(v.vod_remarks || '')
      });
    }
    return out;
  }

  // 分类列表：/index.php/ajax/data?mid=1&tid=分类ID&page=页码&limit=30
  // 注意：limit 只认 10/20/30（>30 会退回 10）；页码超出范围时接口会回退返回第 1 页，这里判空防止死循环
  function apiList(tid, pg) {
    tid = String(tid == null ? '' : tid).replace(/[^0-9]/g, '') || '1';
    pg = parseInt(pg, 10) || 1;
    var j = getJson(HOST + '/index.php/ajax/data?mid=1&tid=' + tid + '&page=' + pg + '&limit=30');
    if (!j || !j.list) return [];
    var realPage = parseInt(j.page, 10) || 0;
    if (realPage && realPage !== pg) return [];
    return fromApi(j);
  }

  // 搜索：/index.php/ajax/suggest?mid=1&limit=30&wd=关键词（只能取第 1 页，最多 30 条）
  function search(kw, pg) {
    pg = parseInt(pg, 10) || 1;
    if (pg > 1) return [];
    kw = String(kw == null ? '' : kw).trim();
    if (!kw) return [];
    var j = getJson(HOST + '/index.php/ajax/suggest?mid=1&limit=30&wd=' + encodeURIComponent(kw));
    return fromApi(j);
  }

  function vid(input) {
    var s = String(input == null ? '' : input);
    var m = s.match(/voddetail\/(\d+)/) || s.match(/(\d+)/);
    return m ? m[1] : s.replace(/[^0-9]/g, '');
  }

  function cleanEpName(s) {
    return String(s || '').replace(/[$#]/g, ' ').replace(/\s+/g, ' ').trim();
  }
  function cleanPeople(s) {
    return String(s || '').split('/').map(function (x) { return String(x).trim(); }).filter(function (x) { return !!x; }).join(' / ');
  }

  // 详情页解析
  function detail(html, id) {
    var vod = {
      vod_id: String(id), vod_name: '', vod_pic: '', type_name: '', vod_year: '', vod_area: '', vod_lang: '',
      vod_actor: '', vod_director: '', vod_remarks: '', vod_content: '', vod_play_from: '', vod_play_url: ''
    };
    if (!html) return vod;
    var m;

    // 标题：<h1 class="vod-title"><span class="vod-title-meta">2026年·爱情片·</span><span class="vod-title-main">活久久</span></h1>
    m = html.match(/<h1[^>]*class="vod-title"[^>]*>([\s\S]*?)<\/h1>/);
    if (m) {
      var h1 = m[1];
      var mn = h1.match(/class="vod-title-main"[^>]*>([\s\S]*?)<\/span>/);
      vod.vod_name = mn ? text(mn[1]) : text(h1);
      var metaM = h1.match(/class="vod-title-meta"[^>]*>([\s\S]*?)<span class="vod-title-dot"/);
      var metaTxt = metaM ? text(metaM[1]) : '';
      var ym = metaTxt.match(/(\d{4})年?/);
      if (ym) vod.vod_year = ym[1];
      var tm = metaTxt.match(/[·•]\s*([^·•]+)$/);
      if (tm) vod.type_name = tm[1].trim();
    }
    if (!vod.vod_name) {
      var tt = html.match(/<title>([\s\S]*?)<\/title>/);
      if (tt) {
        var t2 = text(tt[1]);
        var bm = t2.match(/《([^》]+)》/);
        vod.vod_name = bm ? bm[1] : t2.split(' - ')[0].split('在线观看')[0].trim();
      }
    }

    // 封面
    m = html.match(/<meta[^>]*property="og:image"[^>]*content="([^"]*)"/) || html.match(/<meta[^>]*content="([^"]*)"[^>]*property="og:image"/);
    if (m) vod.vod_pic = pic(dec(m[1]));
    if (!vod.vod_pic) {
      m = html.match(/class="module-info-poster"[^>]*>[\s\S]*?<img\b[^>]*>/);
      if (m) vod.vod_pic = pic(attr(m[0].slice(m[0].lastIndexOf('<img')), 'src'));
    }

    // 简介
    m = html.match(/class="module-info-introduction-content[^"]*"[^>]*>([\s\S]*?)<\/div>/);
    if (m) vod.vod_content = text(m[1]);

    // 信息项：别名/导演/编剧/主演/首播/上映/进度...
    var info = {};
    var ire = /<span class="module-info-item-title"[^>]*>([\s\S]*?)<\/span>\s*<div class="module-info-item-content"[^>]*>([\s\S]*?)<\/div>/g;
    while ((m = ire.exec(html)) !== null) {
      var k = text(m[1]).replace(/[：:\s]+$/g, '');
      info[k] = text(m[2]);
    }
    vod.vod_director = cleanPeople(info['导演'] || '');
    vod.vod_actor = cleanPeople(info['主演'] || '');
    vod.vod_remarks = info['进度'] || info['更新'] || info['状态'] || '';

    // 标签：年份/地区/语言/类型（按标签 href 区分）
    var classes = [];
    var tre = /<div class="module-info-tag-link[^"]*"[^>]*>\s*<a[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g;
    while ((m = tre.exec(html)) !== null) {
      var href = m[1], val = text(m[2]);
      if (!val) continue;
      if (/\/year\//.test(href)) { if (!vod.vod_year) vod.vod_year = val.replace(/年$/, ''); }
      else if (/\/area\//.test(href)) { if (!vod.vod_area) vod.vod_area = val; }
      else if (/\/lang\//.test(href)) { if (!vod.vod_lang) vod.vod_lang = val; }
      else if (/\/class\//.test(href)) { if (classes.indexOf(val) < 0) classes.push(val); }
    }
    if (!vod.type_name && classes.length) vod.type_name = classes.join(' / ');
    else if (vod.type_name && classes.length && vod.type_name.indexOf(classes[0]) < 0) vod.type_name = vod.type_name + ' / ' + classes.join(' / ');

    // 播放源名称：#play-src-list 里的 .tab-item
    var tabs = [];
    var si = html.indexOf('id="play-src-list"');
    if (si >= 0) {
      var seg = html.slice(si);
      var cut = seg.indexOf('module-list');
      if (cut > 0) seg = seg.slice(0, cut);
      var tre2 = /<div class="module-tab-item[^"]*"[^>]*>([\s\S]*?)<\/div>/g;
      while ((m = tre2.exec(seg)) !== null) {
        var sn = m[1].match(/<span[^>]*>([\s\S]*?)<\/span>/);
        var tabName = sn ? text(sn[1]) : text(m[1]);
        if (tabName) tabs.push(tabName);
      }
    }

    // 各线路选集：#panel-play-N 区块内 a.module-play-list-link
    var panels = [];
    var pp = html.split('id="panel-play-');
    for (var pi = 1; pi < pp.length; pi++) {
      var part = pp[pi];
      var pnum = parseInt(part, 10) || pi;
      var wm = part.indexOf('ui-watch-mod');
      if (wm > 0) part = part.slice(0, wm);
      var eps = [];
      var are = /<a\b([^>]*class="[^"]*module-play-list-link[^"]*"[^>]*)>([\s\S]*?)<\/a>/g;
      while ((m = are.exec(part)) !== null) {
        var atag = m[1];
        var ahref = attr(atag, 'href');
        if (!ahref) continue;
        var sn2 = m[2].match(/<span[^>]*>([\s\S]*?)<\/span>/);
        var epName = sn2 ? text(sn2[1]) : dec(attr(atag, 'title')).replace(/^立即播放\s*/, '');
        epName = cleanEpName(epName) || ('第' + (eps.length + 1) + '集');
        eps.push(epName + '$' + abs(ahref));
      }
      if (eps.length) panels.push({ num: pnum, eps: eps });
    }
    panels.sort(function (a, b) { return a.num - b.num; });

    var froms = [], urls = [];
    for (var k = 0; k < panels.length; k++) {
      froms.push(cleanEpName(tabs[k] || ('线路' + (k + 1))) || ('线路' + (k + 1)));
      urls.push(panels[k].eps.join('#'));
    }
    vod.vod_play_from = froms.join('$$$');
    vod.vod_play_url = urls.join('$$$');
    return vod;
  }

  // 播放页解析：<script>var player_aaaa={...}</script>
  function resolvePlay(html) {
    if (!html) return null;
    var pos = html.indexOf('player_aaaa');
    if (pos < 0) return null;
    var start = html.indexOf('{', pos);
    var end = html.indexOf('</script>', start);
    if (start < 0 || end < 0) return null;
    var raw = html.substring(start, end).trim().replace(/;+$/, '');
    var data = null;
    try { data = JSON.parse(raw); } catch (e) { return null; }
    var url = String(data.url || '');
    if (data.encrypt == 1) { try { url = unescape(url); } catch (e) {} }
    else if (data.encrypt == 2) { try { url = unescape(base64Decode(url)); } catch (e) {} }
    if (!url) return null;
    var header = { 'User-Agent': UA, 'Referer': HOST + '/' };
    if (/m3u8|mp4/i.test(url)) return { parse: 0, url: url, header: header };
    return { parse: 1, url: url, header: header };
  }

  return {
    HOST: HOST, UA: UA,
    getHtml: getHtml, getJson: getJson,
    parseCards: parseCards, fromApi: fromApi, apiList: apiList, search: search,
    vid: vid, detail: detail, resolvePlay: resolvePlay
  };
})();
`,

	推荐: String.raw`js:
var wfHomeList = __wf.parseCards(__wf.getHtml(__wf.HOST + '/'));
if (!wfHomeList.length) wfHomeList = __wf.apiList('1', 1);
VODS = wfHomeList;
`,

	一级: String.raw`js:
VODS = __wf.apiList(MY_CATE, MY_PAGE);
`,

	搜索: String.raw`js:
VODS = __wf.search(KEY, MY_PAGE);
`,

	二级: String.raw`js:
var wfId = __wf.vid(input);
VOD = __wf.detail(__wf.getHtml(__wf.HOST + '/voddetail/' + wfId + '.html'), wfId);
`,

	lazy: String.raw`js:
var wfPlay = __wf.resolvePlay(__wf.getHtml(String(input || '').trim()));
if (wfPlay) { input = wfPlay; }
`,
}

// ===== 以后 cf_clearance 失效时怎么重新抓 =====
// 1) 用电脑 Chrome/Edge 打开 https://www.wangfei.tv/ ，等页面正常显示（自动过 CF 验证）。
// 2) 按 F12 → Application（应用）→ Storage → Cookies → https://www.wangfei.tv ，复制 cf_clearance 的值。
// 3) 把它填到上面 WF_CLEARANCE = '...' 里；UA 保持与这个浏览器一致（或把 UA 改成该浏览器 User-Agent）。
// 4) TVBox 最好直连（不要走代理），出口 IP 要和电脑一致，否则新 Cookie 也过不了。
