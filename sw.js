/**
 * 自动引入模板，在原有 sw-precache 插件默认模板基础上做的二次开发
 *
 * 因为是自定导入的模板，项目一旦生成，不支持随 sw-precache 的版本自动升级。
 * 可以到 Lavas 官网下载 basic 模板内获取最新模板进行替换
 *
 */

/* eslint-disable */

'use strict';

var precacheConfig = [["/Ajax技术-前后端交互/index.html","02f2d96f96c5cf02acadfd93d61ad37a"],["/CTF-CRYPTO-密码学/index.html","e3507a9817f1b6028fc641cabf6e0be4"],["/CTF-MISC杂项/1.png","f806e5a03bf4b1f3e094e911a33c1718"],["/CTF-MISC杂项/10.png","02b9a37a926c34af8ac79b5f05f58a0a"],["/CTF-MISC杂项/11.png","632743aa25dd12abd402b9cbd07922db"],["/CTF-MISC杂项/12.png","f234877bfb7b8c589922442b3ac34230"],["/CTF-MISC杂项/13.png","409afcfab151d464fc9b0f72fba0a024"],["/CTF-MISC杂项/14.png","1d5586234c96048e17ad23833d85351e"],["/CTF-MISC杂项/15.png","ff22ca281a23f0269d05057ff6c2ecf5"],["/CTF-MISC杂项/16.png","0e75817718fbec22671ca7640d0d14bf"],["/CTF-MISC杂项/17.png","ce8576c8a1a71aa4ccc3bb88fc297b01"],["/CTF-MISC杂项/18.png","8567a521a781fa53ef1b8e59910a73c8"],["/CTF-MISC杂项/19.png","0dcd88318e0112a722be0d39a25d39ff"],["/CTF-MISC杂项/2.png","7bff1e33ee38aca7bbefd9d7e42f44c1"],["/CTF-MISC杂项/20.png","bc3aa2163c7575ff07257de1f24d56c4"],["/CTF-MISC杂项/21.png","1f71f461f3633cd57c6269411fe29be7"],["/CTF-MISC杂项/22.png","0bcffbc294aacf22f3391d41704bcc0c"],["/CTF-MISC杂项/23.png","29a636d1b023f6b46992c6cc30eb2dfa"],["/CTF-MISC杂项/24.png","f464a729d128f9d3a51c86853bbad6a2"],["/CTF-MISC杂项/25.png","5e6cc7ef1f56c93e6f9f8f52f9b816b8"],["/CTF-MISC杂项/26.png","828502176f804a0a06d9f582ea27b88e"],["/CTF-MISC杂项/27.png","4ad45dfd523d5423e1ffd435cd9d4e53"],["/CTF-MISC杂项/28.png","48c72736ede7f65dedf9f0255dcb829a"],["/CTF-MISC杂项/29.png","f4d70c2c005d93c00ca766f81bbea860"],["/CTF-MISC杂项/3.png","ec90b5ba44f203bff174b672c2a0bf02"],["/CTF-MISC杂项/30.png","4ed384e21a1f139a9b73cee1f6fef0b0"],["/CTF-MISC杂项/31.png","bad547262c9cc4ed8d9ad247ee9fb1e7"],["/CTF-MISC杂项/32.png","53049f32ae330f9acf8fd77a6df1afb0"],["/CTF-MISC杂项/33.png","d358f43cfdc13f8d4a317e44d4fcf886"],["/CTF-MISC杂项/34.png","4010e0abeb962759213178015ee9e9d2"],["/CTF-MISC杂项/4.png","ecb05a3101ac2d78e894be7caa66aea7"],["/CTF-MISC杂项/5.png","7328b242197e1f9bc36b7f9c612a6926"],["/CTF-MISC杂项/6.png","89da246e43ebbfdab47811875bccd2ae"],["/CTF-MISC杂项/7.png","551ef643af504f9d22fda0085c200706"],["/CTF-MISC杂项/8.png","e669c8a27a2bb300202df722b8e9354b"],["/CTF-MISC杂项/9.png","44a9b3d8245ad8bea494519e99142e39"],["/CTF-MISC杂项/Mouse_Key2.png","ec4bb6b1d4e0883f3b788e859cc4675b"],["/CTF-MISC杂项/Mouse_key.png","13262224ee9602080f63e2be93bf8b15"],["/CTF-MISC杂项/aaaaa.png","d0f7ca3aea208c2fff412551c1bbf1d4"],["/CTF-MISC杂项/image-20251024234718310.png","0fdf1d449829730d927b131684297948"],["/CTF-MISC杂项/image-20251128215529315.png","0cc02a6704d92066e94a5cdc7ae60b56"],["/CTF-MISC杂项/image-20251128215627441.png","03abc1b6bfd76a9a20f9db025418ad8c"],["/CTF-MISC杂项/image-20251128215714901.png","bc369487e010b2137be55fa61d2d48b2"],["/CTF-MISC杂项/index.html","d3c0f4569581af001e25c62641887dd3"],["/CTF-PHP代码审计/index.html","629bebf64a02fb849368bfc88d7fec7c"],["/ClickJacking点击劫持漏洞/image-20260616224705167.png","a042951d590531cd8e0445db55519b7f"],["/ClickJacking点击劫持漏洞/image-20260616224902244.png","75a62d170ce380632814bcb20a984615"],["/ClickJacking点击劫持漏洞/image-20260616225012570.png","31bc81847e90f228911c409622e956a2"],["/ClickJacking点击劫持漏洞/index.html","07df8c0e48a8c2648e9e5c71352c8314"],["/JSONP-漏洞/index.html","7e315eb16911b87d03a13e9f6e722069"],["/Mysql增删改查基础/index.html","9c4c564fa82996714a7c4173af042122"],["/PHP代码审计-反序列化漏洞/index.html","46f67ceea912d33963583cf95dcc2c3a"],["/PHP反序列化-WriteUp/image-20250913223337798.png","1cdbd2d37cea82516833330c012d6c24"],["/PHP反序列化-WriteUp/image-20250913223801807.png","5c3a0ebb7aae4052ab0a09e6018615c3"],["/PHP反序列化-WriteUp/image-20250913224910091.png","5d6a6137590253013c93816a6db04c2a"],["/PHP反序列化-WriteUp/image-20250913225143367.png","3eadb6bd8797c41b1c7ba072d4451f46"],["/PHP反序列化-WriteUp/image-20250913230645311.png","f34792f0dab9d442c29d9511d13a6d7e"],["/PHP反序列化-WriteUp/index.html","260529b781d0da8eda4d0abf244fefb9"],["/PHP文件包含-伪协议/image-20251113224557980.png","a22b8f031066c5584eb7fe168bc0cd70"],["/PHP文件包含-伪协议/image-20251113225021349.png","8ba9c55b3a539ca090622243d4cb33f2"],["/PHP文件包含-伪协议/image-20251113225132654.png","3e31e75689f94dd217bdda7c2df6c0ae"],["/PHP文件包含-伪协议/index.html","9bbda9773f95271f13ae07a0c435358b"],["/PWN-基础（保护机制）/image-20260525134338543.png","45476b2bac507003a32ec7941f030a27"],["/PWN-基础（保护机制）/index.html","272166c70d24eb23f4717f37917a5a0d"],["/PWN-基础（汇编基础）/image-20260524213314763.png","411abb39593e7ca311c82c60e95a137c"],["/PWN-基础（汇编基础）/image-20260524213616895.png","ffe1dc40c52f8d47b178009ec9d22609"],["/PWN-基础（汇编基础）/image-20260524213920721.png","4844bf1c1c998f2b964edf7d3a9684af"],["/PWN-基础（汇编基础）/image-20260524214202966.png","55dab69243eba7161088a8f47d53517f"],["/PWN-基础（汇编基础）/index.html","c44085f9e70d9d9fd48b157072c3cf1f"],["/PWN-栈溢出/image-20251005163822224.png","9b8662a70853871c6ffef55924fb3066"],["/PWN-栈溢出/image-20251008093049662.png","f1fc8f201c0cb64dd00e9e266b7efb0c"],["/PWN-栈溢出/image-20251008100208940.png","e776a154d10f5b4dd799283375db7cc8"],["/PWN-栈溢出/image-20251008100722937.png","e5fa386dcdd0d3c90f18f3e8bd23f5c7"],["/PWN-栈溢出/image-20251008101019692.png","72ed0bf1cc7926204acac6bd2530f7dc"],["/PWN-栈溢出/image-20251008101202454.png","49a6f1a4b138e76fd1112b93ece2598d"],["/PWN-栈溢出/image-20251008101221201.png","f71d75cf87f41427f2f8181b5ff6b5e8"],["/PWN-栈溢出/image-20251013182957343.png","684880d9280a94a08ec1fc29122b1e17"],["/PWN-栈溢出/image-20251013183541427.png","f982fa48567f01aa7e3c07a7b0e1a31d"],["/PWN-栈溢出/image-20251013194932319.png","f45b1111cc006b8dcb8755b34f334901"],["/PWN-栈溢出/image-20251013194950560.png","f45b1111cc006b8dcb8755b34f334901"],["/PWN-栈溢出/image-20251013195047001.png","83bb7639aacfbf1affb9d157177e959c"],["/PWN-栈溢出/image-20251013195802033.png","24234b9d15e7cc38f5cee95fd8b4261b"],["/PWN-栈溢出/image-20251013200151394.png","8e73a7340e69e7beceacafe33f3b1e6f"],["/PWN-栈溢出/image-20251013200743468.png","28a15d4d08e6f3a84adfea5e7f97652d"],["/PWN-栈溢出/image-20251013201019052.png","c20b37eabae0c7091de842217d2b2c21"],["/PWN-栈溢出/image-20251013201509913.png","7653bb422f3af47ffc63508729e23f26"],["/PWN-栈溢出/index.html","f158ab2b6aa90c0ccb1b51693f032b31"],["/Python-Django开发/index.html","25e038f976194ead8117ddd057df7605"],["/Python-PyMySQL/index.html","102a794d0b03b5443f3a7d0a02bcbc03"],["/Python-列表、元组、字典、集合/index.html","36d0567820ba249fc6d5ddb55dd8f893"],["/Python创建env虚拟环境/index.html","7021b3cddab2ce312cc2e03f9a33ad40"],["/Python开发-Flask框架/index.html","8a25ef0c9c8403ac7e107291fc40ca2e"],["/SSTI模板注入漏洞/image-20250813160700465.png","a6e6155ac3773761d798b853d3d1318f"],["/SSTI模板注入漏洞/image-20250813163526166.png","a632625ec80f5f8dd09f4491d8e66f62"],["/SSTI模板注入漏洞/image-20250813163534878.png","a632625ec80f5f8dd09f4491d8e66f62"],["/SSTI模板注入漏洞/index.html","aec8fcda3538d3689a6dc12d23dbd445"],["/STL库（一）-Vector/index.html","dac75e1df0f7a7739ff8873993f6ffbb"],["/STL库（二）-Pair-x-y/index.html","0412b1817bc092831b5e775ed1a30773"],["/Sqli-Labs-通关文档/image-20251110210410763.png","13f57f13622646b539bdae96ee56f580"],["/Sqli-Labs-通关文档/image-20251110210422709.png","8450f039c68987ff6636ae0032fca8a6"],["/Sqli-Labs-通关文档/index.html","fa0327acfa5cbcb6eeb17d07e7e3a9c5"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520170501142.png","2f854832384ef3de67df83f0b615c8ba"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520172214221.png","0134310ccccb31acc355357bcb4d3cbf"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520172437597.png","bb8acaeef44d80d29c025e0edaa3e228"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520173024232.png","50b9d92dcaee02d1bf6e605bceb924b1"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520173041428.png","e5eaab23acb858f0757e03fa8de06191"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520173300052.png","d656d4c3baf2aaa3a85c6ff000dceb6c"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520175936641.png","94ce09fdc10685fb672b3434ce88f22a"],["/ThinkPHP-5-RCE-漏洞复现/index.html","7ccff7dc380efe7d835b8345e77f8163"],["/Vulfocus-靶场记录（一）/index.html","8330f519b4ffb5f687186221e5404e82"],["/Web安全-信息收集/image-20240903184446288.png","bc4300b13c15c832ec9d449714c51a17"],["/Web安全-信息收集/index.html","65bee6d94d740d00b10e3544751d119c"],["/XSS-labs通关文档/index.html","b80b54f238283a5690ff14bd0703aac4"],["/XXE-外部实体注入/image-20261006100819893.png","bc50b22860e5d47f32fc8c5024dfec3e"],["/XXE-外部实体注入/image-20261006100922119.png","74a2c55b129566cb7adccdfb9e5f4e4f"],["/XXE-外部实体注入/image-20261006101319500.png","c421f6a8fabb9c923667b24aeda31de7"],["/XXE-外部实体注入/index.html","2b7a28d23dfb433b9b2c79408441421a"],["/archives/2024/09/index.html","7e7f5e3d80c984ae5768cd739bb8a07d"],["/archives/2024/index.html","8bb4262fcda0b57db9374bdd71a672ee"],["/archives/2025/06/index.html","540351c9b4853d244a55b4930292062c"],["/archives/2025/07/index.html","aa87b6d0b348046b43356b985eca918e"],["/archives/2025/08/index.html","7f6e388c0318ded635c6ad03f35c547b"],["/archives/2025/09/index.html","b0b5d8c099e0f7586b06ba07d39e7b14"],["/archives/2025/11/index.html","e19548ab211dfcc2984bfc310578157b"],["/archives/2025/index.html","14e91d482b21be72ab1d5d6bf388ffb2"],["/archives/2025/page/2/index.html","979c17d64159600cee67fc5e6df1830f"],["/archives/2026/01/index.html","d6479a7f4b40b7f9e1d11c8c59190e18"],["/archives/2026/03/index.html","6603acee5ee9bbb8fc86c50f1e484760"],["/archives/2026/05/index.html","58689c403106a9df35a209cdab91abc9"],["/archives/2026/06/index.html","8a2182ad4ea8d25ab835b9984ab4aae0"],["/archives/2026/10/index.html","fa122304d964a0ba9fb5257b8d70bb45"],["/archives/2026/index.html","ec1960b8a669d9617a7dabe9270ed6f4"],["/archives/index.html","5bd98bccf3bedc8c8c949ecced875b0b"],["/archives/page/2/index.html","3e8df46f22a25560c9b465ab4bb1a526"],["/archives/page/3/index.html","66066188ff37466b50fb1aaf7176f565"],["/archives/page/4/index.html","af60c6585a6547e967dbd5e335545f08"],["/categories/CTF/index.html","c1218af2d9403f492dcc296af70488a2"],["/categories/WriteUp/index.html","fd5810ee5f031b20c0bb2fd518490030"],["/categories/web安全/index.html","780b17d6d13f668ae6c724ad83999fa3"],["/categories/二进制安全/index.html","2327e4d7caf98db77a124e797681dbec"],["/categories/开发/index.html","5468a79f9222706a8d71c214b30c4ca8"],["/categories/网络安全/index.html","bea8632ed873a1ad97e2b21cf18b695c"],["/css/custom.css","c7aaf2ee32e6641c2921ed525e9be2ab"],["/css/index.css","ba1a5a9c7ebd1dcc17ea610c0117e109"],["/css/var.css","d41d8cd98f00b204e9800998ecf8427e"],["/img/404.jpg","4ef3cfb882b6dd4128da4c8745e9a507"],["/img/background.jpg","85fab20c7aa052399443ebf0d2bdd359"],["/img/butterfly-icon.png","28fa72a4d9b2feea4bb643a12facb7fb"],["/img/error-page.png","7ade9a88a5ced2c311e69b0b16680591"],["/img/friend_404.gif","68af0be9d22722e74665ef44dd532ba8"],["/index.html","f08e9b629e4ec1902ced28c78ebed087"],["/js/main.js","70b371aa687f9f215307708e2be3b40b"],["/js/search/algolia.js","38ba933259fa492cfd77591154998f79"],["/js/search/local-search.js","80cde620f5aecac80116dbeb5dd2ad72"],["/js/tw_cn.js","3a9bec9d22b926d2f58ee4b62db61e79"],["/js/utils.js","2a0c9b547592c25e70b60f8bf86b5fa8"],["/page/2/index.html","b6e7707ab08f180feca9ffb69ed03231"],["/page/3/index.html","844910552eee593f7ca08f390c4d53e9"],["/page/4/index.html","f8c98452ef0208963defd0f99659057d"],["/sw-register.js","376acf381e76d780a36e1efddb8bad06"],["/tags/C/index.html","abad6b98b84b2f413d05ccc92b366847"],["/tags/CTF/index.html","3d1a6f2483796b2a5cad1f7fc49ab004"],["/tags/Django/index.html","3c406a3def0e7c8d8c9285d4a909a5f9"],["/tags/Flask/index.html","0c788584aa032a0ea9ec485ebe528af3"],["/tags/MISC/index.html","e25eb057987667cd0d5fc98e91cec762"],["/tags/Mysql/index.html","a3dce8603783c655ba5ecf8c4a2632b5"],["/tags/PHP/index.html","c5467f6cc0e6980147fdd68c833106fe"],["/tags/SQL注入/index.html","0fcf2ec238f5fe0a1e8d64ee2a693454"],["/tags/STL/index.html","f4d00566dcb8c7acb27de077e26ecb43"],["/tags/WriteUp/index.html","6f068f385702ed2ba9a8768d94a2dc3e"],["/tags/XXE/index.html","489e9cdd85b7042d3b03ea428dccb79f"],["/tags/jsonp/index.html","19702ec57b865bd9e376f188d91ef2dd"],["/tags/pwn/index.html","84692b66d7e1241d20d0863391378495"],["/tags/python/index.html","3e6c2cf8ba25e7faeef816214ad8b9d7"],["/tags/ssti/index.html","7ddece85ddb66681a26b5ccba23407cb"],["/tags/vue/index.html","40bcd8c85d75af1fcf57ca11d34a9705"],["/tags/web/index.html","5e41cf41c186039aa578d6dd8e446611"],["/tags/web安全/index.html","fc95738635a7c596c412a235d2addf7f"],["/tags/xss/index.html","3ac21bae6922d966c6cf49a22618273f"],["/tags/代码审计/index.html","0716cd2e1d1e0932d6afafce9c557c05"],["/tags/前端/index.html","9a2a2749606a75d6a070bfb27f3f80e3"],["/tags/反序列化/index.html","73c5f9537c015f1d5d54ff9e3b9099e5"],["/tags/同源策略/index.html","a66a02688ec9a9782bea7a8f5f2fe76d"],["/tags/命令执行/index.html","90f80fa60d34b70a646405f0bf445e31"],["/tags/密码学/index.html","f53db70b456b8e62bfeb84154e49f0c9"],["/tags/开发/index.html","59616c8681058c72d67005853795bd9b"],["/tags/数据结构/index.html","18893207e65e2e1dbbddbd50c75b146e"],["/tags/漏洞复现/index.html","e239c1dd8595bd394e27daf2fe0b5dd5"],["/tags/算法/index.html","6f038735f4c8e9a32f6d4df4802441cf"],["/tags/网络安全/index.html","a1e57cb088461d082d8d2fa7461031a3"],["/tags/靶场/index.html","1abb3a060526d29eaa940fcc471d2775"],["/vulfocus-命令执行漏洞WP/index.html","8a9d010d3d565b076566d5ddacd23112"],["/前端开发-CSS层叠样式表/index.html","5d1337f88ab560e5906a888072297554"],["/前端开发-VUE/index.html","63b360ce2a09693ce3aeb63fd3dea1e2"],["/同源策略/index.html","1d0fec7afec34363a72f2bc3de47999f"],["/命令执行WAF绕过/index.html","1ec785787dee461e4e678d3a7d13a561"],["/跨站请求伪造-CSRF/index.html","c8f166f0a6161a526d96db66f7d22928"]];
var cacheName = 'sw-precache-v3--' + (self.registration ? self.registration.scope : '');
var firstRegister = 1; // 默认1是首次安装SW， 0是SW更新


var ignoreUrlParametersMatching = [/^utm_/];


var addDirectoryIndex = function (originalUrl, index) {
    var url = new URL(originalUrl);
    if (url.pathname.slice(-1) === '/') {
        url.pathname += index;
    }
    return url.toString();
};

var cleanResponse = function (originalResponse) {
    // 如果没有重定向响应，不需干啥
    if (!originalResponse.redirected) {
        return Promise.resolve(originalResponse);
    }

    // Firefox 50 及以下不知处 Response.body 流, 所以我们需要读取整个body以blob形式返回。
    var bodyPromise = 'body' in originalResponse ?
        Promise.resolve(originalResponse.body) :
        originalResponse.blob();

    return bodyPromise.then(function (body) {
        // new Response() 可同时支持 stream or Blob.
        return new Response(body, {
            headers: originalResponse.headers,
            status: originalResponse.status,
            statusText: originalResponse.statusText
        });
    });
};

var createCacheKey = function (originalUrl, paramName, paramValue,
    dontCacheBustUrlsMatching) {

    // 创建一个新的URL对象，避免影响原始URL
    var url = new URL(originalUrl);

    // 如果 dontCacheBustUrlsMatching 值没有设置，或是没有匹配到，将值拼接到url.serach后
    if (!dontCacheBustUrlsMatching ||
        !(url.pathname.match(dontCacheBustUrlsMatching))) {
        url.search += (url.search ? '&' : '') +
            encodeURIComponent(paramName) + '=' + encodeURIComponent(paramValue);
    }

    return url.toString();
};

var isPathWhitelisted = function (whitelist, absoluteUrlString) {
    // 如果 whitelist 是空数组，则认为全部都在白名单内
    if (whitelist.length === 0) {
        return true;
    }

    // 否则逐个匹配正则匹配并返回
    var path = (new URL(absoluteUrlString)).pathname;
    return whitelist.some(function (whitelistedPathRegex) {
        return path.match(whitelistedPathRegex);
    });
};

var stripIgnoredUrlParameters = function (originalUrl,
    ignoreUrlParametersMatching) {
    var url = new URL(originalUrl);
    // 移除 hash; 查看 https://github.com/GoogleChrome/sw-precache/issues/290
    url.hash = '';

    url.search = url.search.slice(1) // 是否包含 '?'
        .split('&') // 分割成数组 'key=value' 的形式
        .map(function (kv) {
            return kv.split('='); // 分割每个 'key=value' 字符串成 [key, value] 形式
        })
        .filter(function (kv) {
            return ignoreUrlParametersMatching.every(function (ignoredRegex) {
                return !ignoredRegex.test(kv[0]); // 如果 key 没有匹配到任何忽略参数正则，就 Return true
            });
        })
        .map(function (kv) {
            return kv.join('='); // 重新把 [key, value] 格式转换为 'key=value' 字符串
        })
        .join('&'); // 将所有参数 'key=value' 以 '&' 拼接

    return url.toString();
};


var addDirectoryIndex = function (originalUrl, index) {
    var url = new URL(originalUrl);
    if (url.pathname.slice(-1) === '/') {
        url.pathname += index;
    }
    return url.toString();
};

var hashParamName = '_sw-precache';
var urlsToCacheKeys = new Map(
    precacheConfig.map(function (item) {
        var relativeUrl = item[0];
        var hash = item[1];
        var absoluteUrl = new URL(relativeUrl, self.location);
        var cacheKey = createCacheKey(absoluteUrl, hashParamName, hash, false);
        return [absoluteUrl.toString(), cacheKey];
    })
);

function setOfCachedUrls(cache) {
    return cache.keys().then(function (requests) {
        // 如果原cacheName中没有缓存任何收，就默认是首次安装，否则认为是SW更新
        if (requests && requests.length > 0) {
            firstRegister = 0; // SW更新
        }
        return requests.map(function (request) {
            return request.url;
        });
    }).then(function (urls) {
        return new Set(urls);
    });
}

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(cacheName).then(function (cache) {
            return setOfCachedUrls(cache).then(function (cachedUrls) {
                return Promise.all(
                    Array.from(urlsToCacheKeys.values()).map(function (cacheKey) {
                        // 如果缓存中没有匹配到cacheKey，添加进去
                        if (!cachedUrls.has(cacheKey)) {
                            var request = new Request(cacheKey, { credentials: 'same-origin' });
                            return fetch(request).then(function (response) {
                                // 只要返回200才能继续，否则直接抛错
                                if (!response.ok) {
                                    throw new Error('Request for ' + cacheKey + ' returned a ' +
                                        'response with status ' + response.status);
                                }

                                return cleanResponse(response).then(function (responseToCache) {
                                    return cache.put(cacheKey, responseToCache);
                                });
                            });
                        }
                    })
                );
            });
        })
            .then(function () {
            
            // 强制 SW 状态 installing -> activate
            return self.skipWaiting();
            
        })
    );
});

