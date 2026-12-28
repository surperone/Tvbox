// 厂长影视 drpy2 规则（由 厂长影视.py 移植）
// 站点: https://www.hebeigoogle.com
// 适用: TVBox(drpy2 / hipy) 等支持 drpy2 规则的播放器
// 说明: 站点域名若变更，只需修改 host 即可

var rule = {
    title: '厂长影视',
    host: 'https://www.hebeigoogle.com',
    homeUrl: '/',
    url: '/igosw/fyfilter.html',
    filterable: 1,
    // 分类 URL 字段顺序: cate-area-by-class-空-空-空-空-页码-空-空-year
    filter_url: '{{fl.cate}}-{{fl.area}}-{{fl.by}}-{{fl.cls}}-----fypage---{{fl.year}}',
    // 各类目的默认筛选值（保证 fl 里每个字段都有值，避免模板出现 undefined）
    filter_def: {
        '1': { cate: '1', area: '', by: 'time', cls: '', year: '' },
        '2': { cate: '2', area: '', by: 'time', cls: '', year: '' },
        '3': { cate: '3', area: '', by: 'time', cls: '', year: '' },
        '4': { cate: '4', area: '', by: 'time', cls: '', year: '' },
        '5': { cate: '5', area: '', by: 'time', cls: '', year: '' }
    },
    filter: {
        '1': [
            { 'key': 'cate', 'name': '类型', 'value': [{ 'n': '全部', 'v': '1' }, { 'n': '动作片', 'v': '6' }, { 'n': '喜剧片', 'v': '7' }, { 'n': '爱情片', 'v': '8' }, { 'n': '科幻片', 'v': '9' }, { 'n': '恐怖片', 'v': '10' }, { 'n': '剧情片', 'v': '11' }, { 'n': '战争片', 'v': '12' }, { 'n': '纪录片', 'v': '13' }, { 'n': '悬疑片', 'v': '14' }, { 'n': '犯罪片', 'v': '15' }, { 'n': '动画片', 'v': '16' }] },
            { 'key': 'area', 'name': '地区', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '大陆', 'v': '%E5%A4%A7%E9%99%86' }, { 'n': '香港', 'v': '%E9%A6%99%E6%B8%AF' }, { 'n': '台湾', 'v': '%E5%8F%B0%E6%B9%BE' }, { 'n': '美国', 'v': '%E7%BE%8E%E5%9B%BD' }, { 'n': '法国', 'v': '%E6%B3%95%E5%9B%BD' }, { 'n': '英国', 'v': '%E8%8B%B1%E5%9B%BD' }, { 'n': '日本', 'v': '%E6%97%A5%E6%9C%AC' }, { 'n': '韩国', 'v': '%E9%9F%A9%E5%9B%BD' }, { 'n': '德国', 'v': '%E5%BE%B7%E5%9B%BD' }, { 'n': '泰国', 'v': '%E6%B3%B0%E5%9B%BD' }, { 'n': '印度', 'v': '%E5%8D%B0%E5%BA%A6' }, { 'n': '其他', 'v': '%E5%85%B6%E4%BB%96' }] },
            { 'key': 'year', 'name': '年代', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '2026', 'v': '2026' }, { 'n': '2025', 'v': '2025' }, { 'n': '2024', 'v': '2024' }, { 'n': '2023', 'v': '2023' }, { 'n': '2022', 'v': '2022' }, { 'n': '2021', 'v': '2021' }, { 'n': '2020', 'v': '2020' }, { 'n': '2019', 'v': '2019' }, { 'n': '2018', 'v': '2018' }, { 'n': '2017', 'v': '2017' }, { 'n': '2016', 'v': '2016' }, { 'n': '2015', 'v': '2015' }, { 'n': '2014', 'v': '2014' }, { 'n': '2013', 'v': '2013' }, { 'n': '2012', 'v': '2012' }, { 'n': '2011', 'v': '2011' }, { 'n': '2010', 'v': '2010' }] },
            { 'key': 'by', 'name': '排序', 'value': [{ 'n': '最新', 'v': 'time' }, { 'n': '最热', 'v': 'hits' }, { 'n': '评分', 'v': 'score' }] }
        ],
        '2': [
            { 'key': 'cate', 'name': '类型', 'value': [{ 'n': '全部', 'v': '2' }, { 'n': '国产剧', 'v': '17' }, { 'n': '港台剧', 'v': '18' }, { 'n': '日韩剧', 'v': '20' }, { 'n': '欧美剧', 'v': '21' }, { 'n': '海外剧', 'v': '22' }] },
            { 'key': 'area', 'name': '地区', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '大陆', 'v': '%E5%A4%A7%E9%99%86' }, { 'n': '香港', 'v': '%E9%A6%99%E6%B8%AF' }, { 'n': '台湾', 'v': '%E5%8F%B0%E6%B9%BE' }, { 'n': '美国', 'v': '%E7%BE%8E%E5%9B%BD' }, { 'n': '法国', 'v': '%E6%B3%95%E5%9B%BD' }, { 'n': '英国', 'v': '%E8%8B%B1%E5%9B%BD' }, { 'n': '日本', 'v': '%E6%97%A5%E6%9C%AC' }, { 'n': '韩国', 'v': '%E9%9F%A9%E5%9B%BD' }, { 'n': '德国', 'v': '%E5%BE%B7%E5%9B%BD' }, { 'n': '泰国', 'v': '%E6%B3%B0%E5%9B%BD' }, { 'n': '印度', 'v': '%E5%8D%B0%E5%BA%A6' }, { 'n': '其他', 'v': '%E5%85%B6%E4%BB%96' }] },
            { 'key': 'year', 'name': '年代', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '2026', 'v': '2026' }, { 'n': '2025', 'v': '2025' }, { 'n': '2024', 'v': '2024' }, { 'n': '2023', 'v': '2023' }, { 'n': '2022', 'v': '2022' }, { 'n': '2021', 'v': '2021' }, { 'n': '2020', 'v': '2020' }, { 'n': '2019', 'v': '2019' }, { 'n': '2018', 'v': '2018' }, { 'n': '2017', 'v': '2017' }, { 'n': '2016', 'v': '2016' }, { 'n': '2015', 'v': '2015' }, { 'n': '2014', 'v': '2014' }, { 'n': '2013', 'v': '2013' }, { 'n': '2012', 'v': '2012' }, { 'n': '2011', 'v': '2011' }, { 'n': '2010', 'v': '2010' }] },
            { 'key': 'by', 'name': '排序', 'value': [{ 'n': '最新', 'v': 'time' }, { 'n': '最热', 'v': 'hits' }, { 'n': '评分', 'v': 'score' }] }
        ],
        '3': [
            { 'key': 'cate', 'name': '类型', 'value': [{ 'n': '全部', 'v': '3' }, { 'n': '大陆综艺', 'v': '23' }, { 'n': '港台综艺', 'v': '24' }, { 'n': '日韩综艺', 'v': '25' }, { 'n': '欧美综艺', 'v': '26' }] },
            { 'key': 'area', 'name': '地区', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '大陆', 'v': '%E5%A4%A7%E9%99%86' }, { 'n': '香港', 'v': '%E9%A6%99%E6%B8%AF' }, { 'n': '台湾', 'v': '%E5%8F%B0%E6%B9%BE' }, { 'n': '美国', 'v': '%E7%BE%8E%E5%9B%BD' }, { 'n': '法国', 'v': '%E6%B3%95%E5%9B%BD' }, { 'n': '英国', 'v': '%E8%8B%B1%E5%9B%BD' }, { 'n': '日本', 'v': '%E6%97%A5%E6%9C%AC' }, { 'n': '韩国', 'v': '%E9%9F%A9%E5%9B%BD' }, { 'n': '德国', 'v': '%E5%BE%B7%E5%9B%BD' }, { 'n': '泰国', 'v': '%E6%B3%B0%E5%9B%BD' }, { 'n': '印度', 'v': '%E5%8D%B0%E5%BA%A6' }, { 'n': '其他', 'v': '%E5%85%B6%E4%BB%96' }] },
            { 'key': 'year', 'name': '年代', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '2026', 'v': '2026' }, { 'n': '2025', 'v': '2025' }, { 'n': '2024', 'v': '2024' }, { 'n': '2023', 'v': '2023' }, { 'n': '2022', 'v': '2022' }, { 'n': '2021', 'v': '2021' }, { 'n': '2020', 'v': '2020' }, { 'n': '2019', 'v': '2019' }, { 'n': '2018', 'v': '2018' }, { 'n': '2017', 'v': '2017' }, { 'n': '2016', 'v': '2016' }, { 'n': '2015', 'v': '2015' }, { 'n': '2014', 'v': '2014' }, { 'n': '2013', 'v': '2013' }, { 'n': '2012', 'v': '2012' }, { 'n': '2011', 'v': '2011' }, { 'n': '2010', 'v': '2010' }] },
            { 'key': 'by', 'name': '排序', 'value': [{ 'n': '最新', 'v': 'time' }, { 'n': '最热', 'v': 'hits' }, { 'n': '评分', 'v': 'score' }] }
        ],
        '4': [
            { 'key': 'cate', 'name': '类型', 'value': [{ 'n': '全部', 'v': '4' }, { 'n': '国产动漫', 'v': '27' }, { 'n': '日韩动漫', 'v': '28' }, { 'n': '欧美动漫', 'v': '29' }, { 'n': '其他动漫', 'v': '30' }] },
            { 'key': 'area', 'name': '地区', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '大陆', 'v': '%E5%A4%A7%E9%99%86' }, { 'n': '香港', 'v': '%E9%A6%99%E6%B8%AF' }, { 'n': '台湾', 'v': '%E5%8F%B0%E6%B9%BE' }, { 'n': '美国', 'v': '%E7%BE%8E%E5%9B%BD' }, { 'n': '法国', 'v': '%E6%B3%95%E5%9B%BD' }, { 'n': '英国', 'v': '%E8%8B%B1%E5%9B%BD' }, { 'n': '日本', 'v': '%E6%97%A5%E6%9C%AC' }, { 'n': '韩国', 'v': '%E9%9F%A9%E5%9B%BD' }, { 'n': '德国', 'v': '%E5%BE%B7%E5%9B%BD' }, { 'n': '泰国', 'v': '%E6%B3%B0%E5%9B%BD' }, { 'n': '印度', 'v': '%E5%8D%B0%E5%BA%A6' }, { 'n': '其他', 'v': '%E5%85%B6%E4%BB%96' }] },
            { 'key': 'year', 'name': '年代', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '2026', 'v': '2026' }, { 'n': '2025', 'v': '2025' }, { 'n': '2024', 'v': '2024' }, { 'n': '2023', 'v': '2023' }, { 'n': '2022', 'v': '2022' }, { 'n': '2021', 'v': '2021' }, { 'n': '2020', 'v': '2020' }, { 'n': '2019', 'v': '2019' }, { 'n': '2018', 'v': '2018' }, { 'n': '2017', 'v': '2017' }, { 'n': '2016', 'v': '2016' }, { 'n': '2015', 'v': '2015' }, { 'n': '2014', 'v': '2014' }, { 'n': '2013', 'v': '2013' }, { 'n': '2012', 'v': '2012' }, { 'n': '2011', 'v': '2011' }, { 'n': '2010', 'v': '2010' }] },
            { 'key': 'by', 'name': '排序', 'value': [{ 'n': '最新', 'v': 'time' }, { 'n': '最热', 'v': 'hits' }, { 'n': '评分', 'v': 'score' }] }
        ],
        '5': [
            { 'key': 'cls', 'name': '类型', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '女频恋爱', 'v': '%E5%A5%B3%E9%A2%91%E6%81%8B%E7%88%B1' }, { 'n': '反转爽', 'v': '%E5%8F%8D%E8%BD%AC%E7%88%BD' }, { 'n': '脑洞悬疑', 'v': '%E8%84%91%E6%B4%9E%E6%82%AC%E7%96%91' }, { 'n': '年代穿越', 'v': '%E5%B9%B4%E4%BB%A3%E7%A9%BF%E8%B6%8A' }, { 'n': '古装仙侠', 'v': '%E5%8F%A4%E8%A3%85%E4%BB%99%E4%BE%A0' }, { 'n': '现代都市', 'v': '%E7%8E%B0%E4%BB%A3%E9%83%BD%E5%B8%82' }] },
            { 'key': 'year', 'name': '年代', 'value': [{ 'n': '全部', 'v': '' }, { 'n': '2026', 'v': '2026' }, { 'n': '2025', 'v': '2025' }, { 'n': '2024', 'v': '2024' }, { 'n': '2023', 'v': '2023' }, { 'n': '2022', 'v': '2022' }, { 'n': '2021', 'v': '2021' }, { 'n': '2020', 'v': '2020' }, { 'n': '2019', 'v': '2019' }, { 'n': '2018', 'v': '2018' }, { 'n': '2017', 'v': '2017' }, { 'n': '2016', 'v': '2016' }, { 'n': '2015', 'v': '2015' }, { 'n': '2014', 'v': '2014' }, { 'n': '2013', 'v': '2013' }, { 'n': '2012', 'v': '2012' }, { 'n': '2011', 'v': '2011' }, { 'n': '2010', 'v': '2010' }] },
            { 'key': 'by', 'name': '排序', 'value': [{ 'n': '最新', 'v': 'time' }, { 'n': '最热', 'v': 'hits' }, { 'n': '评分', 'v': 'score' }] }
        ]
    },
    searchUrl: '/igoso/-------------.html?wd=**&page=fypage',
    searchable: 2,
    quickSearch: 0,
    headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
        'Referer': 'https://www.hebeigoogle.com/',
        'Accept-Language': 'zh-CN,zh;q=0.9'
    },
    timeout: 8000,
    class_name: '电影&电视剧&综艺&动漫&短剧',
    class_url: '1&2&3&4&5',
    play_parse: true,
    // 必须给空数组，否则引擎会把 lazy 返回的 parse:0 覆盖成 parse:1
    play_json: [],
    sniffer: 0,
    limit: 6,
    // 首页推荐直接复用一级解析逻辑（首页列表结构与分类页一致）
    '推荐': '*',
    '一级': `js:
var __h = request(input);
function __fix(u){u=(u||'').trim();if(!u){return '';}if(u.indexOf('//')===0){return 'https:'+u;}if(u.charAt(0)==='/'){return rule.host+u;}if(/^https?:/.test(u)){return u;}return rule.host+'/'+u;}
function __txt(s){return (s||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#0*39;/g,"'").replace(/\\s+/g,' ').trim();}
var __list=[];var __ids={};var __re=/<li[^>]*class="[^"]*dx-vod[^"]*"[^>]*>[\\s\\S]*?<\\/li>/g;var __m;
while((__m=__re.exec(__h))){var __b=__m[0];var __lm=__b.match(/href="([^"]*\\/igojs\\/([0-9]+)\\.html)"/);if(!__lm){continue;}var __id=__lm[2];if(__ids[__id]){continue;}var __nm=__b.match(/class="[^"]*cover-area[^"]*"[^>]*title="([^"]*)"/)||__b.match(/<h5[^>]*class="[^"]*title[^"]*"[^>]*>([\\s\\S]*?)<\\/h5>/);var __name=__nm?__txt(__nm[1]):'';if(!__name){continue;}var __pm=__b.match(/data-original="([^"]+)"/)||__b.match(/<img[^>]*src="([^"]+)"/);var __pic=__pm?__fix(__pm[1]):'';var __rm=__b.match(/class="[^"]*vod_remarks[^"]*"[^>]*>([\\s\\S]*?)<\\/span>/);var __remarks=__rm?__txt(__rm[1]):'';__ids[__id]=1;__list.push({vod_id:__fix(__lm[1]),vod_name:__name,vod_pic:__pic,vod_remarks:__remarks,vod_content:''});}
VODS=__list;
`,
    '搜索': `js:
var __h = request(rule.host + '/igoso/-------------.html?wd=' + encodeURIComponent(KEY) + '&page=' + (MY_PAGE || 1));
function __fix(u){u=(u||'').trim();if(!u){return '';}if(u.indexOf('//')===0){return 'https:'+u;}if(u.charAt(0)==='/'){return rule.host+u;}if(/^https?:/.test(u)){return u;}return rule.host+'/'+u;}
function __txt(s){return (s||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#0*39;/g,"'").replace(/\\s+/g,' ').trim();}
var __list=[];var __ids={};var __re=/<li[^>]*class="[^"]*dx-vod[^"]*"[^>]*>[\\s\\S]*?<\\/li>/g;var __m;
while((__m=__re.exec(__h))){var __b=__m[0];var __lm=__b.match(/href="([^"]*\\/igojs\\/([0-9]+)\\.html)"/);if(!__lm){continue;}var __id=__lm[2];if(__ids[__id]){continue;}var __nm=__b.match(/class="[^"]*cover-area[^"]*"[^>]*title="([^"]*)"/)||__b.match(/<h5[^>]*class="[^"]*title[^"]*"[^>]*>([\\s\\S]*?)<\\/h5>/);var __name=__nm?__txt(__nm[1]):'';if(!__name){continue;}var __pm=__b.match(/data-original="([^"]+)"/)||__b.match(/<img[^>]*src="([^"]+)"/);var __pic=__pm?__fix(__pm[1]):'';var __rm=__b.match(/class="[^"]*vod_remarks[^"]*"[^>]*>([\\s\\S]*?)<\\/span>/);var __remarks=__rm?__txt(__rm[1]):'';__ids[__id]=1;__list.push({vod_id:__fix(__lm[1]),vod_name:__name,vod_pic:__pic,vod_remarks:__remarks,vod_content:''});}
VODS=__list;
`,
    '二级': `js:
var __h = request(input);
function __fix(u){u=(u||'').trim();if(!u){return '';}if(u.indexOf('//')===0){return 'https:'+u;}if(u.charAt(0)==='/'){return rule.host+u;}if(/^https?:/.test(u)){return u;}return rule.host+'/'+u;}
function __txt(s){return (s||'').replace(/<[^>]*>/g,' ').replace(/&nbsp;/g,' ').replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&#0*39;/g,"'").replace(/\\s+/g,' ').trim();}
function __info(label){var __ps=__h.split('<div class="info-items">');for(var __i=1;__i<__ps.length;__i++){var __seg=__ps[__i];var __le=__seg.indexOf('</label>');if(__le<0){continue;}var __lb=__seg.lastIndexOf('<label',__le);if(__lb<0){continue;}if(__seg.slice(__lb,__le).indexOf(label)<0){continue;}var __rest=__seg.slice(__le+8);var __end=__rest.indexOf('</div>');if(__end>=0){__rest=__rest.slice(0,__end);}var __vals=[];var __are=/<a[^>]*>([\\s\\S]*?)<\\/a>/g;var __am;while((__am=__are.exec(__rest))){var __v=__txt(__am[1]);if(__v){__vals.push(__v);}}if(__vals.length){return __vals.join('/');}return __txt(__rest);}return '';}
var __idm=input.match(/\\/igojs\\/([0-9]+)\\.html/)||input.match(/([0-9]+)/);
var __vid=__idm?__idm[1]:'';
var __name='';
var __og=__h.match(/<meta[^>]*property="og:title"[^>]*content="([^"]*)"/);
if(__og){var __nm=__og[1].match(/《([^》]+)》/);__name=__nm?__nm[1]:__txt(__og[1]);}
if(!__name){var __h1=__h.match(/<h1[^>]*>([\\s\\S]*?)<\\/h1>/);if(__h1){__name=__txt(__h1[1].split('<span')[0]);}}
var __pim=__h.match(/<meta[^>]*property="og:image"[^>]*content="([^"]*)"/);
var __pic=__pim?__fix(__pim[1]):'';
var __dm=__h.match(/<div class="vod_content">([\\s\\S]*?)<\\/div>/);
var __desc=__dm?__txt(__dm[1]):'';
if(!__desc){var __md=__h.match(/<meta[^>]*name="description"[^>]*content="([^"]*)"/);__desc=__md?__txt(__md[1]):'';}
var __vm=__h.match(/class="video-tag-icon"[^>]*>([\\s\\S]*?)<\\/a>/);
var __vtype=__vm?__txt(__vm[1]):'';
var __ym=__h.match(/\\/igosw\\/[0-9]+-{11}([0-9]{4})\\.html/);
var __year=__ym?__ym[1]:'';
var __actor=__info('主演');
var __director=__info('导演');
var __area=__info('制片国家');
var __remarks=__info('状态');
var __srcs=[];var __urls=[];
var __tb='';var __ts=__h.indexOf('id="detailPlayNumTab"');
if(__ts>=0){var __te=__h.indexOf('id="detailTabContainer"',__ts);__tb=__te>__ts?__h.slice(__ts,__te):__h.slice(__ts,__ts+6000);}
var __tabs=[];var __tre=/<a[^>]*data-id="([^"]+)"[^>]*>([\\s\\S]*?)<\\/a>/g;var __tm;
while((__tm=__tre.exec(__tb))){var __tn=__txt(__tm[2]);if(__tn){__tabs.push({id:__tm[1],name:__tn});}}
for(var __ti=0;__ti<__tabs.length;__ti++){var __did=__tabs[__ti].id;var __dvm=new RegExp('<div[^>]*id="'+__did+'"[^>]*>').exec(__h);if(!__dvm){continue;}var __dp=__dvm.index+__dvm[0].length;var __de=__h.indexOf('</div>',__dp);if(__de<0){__de=Math.min(__h.length,__dp+30000);}var __blk=__h.slice(__dp,__de);var __eps=[];var __are2=/<a[^>]*href="([^"]+)"[^>]*>([\\s\\S]*?)<\\/a>/g;var __am2;while((__am2=__are2.exec(__blk))){if(__am2[1].indexOf('/igokj/')<0){continue;}var __ep=__txt(__am2[2])||'播放';__eps.push(__ep+'$'+__fix(__am2[1]));}if(__eps.length){__srcs.push(__tabs[__ti].name);__urls.push(__eps.join('#'));}}
if(!__srcs.length){var __eps2=[];var __are3=/<a[^>]*href="([^"]+)"[^>]*>([\\s\\S]*?)<\\/a>/g;var __am3;while((__am3=__are3.exec(__h))){if(__am3[1].indexOf('/igokj/')<0){continue;}var __ep3=__txt(__am3[2])||'播放';__eps2.push(__ep3+'$'+__fix(__am3[1]));}if(__eps2.length){__srcs.push('在线播放');__urls.push(__eps2.join('#'));}}
VOD={vod_id:__vid,vod_name:__name,vod_pic:__pic,type_name:__vtype,vod_year:__year,vod_area:__area,vod_remarks:__remarks,vod_actor:__actor,vod_director:__director,vod_content:__desc,vod_play_from:__srcs.join('$$$'),vod_play_url:__urls.join('$$$')};
`,
    lazy: `js:
var __p = '';
var __direct = input.split('?')[0];
if (/(m3u8|mp4|flv|avi|mkv|mov)$/i.test(__direct)) {
    __p = input;
} else {
    var __h = request(input);
    var __i = __h.indexOf('player_aaaa');
    if (__i >= 0) {
        var __s = __h.indexOf('{', __i);
        var __e = __h.indexOf('</script>', __s);
        if (__s >= 0 && __e > __s) {
            var __j = __h.slice(__s, __e);
            var __le = __j.lastIndexOf('}');
            if (__le >= 0) { __j = __j.slice(0, __le + 1); }
            try {
                var __d = JSON.parse(__j);
                __p = __d.url || '';
            } catch (__e2) { __p = ''; }
        }
    }
    if (!__p) {
        var __u = __h.indexOf('"url":"');
        if (__u >= 0) {
            var __st = __u + 7;
            var __en = __h.indexOf('"', __st);
            if (__en > __st) { __p = __h.slice(__st, __en); }
        }
    }
    if (__p) {
        try { __p = decodeURIComponent(__p); } catch (__e3) {}
        __p = __p.split(String.fromCharCode(92) + '/').join('/');
    }
    if (!__p) { __p = input; }
}
input = {parse: 0, jx: 0, url: __p, header: rule.headers};
`
};
