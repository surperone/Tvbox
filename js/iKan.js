// iKanPP（爱看片片）drpy2 规则（由 ikanpp.py 移植）
// 站点: https://www.ikanpp.com
// 适用: TVBox(drpy2 / hipy) 等支持 drpy2 规则的播放器
// 说明: 站点域名若变更，只需修改 host 即可（headers 里的 Origin/Referer 会自动跟随 host）
// 接口: 列表 /api/library/browse、搜索 /api/suggest、线路 /api/lines、播放 /api/lines?play=1

var rule = {
    title: 'iKanPP',
    host: 'https://www.ikanpp.com',
    homeUrl: '/',
    url: '/api/library/browse?type=fyclass&page=fypage&limit=24&sort=time_added',
    detailUrl: '/title/fyid',
    searchUrl: '/api/suggest?q=**&limit=30',
    searchable: 2,
    quickSearch: 0,
    filterable: 0,
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        'Accept': '*/*',
        'Accept-Language': 'zh-CN,zh;q=0.9',
        'Origin': 'https://www.ikanpp.com',
        'Referer': 'https://www.ikanpp.com/',
        'Sec-Fetch-Dest': 'empty',
        'Sec-Fetch-Mode': 'cors',
        'Sec-Fetch-Site': 'same-origin'
    },
    timeout: 8000,
    class_name: '电影&电视剧&动漫&综艺&纪录片',
    class_url: 'movie&tv&anime&variety&documentary',
    play_parse: true,
    // 必须给空数组，否则引擎会把 lazy 返回的 parse:0 覆盖成 parse:1
    play_json: [],
    sniffer: 0,
    limit: 24,
    // 首页推荐 = 电影分类第 1 页
    '推荐': `js:
var __base = rule.host;
function __hd(extra) {
    var h = {};
    for (var k in rule.headers) { h[k] = rule.headers[k]; }
    h['Origin'] = __base;
    h['Referer'] = __base + '/';
    if (extra) { for (var k2 in extra) { h[k2] = extra[k2]; } }
    return h;
}
var __u = __base + '/api/library/browse?type=movie&page=1&limit=24&sort=time_added';
var __txt = '';
try { __txt = request(__u, { headers: __hd() }); } catch (__e) { __txt = ''; }
var __d = {};
try { __d = JSON.parse(__txt || '{}'); } catch (__e2) { __d = {}; }
var __arr = __d.list || [];
var __out = [];
for (var __i = 0; __i < __arr.length; __i++) {
    var __it = __arr[__i] || {};
    var __id = __it.id || '';
    var __nm = __it.title || __it.name || '';
    if (!__id || !__nm) { continue; }
    var __rm = __it.remarks || __it.status || '';
    if (!__rm) {
        var __sc = __it.rate || __it.score || '';
        if (__sc) { __rm = '评分 ' + __sc; }
    }
    __out.push({ vod_id: '/title/' + __id, vod_name: '' + __nm, vod_pic: '' + (__it.cover || __it.poster || ''), vod_remarks: '' + __rm });
}
VODS = __out;
`,
    '一级': `js:
var __base = rule.host;
function __hd(extra) {
    var h = {};
    for (var k in rule.headers) { h[k] = rule.headers[k]; }
    h['Origin'] = __base;
    h['Referer'] = __base + '/';
    if (extra) { for (var k2 in extra) { h[k2] = extra[k2]; } }
    return h;
}
var __u = '' + input;
if (__u.indexOf('http') !== 0) { __u = __base + (__u.charAt(0) === '/' ? '' : '/') + __u; }
if (__u.indexOf('sort=') < 0) { __u += '&sort=time_added'; }
var __txt = '';
try { __txt = request(__u, { headers: __hd() }); } catch (__e) { __txt = ''; }
var __d = {};
try { __d = JSON.parse(__txt || '{}'); } catch (__e2) { __d = {}; }
var __arr = __d.list || [];
var __out = [];
for (var __i = 0; __i < __arr.length; __i++) {
    var __it = __arr[__i] || {};
    var __id = __it.id || '';
    var __nm = __it.title || __it.name || '';
    if (!__id || !__nm) { continue; }
    var __rm = __it.remarks || __it.status || '';
    if (!__rm) {
        var __sc = __it.rate || __it.score || '';
        if (__sc) { __rm = '评分 ' + __sc; }
    }
    __out.push({ vod_id: '/title/' + __id, vod_name: '' + __nm, vod_pic: '' + (__it.cover || __it.poster || ''), vod_remarks: '' + __rm });
}
VODS = __out;
try {
    if (typeof MY_CATE !== 'undefined' && MY_CATE) {
        var __pc = parseInt(__d.pagecount || 0, 10);
        if (__pc > 0) { rule.pagecount = rule.pagecount || {}; rule.pagecount[MY_CATE] = __pc; }
    }
} catch (__e3) {}
`,
    '搜索': `js:
var __base = rule.host;
function __hd(extra) {
    var h = {};
    for (var k in rule.headers) { h[k] = rule.headers[k]; }
    h['Origin'] = __base;
    h['Referer'] = __base + '/';
    if (extra) { for (var k2 in extra) { h[k2] = extra[k2]; } }
    return h;
}
var __u = __base + '/api/suggest?q=' + encodeURIComponent(KEY) + '&limit=30';
var __txt = '';
try { __txt = request(__u, { headers: __hd() }); } catch (__e) { __txt = ''; }
var __d = {};
try { __d = JSON.parse(__txt || '{}'); } catch (__e2) { __d = {}; }
var __arr = __d.items || [];
var __out = [];
for (var __i = 0; __i < __arr.length; __i++) {
    var __it = __arr[__i] || {};
    var __href = '' + (__it.href || '');
    if (__href.indexOf('/title/') !== 0) { continue; }
    var __id = __it.id || __href.slice(7).split('-')[0];
    var __nm = __it.title || __it.name || '';
    if (!__id || !__nm) { continue; }
    var __rm = __it.remarks || __it.status || '';
    if (!__rm) {
        var __sc = __it.rate || __it.score || '';
        if (__sc) { __rm = '评分 ' + __sc; }
    }
    if (!__rm) {
        var __tl = __it.typeLabel || __it.type || '';
        var __yr = __it.year || '';
        __rm = ('' + __tl + ' ' + __yr).replace(/\\s+/g, ' ').trim();
    }
    __out.push({ vod_id: '/title/' + __id, vod_name: '' + __nm, vod_pic: '' + (__it.poster || __it.cover || ''), vod_remarks: '' + __rm });
}
// 搜索接口只有第 1 页，翻页直接返回空
try { if (typeof MY_PAGE !== 'undefined' && parseInt(MY_PAGE, 10) > 1) { __out = []; } } catch (__e3) {}
VODS = __out;
`,
    '二级': `js:
var __base = rule.host;
function __hd(extra) {
    var h = {};
    for (var k in rule.headers) { h[k] = rule.headers[k]; }
    h['Origin'] = __base;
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
// Next.js RSC 负载：把 self.__next_f.push([1,"..."]) 的各段反转义后拼接
function __rsc(html) {
    var out = '', k = 0, marker = 'self.__next_f.push([1,"';
    while (true) {
        var i = html.indexOf(marker, k);
        if (i < 0) { break; }
        var s = i + marker.length;
        var e = html.indexOf('"])', s);
        if (e < 0) { break; }
        var raw = html.slice(s, e);
        try { out += JSON.parse('"' + raw + '"'); } catch (err) {}
        k = e + 3;
    }
    return out;
}
// 从 JSON 文本里取 "key":"value" 的字符串值
function __jfield(src, key) {
    var pat = '"' + key + '":"';
    var i = src.indexOf(pat);
    if (i < 0) { return ''; }
    var p = i + pat.length, e = p;
    while (e < src.length) {
        var c = src.charAt(e);
        if (c === '\\\\') { e += 2; continue; }
        if (c === '"') { break; }
        e++;
    }
    var raw = src.slice(p, e);
    try { return JSON.parse('"' + raw + '"'); } catch (err) { return raw; }
}
// 从 JSON 文本里取 "key":[...] 的简单数组
function __jarr(src, key) {
    var pat = '"' + key + '":';
    var i = src.indexOf(pat);
    if (i < 0) { return []; }
    var p = i + pat.length;
    var b = src.indexOf('[', p);
    var e = src.indexOf(']', b);
    if (b < 0 || e < 0) { return []; }
    try { var __v = JSON.parse(src.slice(b, e + 1)); return __v; } catch (err) { return []; }
}
var __raw = ('' + input).trim();
var __id = __raw;
var __tp = __raw.indexOf('/title/');
if (__tp >= 0) {
    __id = __raw.slice(__tp + 7).split('-')[0].split('/')[0].split('?')[0];
} else {
    __id = __raw.split('-')[0].split('/')[0].split('?')[0];
}
var __pageUrl = __base + '/title/' + __id;
var __html = '';
try {
    __html = request(__pageUrl, { headers: __hd({ 'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8', 'Sec-Fetch-Dest': 'document', 'Sec-Fetch-Mode': 'navigate' }) });
} catch (__e) { __html = ''; }
var __rscText = __rsc(__html || '');
// 片名：优先 <h1>（去掉 sr-only 年份），否则取 RSC 的 title.name
var __name = '';
var __h1s = __html.indexOf('<h1');
if (__h1s >= 0) {
    var __h1b = __html.indexOf('>', __h1s);
    var __h1e = __html.indexOf('</h1>', __h1b);
    if (__h1b >= 0 && __h1e > __h1b) { __name = __txt(__html.slice(__h1b + 1, __h1e).split('<span')[0]); }
}
if (!__name) {
    var __ti = __rscText.indexOf('"title":{');
    if (__ti >= 0) { __name = __jfield(__rscText.slice(__ti, __ti + 500), 'name'); }
}
if (!__name) { __name = __raw; }
// 封面
var __pic = __jfield(__rscText, 'poster');
if (!__pic) {
    var __ogs = __html.indexOf('property="og:image"');
    if (__ogs >= 0) {
        var __ogp = __html.indexOf('content="', __ogs);
        if (__ogp >= 0) { var __oge = __html.indexOf('"', __ogp + 9); if (__oge > __ogp) { __pic = __html.slice(__ogp + 9, __oge); } }
    }
}
// 简介
var __desc = __jfield(__rscText, 'overview');
if (!__desc) {
    var __mds = __html.indexOf('name="description"');
    if (__mds >= 0) {
        var __mdp = __html.indexOf('content="', __mds);
        if (__mdp >= 0) { var __mde = __html.indexOf('"', __mdp + 9); if (__mde > __mdp) { __desc = __txt(__html.slice(__mdp + 9, __mde)); } }
    }
}
if (!__desc) {
    var __pds = __html.indexOf('class="text-ink/80"');
    if (__pds >= 0) {
        var __pdb = __html.indexOf('>', __pds);
        var __pde = __html.indexOf('</p>', __pdb);
        if (__pdb >= 0 && __pde > __pdb) { __desc = __txt(__html.slice(__pdb + 1, __pde)); }
    }
}
// 元信息: ["电影","2026","剧情 / 悬疑","西班牙"]
var __meta = __jarr(__rscText, 'meta');
var __type = __meta.length > 0 ? ('' + (__meta[0] || '')) : '';
var __year = __meta.length > 1 ? ('' + (__meta[1] || '')) : '';
var __area = __meta.length > 3 ? ('' + (__meta[3] || '')) : '';
// 演职员
var __actor = '';
var __director = '';
var __credits = __jarr(__rscText, 'credits');
for (var __ci = 0; __ci < __credits.length; __ci++) {
    var __c = __credits[__ci] || {};
    var __cl = '' + (__c.label || '');
    var __cv = '' + (__c.value || '');
    if (__cl === '导演') { __director = __cv; }
    else if (__cl === '主演') { __actor = __cv; }
}
// HTML 兜底: <span class="text-faint">主演<!-- -->：</span><span class="text-ink/85">...</span>
function __byLabel(label) {
    var p = __html.indexOf('>' + label);
    if (p < 0) { return ''; }
    var sp = __html.indexOf('<span', p + label.length + 1);
    if (sp < 0) { return ''; }
    var sb = __html.indexOf('>', sp);
    var se = __html.indexOf('</span>', sb);
    if (sb < 0 || se < 0) { return ''; }
    return __txt(__html.slice(sb + 1, se));
}
if (!__actor) { __actor = __byLabel('主演'); }
if (!__director) { __director = __byLabel('导演'); }
// 年份兜底: <title>xxx (2026) ...</title>
if (!__year) {
    var __ts = __html.indexOf('<title>');
    if (__ts >= 0) {
        var __t2 = __html.slice(__ts, __html.indexOf('</title>', __ts));
        var __ya = __t2.indexOf('('), __yb = __t2.indexOf(')', __ya);
        if (__ya > 0 && __yb > __ya) {
            var __ys = __t2.slice(__ya + 1, __yb).trim();
            if (__ys.length === 4 && !isNaN(parseInt(__ys, 10))) { __year = __ys; }
        }
    }
}
// 线路与选集
var __lineRef = { 'Referer': __pageUrl };
var __firstTxt = '';
try { __firstTxt = request(__base + '/api/lines?title=' + encodeURIComponent(__id), { headers: __hd(__lineRef) }); } catch (__e4) { __firstTxt = ''; }
var __ls = {};
try { __ls = JSON.parse(__firstTxt || '{}'); } catch (__e5) { __ls = {}; }
var __calls = [];
var __nums = [];
var __seasons = __ls.seasons || [];
for (var __si = 0; __si < __seasons.length; __si++) {
    var __so = __seasons[__si] || {};
    if (__so.number) { __nums.push(__so.number); }
}
if (__nums.length > 1) {
    for (var __ni = 0; __ni < __nums.length; __ni++) {
        var __sn = __nums[__ni];
        var __sd = {};
        try {
            var __st = request(__base + '/api/lines?title=' + encodeURIComponent(__id) + '&s=' + encodeURIComponent('' + __sn), { headers: __hd(__lineRef) });
            __sd = JSON.parse(__st || '{}');
        } catch (__e6) { __sd = {}; }
        __calls.push({ s: __sn, d: __sd });
    }
} else {
    __calls.push({ s: '', d: __ls });
}
var __froms = [];
var __urls = [];
var __used = {};
for (var __qi = 0; __qi < __calls.length; __qi++) {
    var __season = __calls[__qi].s;
    var __lines = (__calls[__qi].d || {}).lines || [];
    for (var __li = 0; __li < __lines.length; __li++) {
        var __line = __lines[__li] || {};
        var __eps = __line.episodes || [];
        if (!__eps.length) { continue; }
        var __sid = '' + (__line.sourceId || '');
        var __sname = '' + (__line.sourceName || __sid || '线路');
        if (__season !== '' && __season !== null && typeof __season !== 'undefined') { __sname = '第' + __season + '季·' + __sname; }
        var __basename = __sname;
        var __dup = 2;
        while (__used[__sname]) { __sname = __basename + '(' + __dup + ')'; __dup++; }
        __used[__sname] = 1;
        var __epl = [];
        for (var __ei = 0; __ei < __eps.length; __ei++) {
            var __ep = __eps[__ei] || {};
            var __en = '' + (__ep.name || ('第' + (__ei + 1) + '集'));
            var __eu = '' + (__ep.url || '');
            if (!__eu) { continue; }
            var __pid = '';
            if (__eu.indexOf('http') === 0) {
                __pid = __eu;
            } else if (__eu.indexOf('/api/play') === 0) {
                var __epno = '';
                var __qp = __eu.indexOf('ep=');
                if (__qp >= 0) {
                    var __rest = __eu.slice(__qp + 3);
                    var __amp = __rest.indexOf('&');
                    __epno = __amp >= 0 ? __rest.slice(0, __amp) : __rest;
                }
                if (!__epno) { __epno = '' + (__ei + 1); }
                var __sv = (__season === '' || __season === null || typeof __season === 'undefined') ? '' : ('' + __season);
                __pid = 'line|' + __id + '|' + __sid + '|' + __epno + '|' + __sv;
            } else {
                continue;
            }
            __epl.push(__en + '$' + __pid);
        }
        if (__epl.length) {
            __froms.push(__sname);
            __urls.push(__epl.join('#'));
        }
    }
}
VOD = {
    vod_id: __raw,
    vod_name: __name,
    vod_pic: __pic,
    type_name: __type,
    vod_year: __year,
    vod_area: __area,
    vod_remarks: '',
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
    h['Origin'] = __base;
    h['Referer'] = __base + '/';
    if (extra) { for (var k2 in extra) { h[k2] = extra[k2]; } }
    return h;
}
var __raw = ('' + input).trim();
var __url = '';
if (__raw.indexOf('http://') === 0 || __raw.indexOf('https://') === 0) {
    __url = __raw;
} else if (__raw.indexOf('line|') === 0) {
    var __p = __raw.split('|');
    if (__p.length >= 4) {
        var __tid = __p[1];
        var __sid = __p[2];
        var __epno = __p[3];
        var __season = __p.length > 4 ? __p[4] : '';
        var __q = 'title=' + encodeURIComponent(__tid) + '&play=1&wline=' + encodeURIComponent(__sid) + '&wep=' + encodeURIComponent(__epno);
        if (__season) { __q += '&ws=' + encodeURIComponent(__season); }
        var __txt = '';
        try { __txt = request(__base + '/api/lines?' + __q, { headers: __hd({ 'Referer': __base + '/title/' + __tid }) }); } catch (__e) { __txt = ''; }
        try {
            var __d = JSON.parse(__txt || '{}');
            if (__d && __d.stream) { __url = '' + (__d.stream.url || ''); }
        } catch (__e2) {}
    }
}
if (!__url) { __url = __raw; }
input = { parse: 0, jx: 0, url: __url, header: __hd() };
`
};
