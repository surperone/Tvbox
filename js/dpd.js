// 懂片帝 drpy2 规则（TVBox / FongMi 影视 / 影视仓 等支持 drpy2 的壳可用）
// 原 Python 蜘蛛：dongpian9.com 的 JSON 接口，请求头带 HMAC-SHA256 签名，本规则用 CryptoJS 在 JS 里实现同样签名
var rule = {
	title: '懂片帝',
	host: 'https://dongpian9.com',
	headers: {
		'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
		'Referer': 'https://dongpian9.com/'
	},
	class_name: '电影&电视剧&动漫&综艺&短剧',
	class_url: 'movie&series&anime&variety&short_drama',
	homeUrl: '/v1/browse/catalog?kind=movie&page=1&limit=24',
	url: '/v1/browse/catalog?kind=fyclass&page=fypage&limit=24',
	searchUrl: '/v1/browse/catalog?q=**&page=fypage&limit=24',
	detailUrl: 'fyid',
	pagecount: { movie: 42, series: 42, anime: 42, variety: 42, short_drama: 42 },

	预处理: String.raw`js:
globalThis.__dpd = (function () {
  var HOST = String(rule.host || '').replace(/\/+$/, '');
  var KEY = '8b9a908a05eac640e1ee06f52acaa741bfe4ba9e004eeffdbeb635e532e06666';
  var UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';
  var KN = { movie: '电影', series: '电视剧', anime: '动漫', variety: '综艺', short_drama: '短剧' };
  function pe(v) {
    return encodeURIComponent(String(v)).replace(/[!'()*]/g, function (c) { return '%' + c.charCodeAt(0).toString(16).toUpperCase(); }).replace(/%20/g, '+');
  }
  function qs(params) {
    var out = [], keys = Object.keys(params);
    for (var i = 0; i < keys.length; i++) {
      var k = keys[i];
      var v = params[k];
      if (v === null || v === undefined || String(v) === '') continue;
      out.push(pe(k) + '=' + pe(v));
    }
    return out.join('&');
  }
  function nonce() {
    var s = '', h = '0123456789abcdef';
    for (var i = 0; i < 32; i++) s += h.charAt(Math.floor(Math.random() * 16));
    return s;
  }
  function sign(method, fullPath) {
    var ts = String(Date.now());
    var nc = nonce();
    var msg = [method, fullPath, ts, nc].join(String.fromCharCode(10));
    var sig = CryptoJS.HmacSHA256(msg, KEY).toString(CryptoJS.enc.Hex);
    return {
      'X-AI-Movie-Site-Host': HOST.replace(/^https?:\/\//, '').split('/')[0],
      'x-ai-movie-timestamp': ts,
      'x-ai-movie-nonce': nc,
      'x-ai-movie-signature': sig
    };
  }
  function baseHeaders() {
    return { 'User-Agent': UA, 'Accept': 'application/json', 'Accept-Language': 'zh-CN,zh;q=0.9', 'Origin': HOST, 'Referer': HOST + '/' };
  }
  function ok(data) {
    return !!data && typeof data === 'object' && !Array.isArray(data) && !data.error && !data.statusCode;
  }
  function pause() {
    if (typeof sleep === 'function') { try { sleep(400); return; } catch (e) {} }
    var t = Date.now();
    while (Date.now() - t < 300) {}
  }
  function get(path, params) {
    var full = params ? path + '?' + qs(params) : path;
    for (var i = 0; i < 3; i++) {
      try {
        var headers = baseHeaders();
        var sh = sign('GET', full);
        var skeys = Object.keys(sh);
        for (var ki = 0; ki < skeys.length; ki++) headers[skeys[ki]] = sh[skeys[ki]];
        var txt = request(HOST + full, { headers: headers });
        if (txt) {
          var data = JSON.parse(txt);
          if (ok(data)) return data;
          if (data && data.statusCode && data.statusCode < 500) return null;
        }
      } catch (e) {}
      if (i < 2) pause();
    }
    return null;
  }
  function postJson(path, body) {
    var payload = JSON.stringify(body);
    for (var i = 0; i < 3; i++) {
      try {
        var headers = baseHeaders();
        headers['Content-Type'] = 'application/json';
        var sh = sign('POST', path);
        var skeys = Object.keys(sh);
        for (var ki = 0; ki < skeys.length; ki++) headers[skeys[ki]] = sh[skeys[ki]];
        var txt = post(HOST + path, { headers: headers, body: payload });
        if (txt) {
          var data = JSON.parse(txt);
          if (ok(data)) return data;
          if (data && data.statusCode && data.statusCode < 500) return null;
        }
      } catch (e) {}
      if (i < 2) pause();
    }
    return null;
  }
  function toVods(data) {
    var cards = (data && data.cards) || [];
    var out = [];
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i] || {};
      var id = c.id || c.variant_id || '';
      var name = c.title || c.name || '';
      if (!id || !name) continue;
      out.push({ vod_id: String(id), vod_name: String(name), vod_pic: c.poster_url || c.poster || '', vod_remarks: c.remarks || '' });
    }
    return out;
  }
  function official(data) {
    var opts = (data && data.line_options) || [];
    var out = [];
    for (var i = 0; i < opts.length; i++) {
      var o = opts[i] || {};
      if (o.url_kind === 'resolve_ticket' || String(o.url || '').indexOf('resolve://') === 0) out.push(o);
    }
    return out;
  }
  function ticketOf(o) {
    var u = String((o || {}).url || '');
    return u.indexOf('resolve://') === 0 ? u.slice(10) : u;
  }
  function resolveLine(ticket) {
    if (!ticket) return '';
    var data = postJson('/v1/playback/resolve-line', { ticket: ticket });
    var url = String(((data || {}).line || {}).url || '');
    return /^https?:/.test(url) ? url : '';
  }
  function lineName(label, used) {
    var name = String(label || '').replace(/[$#|~]/g, ' ').trim() || '官方';
    var base = name, idx = 2;
    while (used[name]) { name = base + '(' + idx + ')'; idx++; }
    used[name] = 1;
    return name;
  }
  return { HOST: HOST, UA: UA, KN: KN, pe: pe, qs: qs, sign: sign, get: get, postJson: postJson, toVods: toVods, official: official, ticketOf: ticketOf, resolveLine: resolveLine, lineName: lineName };
})();
`,

	推荐: String.raw`js:
var dpdHomeData = __dpd.get('/v1/browse/catalog', { kind: 'movie', page: 1, limit: 24 });
VODS = __dpd.toVods(dpdHomeData);
`,

	一级: String.raw`js:
var dpdPg = parseInt(MY_PAGE, 10) || 1;
var dpdCatData = __dpd.get('/v1/browse/catalog', { kind: String(MY_CATE), page: dpdPg, limit: 24 });
VODS = __dpd.toVods(dpdCatData);
`,

	搜索: String.raw`js:
var dpdSPg = parseInt(MY_PAGE, 10) || 1;
var dpdSData = __dpd.get('/v1/browse/catalog', { q: KEY, page: dpdSPg, limit: 24 });
VODS = __dpd.toVods(dpdSData);
`,

	二级: String.raw`js:
var dpdVid = String(input || '').replace(/^https?:\/\/[^\/]+\//, '').split('?')[0].replace(/\/+$/, '');
var dpdDetail = __dpd.get('/v1/catalog/' + encodeURIComponent(dpdVid) + '/detail');
if (!dpdDetail) {
  VOD = { vod_id: dpdVid, vod_name: '', vod_pic: '', vod_play_from: '懂片帝', vod_play_url: '' };
} else {
  var dpdEps = [], dpdSeen = {}, dpdOffset = 0;
  for (var dpdT = 0; dpdT < 30; dpdT++) {
    var dpdEd = __dpd.get('/v1/catalog/' + encodeURIComponent(dpdVid) + '/episodes', { limit: 48, offset: dpdOffset, fallback: 'default' });
    if (!dpdEd) break;
    var dpdList = dpdEd.episodes || [];
    for (var dpdI = 0; dpdI < dpdList.length; dpdI++) {
      var dpdEp = dpdList[dpdI] || {};
      var dpdKey = dpdEp.token || dpdEp.id || '';
      if (dpdKey && !dpdSeen[dpdKey]) { dpdSeen[dpdKey] = 1; dpdEps.push(dpdEp); }
    }
    var dpdPag = dpdEd.episode_pagination || {};
    if (!dpdPag.has_more) break;
    var dpdNext = dpdPag.next_offset;
    if (dpdNext === null || dpdNext === undefined) dpdNext = dpdOffset + dpdList.length;
    dpdNext = parseInt(dpdNext, 10);
    if (!(dpdNext > dpdOffset) || !dpdList.length) break;
    dpdOffset = dpdNext;
  }
  var dpdPairs = [];
  for (var dpdJ = 0; dpdJ < dpdEps.length; dpdJ++) {
    var dpdE = dpdEps[dpdJ] || {};
    var dpdTok = dpdE.token || dpdE.id || '';
    if (!dpdTok) continue;
    var dpdNm = dpdE.title || dpdE.display_name || dpdE.key || ('第' + (dpdJ + 1) + '集');
    dpdPairs.push([String(dpdNm).replace(/[$#]/g, ' ').trim(), String(dpdTok)]);
  }
  var dpdFrom = '懂片帝';
  var dpdPlay = '';
  if (dpdPairs.length) {
    var dpdFirst = __dpd.get('/v1/playback/resolve/' + encodeURIComponent(dpdPairs[0][1]), { view: 'compact' });
    var dpdRawOff = __dpd.official(dpdFirst);
    var dpdLabels = [], dpdSeenTk = {};
    for (var dpdM = 0; dpdM < dpdRawOff.length; dpdM++) {
      var dpdTk = __dpd.ticketOf(dpdRawOff[dpdM]);
      if (dpdTk && !dpdSeenTk[dpdTk]) {
        dpdSeenTk[dpdTk] = 1;
        dpdLabels.push(dpdRawOff[dpdM].label || dpdRawOff[dpdM].display_label || dpdRawOff[dpdM].provider_id || '官方');
      }
    }
    if (dpdLabels.length) {
      var dpdUsed = {}, dpdFroms = [];
      for (var dpdN = 0; dpdN < dpdLabels.length; dpdN++) dpdFroms.push(__dpd.lineName(dpdLabels[dpdN], dpdUsed));
      dpdFrom = dpdFroms.join('$$$');
      var dpdGroups = [];
      for (var dpdG = 0; dpdG < dpdFroms.length; dpdG++) {
        var dpdArr = [];
        for (var dpdP = 0; dpdP < dpdPairs.length; dpdP++) dpdArr.push(dpdPairs[dpdP][0] + '$' + dpdG + '~' + dpdPairs[dpdP][1]);
        dpdGroups.push(dpdArr.join('#'));
      }
      dpdPlay = dpdGroups.join('$$$');
    } else {
      var dpdArr2 = [];
      for (var dpdQ = 0; dpdQ < dpdPairs.length; dpdQ++) dpdArr2.push(dpdPairs[dpdQ][0] + '$' + dpdPairs[dpdQ][1]);
      dpdPlay = dpdArr2.join('#');
    }
  }
  var dpdActors = (dpdDetail.actors || []).filter(function (x) { return !!x; }).slice(0, 8).join(' / ');
  var dpdDirectors = (dpdDetail.directors || []).filter(function (x) { return !!x; }).join(' / ');
  var dpdGenres = dpdDetail.genres || [];
  var dpdKind = dpdDetail.content_kind || '';
  VOD = {
    vod_id: dpdVid,
    vod_name: dpdDetail.title || '',
    vod_pic: dpdDetail.poster_url || '',
    type_name: __dpd.KN[dpdKind] || dpdGenres[0] || dpdKind || '',
    vod_year: String(dpdDetail.year || ''),
    vod_area: dpdDetail.area || '',
    vod_actor: dpdActors,
    vod_director: dpdDirectors,
    vod_content: dpdDetail.description || '',
    vod_remarks: dpdDetail.remarks || dpdDetail.episode_progress_text || '',
    vod_play_from: dpdFrom,
    vod_play_url: dpdPlay
  };
}
`,

	play_parse: true,
	lazy: String.raw`js:
var dpdRaw = String(input || '').trim();
var dpdHeaders = { 'User-Agent': __dpd.UA, 'Referer': __dpd.HOST + '/' };
var dpdUrl = '';
if (/^https?:/.test(dpdRaw)) {
  dpdUrl = dpdRaw;
} else {
  var dpdIdx = -1, dpdToken = dpdRaw;
  var dpdPos = dpdRaw.indexOf('~');
  if (dpdPos >= 0) {
    var dpdPrefix = dpdRaw.slice(0, dpdPos);
    if (/^\d+$/.test(dpdPrefix)) { dpdIdx = parseInt(dpdPrefix, 10); dpdToken = dpdRaw.slice(dpdPos + 1); }
  }
  var dpdData = __dpd.get('/v1/playback/resolve/' + encodeURIComponent(dpdToken), { view: 'compact' });
  if (dpdData) {
    var dpdRawOff = __dpd.official(dpdData);
    var dpdOff = [], dpdSeenTk = {};
    for (var dpdI = 0; dpdI < dpdRawOff.length; dpdI++) {
      var dpdTk = __dpd.ticketOf(dpdRawOff[dpdI]);
      if (dpdTk && !dpdSeenTk[dpdTk]) { dpdSeenTk[dpdTk] = 1; dpdOff.push(dpdRawOff[dpdI]); }
    }
    if (dpdIdx >= 0) {
      if (dpdIdx < dpdOff.length) dpdUrl = __dpd.resolveLine(__dpd.ticketOf(dpdOff[dpdIdx]));
    } else if (flag && flag !== '懂片帝') {
      var dpdUsed = {};
      for (var dpdJ = 0; dpdJ < dpdOff.length; dpdJ++) {
        var dpdNm = __dpd.lineName(dpdOff[dpdJ].label || dpdOff[dpdJ].display_label || dpdOff[dpdJ].provider_id || '官方', dpdUsed);
        if (dpdNm === flag) { dpdUrl = __dpd.resolveLine(__dpd.ticketOf(dpdOff[dpdJ])); break; }
      }
    }
    // 官方线路可能需要登录或已失效，拿不到地址时回退到该集可用的直连 m3u8/mp4
    if (!dpdUrl) {
      var dpdOpts = dpdData.line_options || [];
      var dpdDirect = [];
      for (var dpdK = 0; dpdK < dpdOpts.length; dpdK++) {
        var dpdO = dpdOpts[dpdK] || {};
        if (dpdO.resolved && /^https?:/.test(String(dpdO.url || '')) && (dpdO.url_kind === 'm3u8' || dpdO.url_kind === 'mp4')) dpdDirect.push(dpdO);
      }
      if (dpdDirect.length) {
        var dpdSel = null;
        for (var dpdL = 0; dpdL < dpdDirect.length; dpdL++) { if (dpdDirect[dpdL].selected) { dpdSel = dpdDirect[dpdL]; break; } }
        dpdUrl = (dpdSel || dpdDirect[0]).url || '';
      }
      if (!dpdUrl) {
        var dpdCur = dpdData.current_episode || {};
        var dpdUrls = dpdCur.urls || {};
        var dpdUkeys = Object.keys(dpdUrls);
        for (var dpdU = 0; dpdU < dpdUkeys.length; dpdU++) {
          var dpdUv = dpdUrls[dpdUkeys[dpdU]];
          if (typeof dpdUv === 'string' && /^https?:/.test(dpdUv)) { dpdUrl = dpdUv; break; }
        }
      }
    }
  }
}
if (dpdUrl) {
  input = { parse: 0, url: dpdUrl, header: dpdHeaders };
} else {
  input = { parse: 1, url: dpdRaw, header: dpdHeaders };
}
`,
}