self.addEventListener('activate', function (event) {
    var setOfExpectedUrls = new Set(urlsToCacheKeys.values());

    event.waitUntil(
        caches.open(cacheName).then(function (cache) {
            return cache.keys().then(function (existingRequests) {
                return Promise.all(
                    existingRequests.map(function (existingRequest) {
                        // 删除原缓存中相同键值内容
                        if (!setOfExpectedUrls.has(existingRequest.url)) {
                            return cache.delete(existingRequest);
                        }
                    })
                );
            });
        }).then(function () {
            
            return self.clients.claim();
            
        }).then(function () {
                // 如果是首次安装 SW 时, 不发送更新消息（是否是首次安装，通过指定cacheName 中是否有缓存信息判断）
                // 如果不是首次安装，则是内容有更新，需要通知页面重载更新
                if (!firstRegister) {
                    return self.clients.matchAll()
                        .then(function (clients) {
                            if (clients && clients.length) {
                                clients.forEach(function (client) {
                                    client.postMessage('sw.update');
                                })
                            }
                        })
                }
            })
    );
});



    self.addEventListener('fetch', function (event) {
        if (event.request.method === 'GET') {

            // 是否应该 event.respondWith()，需要我们逐步的判断
            // 而且也方便了后期做特殊的特殊
            var shouldRespond;


            // 首先去除已配置的忽略参数及hash
            // 查看缓存简直中是否包含该请求，包含就将shouldRespond 设为true
            var url = stripIgnoredUrlParameters(event.request.url, ignoreUrlParametersMatching);
            shouldRespond = urlsToCacheKeys.has(url);

            // 如果 shouldRespond 是 false, 我们在url后默认增加 'index.html'
            // (或者是你在配置文件中自行配置的 directoryIndex 参数值)，继续查找缓存列表
            var directoryIndex = 'index.html';
            if (!shouldRespond && directoryIndex) {
                url = addDirectoryIndex(url, directoryIndex);
                shouldRespond = urlsToCacheKeys.has(url);
            }

            // 如果 shouldRespond 仍是 false，检查是否是navigation
            // request， 如果是的话，判断是否能与 navigateFallbackWhitelist 正则列表匹配
            var navigateFallback = '';
            if (!shouldRespond &&
                navigateFallback &&
                (event.request.mode === 'navigate') &&
                isPathWhitelisted([], event.request.url)
            ) {
                url = new URL(navigateFallback, self.location).toString();
                shouldRespond = urlsToCacheKeys.has(url);
            }

            // 如果 shouldRespond 被置为 true
            // 则 event.respondWith()匹配缓存返回结果，匹配不成就直接请求.
            if (shouldRespond) {
                event.respondWith(
                    caches.open(cacheName).then(function (cache) {
                        return cache.match(urlsToCacheKeys.get(url)).then(function (response) {
                            if (response) {
                                return response;
                            }
                            throw Error('The cached response that was expected is missing.');
                        });
                    }).catch(function (e) {
                        // 如果捕获到异常错误，直接返回 fetch() 请求资源
                        console.warn('Couldn\'t serve response for "%s" from cache: %O', event.request.url, e);
                        return fetch(event.request);
                    })
                );
            }
        }
    });









/* eslint-enable */
