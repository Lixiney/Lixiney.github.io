/**
 * 自动引入模板，在原有 sw-precache 插件默认模板基础上做的二次开发
 *
 * 因为是自定导入的模板，项目一旦生成，不支持随 sw-precache 的版本自动升级。
 * 可以到 Lavas 官网下载 basic 模板内获取最新模板进行替换
 *
 */

/* eslint-disable */

'use strict';

var precacheConfig = [["/Ajax技术-前后端交互/index.html","b1421942d10a250a85f58658b2064c97"],["/CTF-CRYPTO-密码学/index.html","358fd8826be634b9aca418c6aa560c45"],["/CTF-MISC杂项/1.png","f806e5a03bf4b1f3e094e911a33c1718"],["/CTF-MISC杂项/10.png","02b9a37a926c34af8ac79b5f05f58a0a"],["/CTF-MISC杂项/11.png","632743aa25dd12abd402b9cbd07922db"],["/CTF-MISC杂项/12.png","f234877bfb7b8c589922442b3ac34230"],["/CTF-MISC杂项/13.png","409afcfab151d464fc9b0f72fba0a024"],["/CTF-MISC杂项/14.png","1d5586234c96048e17ad23833d85351e"],["/CTF-MISC杂项/15.png","ff22ca281a23f0269d05057ff6c2ecf5"],["/CTF-MISC杂项/16.png","0e75817718fbec22671ca7640d0d14bf"],["/CTF-MISC杂项/17.png","ce8576c8a1a71aa4ccc3bb88fc297b01"],["/CTF-MISC杂项/18.png","8567a521a781fa53ef1b8e59910a73c8"],["/CTF-MISC杂项/19.png","0dcd88318e0112a722be0d39a25d39ff"],["/CTF-MISC杂项/2.png","7bff1e33ee38aca7bbefd9d7e42f44c1"],["/CTF-MISC杂项/20.png","bc3aa2163c7575ff07257de1f24d56c4"],["/CTF-MISC杂项/21.png","1f71f461f3633cd57c6269411fe29be7"],["/CTF-MISC杂项/22.png","0bcffbc294aacf22f3391d41704bcc0c"],["/CTF-MISC杂项/23.png","29a636d1b023f6b46992c6cc30eb2dfa"],["/CTF-MISC杂项/24.png","f464a729d128f9d3a51c86853bbad6a2"],["/CTF-MISC杂项/25.png","5e6cc7ef1f56c93e6f9f8f52f9b816b8"],["/CTF-MISC杂项/26.png","828502176f804a0a06d9f582ea27b88e"],["/CTF-MISC杂项/27.png","4ad45dfd523d5423e1ffd435cd9d4e53"],["/CTF-MISC杂项/28.png","48c72736ede7f65dedf9f0255dcb829a"],["/CTF-MISC杂项/29.png","f4d70c2c005d93c00ca766f81bbea860"],["/CTF-MISC杂项/3.png","ec90b5ba44f203bff174b672c2a0bf02"],["/CTF-MISC杂项/30.png","4ed384e21a1f139a9b73cee1f6fef0b0"],["/CTF-MISC杂项/31.png","bad547262c9cc4ed8d9ad247ee9fb1e7"],["/CTF-MISC杂项/32.png","53049f32ae330f9acf8fd77a6df1afb0"],["/CTF-MISC杂项/33.png","d358f43cfdc13f8d4a317e44d4fcf886"],["/CTF-MISC杂项/34.png","4010e0abeb962759213178015ee9e9d2"],["/CTF-MISC杂项/4.png","ecb05a3101ac2d78e894be7caa66aea7"],["/CTF-MISC杂项/5.png","7328b242197e1f9bc36b7f9c612a6926"],["/CTF-MISC杂项/6.png","89da246e43ebbfdab47811875bccd2ae"],["/CTF-MISC杂项/7.png","551ef643af504f9d22fda0085c200706"],["/CTF-MISC杂项/8.png","e669c8a27a2bb300202df722b8e9354b"],["/CTF-MISC杂项/9.png","44a9b3d8245ad8bea494519e99142e39"],["/CTF-MISC杂项/Mouse_Key2.png","ec4bb6b1d4e0883f3b788e859cc4675b"],["/CTF-MISC杂项/Mouse_key.png","13262224ee9602080f63e2be93bf8b15"],["/CTF-MISC杂项/aaaaa.png","d0f7ca3aea208c2fff412551c1bbf1d4"],["/CTF-MISC杂项/image-20251024234718310.png","0fdf1d449829730d927b131684297948"],["/CTF-MISC杂项/image-20251128215529315.png","0cc02a6704d92066e94a5cdc7ae60b56"],["/CTF-MISC杂项/image-20251128215627441.png","03abc1b6bfd76a9a20f9db025418ad8c"],["/CTF-MISC杂项/image-20251128215714901.png","bc369487e010b2137be55fa61d2d48b2"],["/CTF-MISC杂项/index.html","5bf94816c9935517d1d2833cb311b3f1"],["/CTF-PHP代码审计/index.html","efbd439528f9018bfc433655e9958022"],["/ClickJacking点击劫持漏洞/image-20260616224705167.png","a042951d590531cd8e0445db55519b7f"],["/ClickJacking点击劫持漏洞/image-20260616224902244.png","75a62d170ce380632814bcb20a984615"],["/ClickJacking点击劫持漏洞/image-20260616225012570.png","31bc81847e90f228911c409622e956a2"],["/ClickJacking点击劫持漏洞/index.html","b8d5dc2f85fef63d8e3c3920e9d5e42a"],["/JSONP-漏洞/index.html","1726cae18288b8b8be6c3fcbebc20105"],["/Mysql增删改查基础/index.html","146c5218e230375074e56043565cb7f6"],["/PHP代码审计-反序列化漏洞/index.html","d87b6e75ff41c5da9eac6687a071d4e4"],["/PHP反序列化-WriteUp/image-20250913223337798.png","1cdbd2d37cea82516833330c012d6c24"],["/PHP反序列化-WriteUp/image-20250913223801807.png","5c3a0ebb7aae4052ab0a09e6018615c3"],["/PHP反序列化-WriteUp/image-20250913224910091.png","5d6a6137590253013c93816a6db04c2a"],["/PHP反序列化-WriteUp/image-20250913225143367.png","3eadb6bd8797c41b1c7ba072d4451f46"],["/PHP反序列化-WriteUp/image-20250913230645311.png","f34792f0dab9d442c29d9511d13a6d7e"],["/PHP反序列化-WriteUp/index.html","e53df76d3710bc740c644a1c474b5afb"],["/PHP文件包含-伪协议/image-20251113224557980.png","a22b8f031066c5584eb7fe168bc0cd70"],["/PHP文件包含-伪协议/image-20251113225021349.png","8ba9c55b3a539ca090622243d4cb33f2"],["/PHP文件包含-伪协议/image-20251113225132654.png","3e31e75689f94dd217bdda7c2df6c0ae"],["/PHP文件包含-伪协议/index.html","a439d7e3f51fad22fdd987818973fee1"],["/PWN-基础（保护机制）/image-20260525134338543.png","45476b2bac507003a32ec7941f030a27"],["/PWN-基础（保护机制）/index.html","cbd0abd47d906587c7f1d8d801e81c74"],["/PWN-基础（汇编基础）/image-20260524213314763.png","411abb39593e7ca311c82c60e95a137c"],["/PWN-基础（汇编基础）/image-20260524213616895.png","ffe1dc40c52f8d47b178009ec9d22609"],["/PWN-基础（汇编基础）/image-20260524213920721.png","4844bf1c1c998f2b964edf7d3a9684af"],["/PWN-基础（汇编基础）/image-20260524214202966.png","55dab69243eba7161088a8f47d53517f"],["/PWN-基础（汇编基础）/index.html","4a90dc9ac054a0efcb143dcc63c04705"],["/PWN-栈溢出/image-20251005163822224.png","9b8662a70853871c6ffef55924fb3066"],["/PWN-栈溢出/image-20251008093049662.png","f1fc8f201c0cb64dd00e9e266b7efb0c"],["/PWN-栈溢出/image-20251008100208940.png","e776a154d10f5b4dd799283375db7cc8"],["/PWN-栈溢出/image-20251008100722937.png","e5fa386dcdd0d3c90f18f3e8bd23f5c7"],["/PWN-栈溢出/image-20251008101019692.png","72ed0bf1cc7926204acac6bd2530f7dc"],["/PWN-栈溢出/image-20251008101202454.png","49a6f1a4b138e76fd1112b93ece2598d"],["/PWN-栈溢出/image-20251008101221201.png","f71d75cf87f41427f2f8181b5ff6b5e8"],["/PWN-栈溢出/image-20251013182957343.png","684880d9280a94a08ec1fc29122b1e17"],["/PWN-栈溢出/image-20251013183541427.png","f982fa48567f01aa7e3c07a7b0e1a31d"],["/PWN-栈溢出/image-20251013194932319.png","f45b1111cc006b8dcb8755b34f334901"],["/PWN-栈溢出/image-20251013194950560.png","f45b1111cc006b8dcb8755b34f334901"],["/PWN-栈溢出/image-20251013195047001.png","83bb7639aacfbf1affb9d157177e959c"],["/PWN-栈溢出/image-20251013195802033.png","24234b9d15e7cc38f5cee95fd8b4261b"],["/PWN-栈溢出/image-20251013200151394.png","8e73a7340e69e7beceacafe33f3b1e6f"],["/PWN-栈溢出/image-20251013200743468.png","28a15d4d08e6f3a84adfea5e7f97652d"],["/PWN-栈溢出/image-20251013201019052.png","c20b37eabae0c7091de842217d2b2c21"],["/PWN-栈溢出/image-20251013201509913.png","7653bb422f3af47ffc63508729e23f26"],["/PWN-栈溢出/index.html","712a567eb0d05a1a9e4f1f8fe6a44cbb"],["/Python-Django开发/index.html","49ff80c72e30ae5329e62a0b38d01bcd"],["/Python-PyMySQL/index.html","ea3209104fa9809e7a3cf4794a11b195"],["/Python-列表、元组、字典、集合/index.html","99bf60b7d4173c403ca715f7a4c94f82"],["/Python创建env虚拟环境/index.html","1354bdc5b81ff0891b5691d73492ca22"],["/Python开发-Flask框架/index.html","910221153380f5e863e31044643945ce"],["/SSTI模板注入漏洞/image-20250813160700465.png","a6e6155ac3773761d798b853d3d1318f"],["/SSTI模板注入漏洞/image-20250813163526166.png","a632625ec80f5f8dd09f4491d8e66f62"],["/SSTI模板注入漏洞/image-20250813163534878.png","a632625ec80f5f8dd09f4491d8e66f62"],["/SSTI模板注入漏洞/index.html","cea0fc3524d1ba9e3911250d59bfd741"],["/STL库（一）-Vector/index.html","7627d72b1613cd3e1fe5a79706d915d3"],["/STL库（二）-Pair-x-y/index.html","98043bac20c1444253742ef1e86d2a29"],["/Sqli-Labs-通关文档/image-20251110210410763.png","13f57f13622646b539bdae96ee56f580"],["/Sqli-Labs-通关文档/image-20251110210422709.png","8450f039c68987ff6636ae0032fca8a6"],["/Sqli-Labs-通关文档/index.html","fbfadbce1c5dfd31ed051dd32aa85000"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520170501142.png","2f854832384ef3de67df83f0b615c8ba"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520172214221.png","0134310ccccb31acc355357bcb4d3cbf"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520172437597.png","bb8acaeef44d80d29c025e0edaa3e228"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520173024232.png","50b9d92dcaee02d1bf6e605bceb924b1"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520173041428.png","e5eaab23acb858f0757e03fa8de06191"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520173300052.png","d656d4c3baf2aaa3a85c6ff000dceb6c"],["/ThinkPHP-5-RCE-漏洞复现/image-20260520175936641.png","94ce09fdc10685fb672b3434ce88f22a"],["/ThinkPHP-5-RCE-漏洞复现/index.html","5230ef7bb76e2eacb4d03f7f3949e240"],["/Vulfocus-靶场记录（一）/index.html","ebafcd62be0a7935722ee3e47896be7b"],["/Web安全-信息收集/image-20240903184446288.png","bc4300b13c15c832ec9d449714c51a17"],["/Web安全-信息收集/index.html","768510bfa131fd8ed395b8501e7c1a7f"],["/XSS-labs通关文档/index.html","c7c4738554a1287774d35455dd6927e4"],["/XXE-外部实体注入/image-20261006100819893.png","bc50b22860e5d47f32fc8c5024dfec3e"],["/XXE-外部实体注入/image-20261006100922119.png","74a2c55b129566cb7adccdfb9e5f4e4f"],["/XXE-外部实体注入/image-20261006101319500.png","c421f6a8fabb9c923667b24aeda31de7"],["/XXE-外部实体注入/index.html","d3110571ebd2d815ea97ed874a1a7761"],["/archives/2024/09/index.html","169ae067f1966359d9dba0f2b1fba630"],["/archives/2024/index.html","bfd19941a56c2069d51a3ed39466eb8e"],["/archives/2025/06/index.html","e41bbeff318d73e9939c3aa3d9139ae0"],["/archives/2025/07/index.html","28ec4f8ced18bce224d15a4d4cc5a7f3"],["/archives/2025/08/index.html","e18ffd32f04b6617619c951ef7d1721c"],["/archives/2025/09/index.html","54d7c00ea5868d6f15a1d01279542267"],["/archives/2025/11/index.html","594b79392ca4c4c061a2bebdc6d71481"],["/archives/2025/index.html","19f887d2f1bdfa8798bfff900dcf32db"],["/archives/2025/page/2/index.html","6ac4202052bd668f79450bf0df9b43f4"],["/archives/2026/01/index.html","cd626921dfc844d6d36441b75791e55b"],["/archives/2026/03/index.html","a6e542d39d7784ab01564825f3b3a153"],["/archives/2026/05/index.html","2e5df731e99c0d8ec3b2ebfbd802f4b3"],["/archives/2026/06/index.html","54f6c3c08753ee27f2eb50b4b0928de8"],["/archives/2026/10/index.html","289d633425db93e303a4e7e4436c58f3"],["/archives/2026/12/index.html","00a749ce59617cd1ade1819d0b68a8a0"],["/archives/2026/index.html","2bfbde3b1246043937d11a42e7007134"],["/archives/2026/page/2/index.html","88ba7bbd73bf1732c21b1170d8d631bc"],["/archives/index.html","c3c10812e65332e65d3c2ac769503b7f"],["/archives/page/2/index.html","65b3f462c3c4c84e19febd77bc659d5f"],["/archives/page/3/index.html","a326cb039d0275b899e7b727dc35ea14"],["/archives/page/4/index.html","15390621bdf60fd477ca074fd2618adf"],["/categories/CTF/index.html","552da43a97a61ba339e35b0efe21d3a1"],["/categories/WriteUp/index.html","21d4406094909422a9bbace942654e1c"],["/categories/web安全/index.html","281f0f33cb8abe44a3577a8dfcd4fffe"],["/categories/二进制安全/index.html","7b513b2cd07a971909513b683ece6e1a"],["/categories/开发/index.html","7b48ec60cdd91ac52979bf267890ebda"],["/categories/网络安全/index.html","8b5952149b2cb77f99c2c2e1cd384ecb"],["/css/custom.css","c7aaf2ee32e6641c2921ed525e9be2ab"],["/css/index.css","ba1a5a9c7ebd1dcc17ea610c0117e109"],["/css/var.css","d41d8cd98f00b204e9800998ecf8427e"],["/img/404.jpg","4ef3cfb882b6dd4128da4c8745e9a507"],["/img/background.jpg","85fab20c7aa052399443ebf0d2bdd359"],["/img/butterfly-icon.png","28fa72a4d9b2feea4bb643a12facb7fb"],["/img/error-page.png","7ade9a88a5ced2c311e69b0b16680591"],["/img/friend_404.gif","68af0be9d22722e74665ef44dd532ba8"],["/index.html","56170b1c7c34411504ff98e9b60d0759"],["/js/main.js","70b371aa687f9f215307708e2be3b40b"],["/js/search/algolia.js","38ba933259fa492cfd77591154998f79"],["/js/search/local-search.js","80cde620f5aecac80116dbeb5dd2ad72"],["/js/tw_cn.js","3a9bec9d22b926d2f58ee4b62db61e79"],["/js/utils.js","2a0c9b547592c25e70b60f8bf86b5fa8"],["/page/2/index.html","918eff7c3743aa646983951c5adba4e5"],["/page/3/index.html","b771620875c869d9a10cbc3f70a0716e"],["/page/4/index.html","3d7ef544831ae26bd2c4759c717206e7"],["/sw-register.js","45fddd86b29306d9d9b33aa9a44ec33d"],["/tags/C/index.html","7dc594b92db3c75fd93e58396b2ed6c7"],["/tags/CTF/index.html","a1eee98bcab89a935b3d569ae3ce5a2f"],["/tags/Django/index.html","f143dbbece4b240edb3e75ab88c17fdf"],["/tags/Flask/index.html","31cd907824fcc253e60f87c01511ba52"],["/tags/MISC/index.html","b86704dc56e48a155392794a1d350b2d"],["/tags/Mysql/index.html","cf6665a233861e2662348b7636843a25"],["/tags/PHP/index.html","c05bd49677220e9cd0dbd077a2694e1a"],["/tags/PWN/index.html","bd7c9b1e62dac8b188df7e9ae6f5fea9"],["/tags/Python/index.html","521343dcb36fc4defa6194951ee875f4"],["/tags/SQL注入/index.html","ac43c6d7024d8976f74e13feb76af94c"],["/tags/STL/index.html","1dbcc2047b826186d362e9292e06d0eb"],["/tags/WriteUp/index.html","0d8682de3eb9defaa4f403fbeeb2232f"],["/tags/XXE/index.html","382a33a7dc4391284ba5efb9aadeedb5"],["/tags/jsonp/index.html","c5328ed6713dd01f749f7f78c5eda18a"],["/tags/ssti/index.html","46187864e5348bcee5935658dd817b72"],["/tags/vue/index.html","54fa5ebc7b36d989152b66ec0ea29125"],["/tags/web/index.html","4cf606b964433683f18c2c96141cecac"],["/tags/web安全/index.html","3fa91f270fc39954fc186c2a76fbc401"],["/tags/xss/index.html","9c821d2954521914c876ff33a1d7b463"],["/tags/代理/index.html","11e1dacb1b16ffc6780a7b10b819ef1a"],["/tags/代码审计/index.html","fc577a9b9e14341bae069395451a6251"],["/tags/前端/index.html","ff6b6c794c76364a1ba7d02cb167ea88"],["/tags/反序列化/index.html","215dd7842ae072d4413cc6eefdb58850"],["/tags/同源策略/index.html","9062bbc720d31b24ae4eb3d0778cccbe"],["/tags/命令执行/index.html","1dce20f22b68a23665fb733bfba15c0b"],["/tags/密码学/index.html","d7051ae0b975cd452326249b378b1990"],["/tags/并发/index.html","7887f9b3db7a3b7398ca899378760dd7"],["/tags/开发/index.html","e46953cae50af4575c9134c6eb7d26ae"],["/tags/数据结构/index.html","841a7ad575e92eb53203f3c41f5780fb"],["/tags/漏洞复现/index.html","05c2a00c9ad88d90e09f454ece27ef17"],["/tags/算法/index.html","f3059cadfc56bd5479ea159077ea9a27"],["/tags/网络安全/index.html","e6a984c15fe70027672198c82f60a63f"],["/tags/逻辑漏洞/index.html","088426c233930e06d3e4f397303bcc38"],["/tags/靶场/index.html","b2a0ba60c9cb941a9d69fa1be30d857a"],["/vulfocus-命令执行漏洞WP/index.html","d15b945a9e91a04c7646d244abaa5d6e"],["/前端开发-CSS层叠样式表/index.html","39c5faf3da07b36754d2e8612e885cdb"],["/前端开发-VUE/index.html","d0c9b107cb7762664442247f8e8f0bee"],["/同源策略/index.html","22a19ac42451ebcb683a349bb4ba81d5"],["/命令执行WAF绕过/index.html","6578aacbc4eb891c6c4be45ac67ecff5"],["/条件竞争漏洞/image-20261218160719714.png","a3b8375715a92e8166f41bb968c1f444"],["/条件竞争漏洞/image-20261218162402388.png","0dcb22b8b2a8c78ba021c874f8601832"],["/条件竞争漏洞/image-20261218162700076.png","25a9fa210d9429816e391cc7026bd387"],["/条件竞争漏洞/index.html","d6d58a056b470ca46a449e68021b8b67"],["/浏览器代理插件-localhost地址不走代理解决方案/image-20261218164801278.png","d58a080467a1568dbdb598c8f8b23a6e"],["/浏览器代理插件-localhost地址不走代理解决方案/image-20261218164914909.png","6dbb94d70030e9b6b60fc6d9be82482b"],["/浏览器代理插件-localhost地址不走代理解决方案/index.html","7b3e235b15674bebff4f0ea9e84f5e4a"],["/跨站请求伪造-CSRF/index.html","d29156d6993105cb1ecd3140dbbc1b12"]];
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
