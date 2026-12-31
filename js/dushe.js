// 毒舌网（91毒舌电影）drpy2 规则
// 站点: https://www.duse0.com
// 适用: TVBox(drpy2 / hipy) 等支持 drpy2 的壳子
// 说明: 该站是"可可影视"系模板（与旧网飞猫规则同源），但类名/URL 不同，所以列表/详情改为 js: 片段解析
// 首页/推荐: /
// 分类库: /show/{type}-{类型}-{地区}-{语言}-{年份}-{排序}-{页码}.html  （type: 1电影 2连续剧 3动漫 4综艺纪录 6短剧）
// 搜索: /search?k=关键词&page=页码&t=TOKEN  （t 为搜索校验参数，需先从搜索页隐藏域取出，否则返回 0 条）
// 详情: /detail/{id}.html
// 播放: /play/{id}-{线路}-{集}.html  → 页面 JS 中 const playSource = { src: "直链", type: ... }
// 封面: 相对路径 /vod1/... 需拼到资源域名 https://vres.crw279.com 上（主站直接访问会 403）
// 域名变更时，只需改 host（资源域名 res/图片域名可在 __pic 中一并调整）

var rule = {
    title: '毒舌网',
    host: 'https://www.duse0.com',
    homeUrl: '/',
    url: '/show/fyclass-----2-fypage.html',
    detailUrl: '/detail/fyid.html',
    searchUrl: '/search?k=**&page=fypage',
    searchable: 2,
    quickSearch: 0,
    filterable: 0,
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36',
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,*/*;q=0.8',
        'Accept-Language': 'zh-CN,zh;q=0.9'
    },
    timeout: 10000,
    class_name: '电影&连续剧&动漫&综艺纪录&短剧',
    class_url: '1&2&3&4&6',
    play_parse: true,
    // 必须给空数组，否则引擎会把 lazy 返回的 parse:0 覆盖成 parse:1
    play_json: [],
    sniffer: 0,
    limit: 18,
    // 首页与分类页列表结构一致，复用一级解析
    推荐: '*',
    '一级': `js:
var __base = rule.host;
function __hd(extra) {
    var h = {};
    for (var k in rule.headers) { h[k] = rule.headers[k]; }
    h['Referer'] = __base + '/';
    if (extra) { for (var k2 in extra) { h[k2] = extra[k2]; } }
    return h;
}
function __txt(s) {
    var d = '' + (s || '');
    d = d.replace(/<[^>]*>/g, ' ');
    d = d.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0*39;/g, "'");
    return d.replace(/\\s+/g, ' ').trim();
}
function __pic(u) {
    u = '' + (u || '');
    if (!u) { return ''; }
    if (u.indexOf('//') === 0) { return 'https:' + u; }
    if (u.indexOf('http') === 0) { return u; }
    return 'https://vres.crw279.com' + (u.charAt(0) === '/' ? '' : '/') + u;
}
function __cover(html) {
    var re = /data-original="([^"]*)"/g, m, last = '', ok = '';
    while ((m = re.exec(html))) {
        var u = m[1];
        if (!u) { continue; }
        last = u;
        if (u.indexOf('logo_placeholder') >= 0) { continue; }
        ok = u;
        break;
    }
    if (!ok) { ok = last; }
    return ok ? __pic(ok) : '';
}
function __parseList(html) {
    var out = [];
    var parts = ('' + html).split('class="module-item"');
    for (var i = 1; i < parts.length; i++) {
        var blk = parts[i];
        var hm = /href="\\/detail\\/(\\d+)\\.html"/.exec(blk);
        if (!hm) { continue; }
        var tre = /<div class="v-item-title"([^>]*)>([\\s\\S]*?)<\\/div>/g, tm, name = '', fb = '';
        while ((tm = tre.exec(blk))) {
            var t = __txt(tm[2]);
            if (!t) { continue; }
            if (t.indexOf('可可影视') >= 0 || t.indexOf('kekys') >= 0 || t.indexOf('𝕜') >= 0) { continue; }
            fb = t;
            if (tm[1].indexOf('none') < 0) { name = t; break; }
        }
        if (!name) { name = fb; }
        if (!name) { continue; }
        var rm = '';
        var bm = /<div class="v-item-bottom">([\\s\\S]*?)<\\/div>/.exec(blk);
        if (bm) { rm = __txt(bm[1]); }
        if (!rm) {
            var sm = /<div class="v-item-top-left">([\\s\\S]*?)<\\/div>/.exec(blk);
            if (sm) { rm = __txt(sm[1]); }
        }
        out.push({ vod_id: '/detail/' + hm[1] + '.html', vod_name: name, vod_pic: __cover(blk), vod_remarks: rm });
    }
    return out;
}
var __url = ('' + input).trim();
if (__url.indexOf('http') !== 0) {
    __url = __base + (__url.charAt(0) === '/' ? '' : '/') + __url;
}
var __html = '';
try { __html = request(__url, { headers: __hd() }) || ''; } catch (__e) { __html = ''; }
VODS = __parseList(__html);
`,
    '搜索': `js:
var __base = rule.host;
function __hd(extra) {
    var h = {};
    for (var k in rule.headers) { h[k] = rule.headers[k]; }
    h['Referer'] = __base + '/';
    if (extra) { for (var k2 in extra) { h[k2] = extra[k2]; } }
    return h;
}
function __txt(s) {
    var d = '' + (s || '');
    d = d.replace(/<[^>]*>/g, ' ');
    d = d.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0*39;/g, "'");
    return d.replace(/\\s+/g, ' ').trim();
}
function __pic(u) {
    u = '' + (u || '');
    if (!u) { return ''; }
    if (u.indexOf('//') === 0) { return 'https:' + u; }
    if (u.indexOf('http') === 0) { return u; }
    return 'https://vres.crw279.com' + (u.charAt(0) === '/' ? '' : '/') + u;
}
function __cover(html) {
    var re = /data-original="([^"]*)"/g, m, last = '', ok = '';
    while ((m = re.exec(html))) {
        var u = m[1];
        if (!u) { continue; }
        last = u;
        if (u.indexOf('logo_placeholder') >= 0) { continue; }
        ok = u;
        break;
    }
    if (!ok) { ok = last; }
    return ok ? __pic(ok) : '';
}
function __mk(kw, pg, tok) {
    var u = __base + '/search?k=' + encodeURIComponent(kw) + '&page=' + pg;
    if (tok) { u += '&t=' + encodeURIComponent(tok); }
    return u;
}
var __kw = ('' + KEY).trim();
var __pg = 1;
try { __pg = parseInt(MY_PAGE, 10) || 1; } catch (__e0) { __pg = 1; }
var __hh = { 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' };
var __html = '';
try { __html = request(__mk(__kw, __pg, ''), { headers: __hd(__hh) }) || ''; } catch (__e1) { __html = ''; }
var __tok = '';
var __tm = /name="t" value="([^"]+)"/.exec(__html);
if (__tm) { __tok = __tm[1]; }
if (__tok) {
    try { __html = request(__mk(__kw, __pg, __tok), { headers: __hd(__hh) }) || __html; } catch (__e2) {}
}
var __out = [];
var __re = /<a href="\\/detail\\/(\\d+)\\.html" class="search-result-item">([\\s\\S]*?)<\\/a>/g;
var __m;
while ((__m = __re.exec(__html))) {
    var __id = __m[1];
    var __blk = __m[2];
    var __name = '';
    var __nt = /class="title">([\\s\\S]*?)<\\/div>/.exec(__blk);
    if (__nt) { __name = __txt(__nt[1]); }
    if (!__name) { continue; }
    var __type = '';
    var __ht = /search-result-item-header">[\\s\\S]*?<div>([\\s\\S]*?)<\\/div>/.exec(__blk);
    if (__ht) { __type = __txt(__ht[1]); }
    var __year = '';
    var __tg = /class="tags">([\\s\\S]*?)<\\/div>/.exec(__blk);
    if (__tg) {
        var __ys = /<span>([\\s\\S]*?)<\\/span>/.exec(__tg[1]);
        if (__ys) { __year = __txt(__ys[1]); }
    }
    var __rm = (__type + ' ' + __year).replace(/\\s+/g, ' ').trim();
    __out.push({ vod_id: '/detail/' + __id + '.html', vod_name: __name, vod_pic: __cover(__blk), vod_remarks: __rm });
}
VODS = __out;
`,
    '二级': `js:
var __base = rule.host;
function __hd(extra) {
    var h = {};
    for (var k in rule.headers) { h[k] = rule.headers[k]; }
    h['Referer'] = __base + '/';
    if (extra) { for (var k2 in extra) { h[k2] = extra[k2]; } }
    return h;
}
function __txt(s) {
    var d = '' + (s || '');
    d = d.replace(/<[^>]*>/g, ' ');
    d = d.replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#0*39;/g, "'");
    return d.replace(/\\s+/g, ' ').trim();
}
function __pic(u) {
    u = '' + (u || '');
    if (!u) { return ''; }
    if (u.indexOf('//') === 0) { return 'https:' + u; }
    if (u.indexOf('http') === 0) { return u; }
    return 'https://vres.crw279.com' + (u.charAt(0) === '/' ? '' : '/') + u;
}
function __cover(html) {
    var re = /data-original="([^"]*)"/g, m, last = '', ok = '';
    while ((m = re.exec(html))) {
        var u = m[1];
        if (!u) { continue; }
        last = u;
        if (u.indexOf('logo_placeholder') >= 0) { continue; }
        ok = u;
        break;
    }
    if (!ok) { ok = last; }
    return ok ? __pic(ok) : '';
}
var __raw = ('' + input).trim();
var __idm = /detail\\/(\\d+)/.exec(__raw);
if (!__idm) { __idm = /(\\d{3,})/.exec(__raw); }
var __id = __idm ? ('' + __idm[1]) : '';
var __page = __base + '/detail/' + __id + '.html';
var __html = '';
try { __html = request(__page, { headers: __hd({ 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' }) }) || ''; } catch (__e0) { __html = ''; }
// 片名: 标题块里的 <strong>，其中混有站点水印干扰项，取非水印项
var __name = '';
var __dtm = /<div class="detail-title">([\\s\\S]*?)<\\/div>/.exec(__html);
if (__dtm) {
    var __sre = /<strong[^>]*>([\\s\\S]*?)<\\/strong>/g, __sm, __fb = '';
    while ((__sm = __sre.exec(__dtm[1]))) {
        var __st = __txt(__sm[1]);
        if (!__st) { continue; }
        __fb = __st;
        if (__st.indexOf('𝕜') >= 0 || __st.indexOf('kekys') >= 0 || __st.indexOf('可可影视') >= 0) { continue; }
        __name = __st; break;
    }
    if (!__name) { __name = __fb; }
}
if (!__name) {
    var __tt = /<title>([\\s\\S]*?)<\\/title>/.exec(__html);
    if (__tt) { __name = __txt(__tt[1]).split('-')[0]; }
}
// 封面
var __picUrl = '';
var __dpm = /<div class="detail-pic">([\\s\\S]*?)<\\/div>/.exec(__html);
if (__dpm) { __picUrl = __cover(__dpm[1]); }
if (!__picUrl) { __picUrl = __cover(__html); }
// 标签: 年份/地区/类型（区域/类型由 /show/ 链接的字段位置识别）
var __year = '', __area = '', __cat = '', __tidname = '';
var __tmap = { '1': '电影', '2': '电视剧', '3': '动漫', '4': '综艺纪录', '6': '短剧', '7': '体育' };
var __tr = /<a href="(\\/show\\/[^"]+)"[^>]*class="detail-tags-item"[^>]*>([^<]+)<\\/a>/g, __tm;
while ((__tm = __tr.exec(__html))) {
    var __hk = __tm[1].replace('/show/', '').replace('.html', '');
    var __parts = __hk.split('-');
    if (__parts.length >= 5) {
        var __tp = __parts[0] || '';
        if (__tp && !__tidname && __tmap[__tp]) { __tidname = __tmap[__tp]; }
        if (__parts[4] && !__year) { __year = __parts[4]; }
        if (__parts[2] && !__area) { try { __area = decodeURIComponent(__parts[2]); } catch (__e1) { __area = __parts[2]; } }
        if (__parts[1] && !__cat) { try { __cat = decodeURIComponent(__parts[1]); } catch (__e2) { __cat = __parts[1]; } }
    }
}
// 简介
var __desc = '';
var __dm = /<div class="detail-desc">([\\s\\S]*?)<\\/div>/.exec(__html);
if (__dm) { __desc = __txt(__dm[1]); }
// 信息行: 导演/演员/备注
var __director = '', __actor = '', __remark = '';
var __rr = /<div class="detail-info-row-side">([\\s\\S]*?)<\\/div>[\\s\\S]*?<div class="detail-info-row-main">([\\s\\S]*?)<\\/div>/g, __rm2;
while ((__rm2 = __rr.exec(__html))) {
    var __lb = __txt(__rm2[1]).replace(/[:：]/g, '');
    var __vl = __txt(__rm2[2]);
    if (__lb === '导演') { __director = __vl; }
    else if (__lb === '演员' || __lb === '主演') { __actor = __vl; }
    else if (__lb === '备注') { __remark = __vl; }
}
// 线路名（与选集列表按顺序一一对应）
var __srcs = [];
var __sl = /<span class="source-item-label">([\\s\\S]*?)<\\/span>/g, __slm;
while ((__slm = __sl.exec(__html))) { __srcs.push(__txt(__slm[1])); }
// 各线路选集
var __lists = [];
var __ll = /<div class="episode-list"[^>]*>([\\s\\S]*?)<\\/div>/g, __llm;
while ((__llm = __ll.exec(__html))) { __lists.push(__llm[1]); }
var __froms = [], __urls = [];
var __used = {};
for (var __i = 0; __i < __lists.length; __i++) {
    var __eps = [];
    var __er = /<a href="([^"]+)"[^>]*>[\\s\\S]*?<span>([\\s\\S]*?)<\\/span>/g, __em;
    while ((__em = __er.exec(__lists[__i]))) {
        var __eu = __em[1];
        if (!__eu) { continue; }
        if (__eu.indexOf('http') !== 0) {
            __eu = __base + (__eu.charAt(0) === '/' ? '' : '/') + __eu;
        }
        var __en = __txt(__em[2]) || ('第' + (__eps.length + 1) + '集');
        __eps.push(__en + '$' + __eu);
    }
    if (!__eps.length) { continue; }
    var __sn = __srcs[__i] ? __txt(__srcs[__i]) : '';
    if (!__sn) { __sn = '线路' + (__froms.length + 1); }
    if (__used[__sn]) {
        var __k = 2;
        while (__used[__sn + '(' + __k + ')']) { __k++; }
        __sn = __sn + '(' + __k + ')';
    }
    __used[__sn] = 1;
    __froms.push(__sn);
    __urls.push(__eps.join('#'));
}
// "4K" 线路为 APP 专属，匿名访问播放页 src 为空（站点自己的"立即播放"也会落到空页），有其它线路时直接去掉
if (__froms.length > 1) {
    var __f2 = [], __u2 = [];
    for (var __j = 0; __j < __froms.length; __j++) {
        if (__froms[__j] === '4K') { continue; }
        __f2.push(__froms[__j]);
        __u2.push(__urls[__j]);
    }
    if (__f2.length) { __froms = __f2; __urls = __u2; }
}
VOD = {
    vod_id: '/detail/' + __id + '.html',
    vod_name: __name,
    vod_pic: __picUrl,
    type_name: __tidname || __cat || '',
    vod_year: __year,
    vod_area: __area,
    vod_remarks: __remark,
    vod_actor: __actor,
    vod_director: __director,
    vod_content: __desc,
    vod_play_from: __froms.join('$$$'),
    vod_play_url: __urls.join('$$$')
};
`,
    lazy: `js:
var __base = rule.host;
function __hd(extra) {
    var h = {};
    for (var k in rule.headers) { h[k] = rule.headers[k]; }
    h['Referer'] = __base + '/';
    if (extra) { for (var k2 in extra) { h[k2] = extra[k2]; } }
    return h;
}
var __raw = ('' + input).trim();
var __page = __raw;
if (__page.indexOf('http') !== 0) {
    __page = __base + (__page.charAt(0) === '/' ? '' : '/') + __page;
}
var __html = '';
try { __html = request(__page, { headers: __hd({ 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' }) }) || ''; } catch (__e0) { __html = ''; }
// 播放页脚本: const playSource = { src: "...", type: "application/x-mpegURL" };
var __src = '';
var __idx = __html.indexOf('playSource');
if (__idx >= 0) {
    var __seg = __html.slice(__idx, __idx + 400);
    var __m = /src: "([^"]*)"/.exec(__seg);
    if (__m) { __src = ('' + __m[1]).trim(); }
}
if (__src) {
    input = { parse: 0, jx: 0, url: __src, header: __hd() };
} else {
    // 个别线路（如 4K）匿名访问时 src 为空，交给壳子用网页解析兜底
    input = { parse: 1, jx: 0, url: __page, header: __hd() };
}
`
};
