const main = (config) => {
  // ================================================================
  // FlClash / Mihomo Perfect-Rules v1.4 (Custom Proxy & Direct Rules)
  // ================================================================

  // 1. 基础配置
  config["mixed-port"] = 7890;
  config["mode"] = "rule";
  config["unified-delay"] = true;
  config["tcp-concurrent"] = true;
  config["log-level"] = "warning";
  config["ipv6"] = false;
  config["allow-lan"] = false;
  config["find-process-mode"] = "always";
  config["keep-alive-interval"] = 30;
  config["keep-alive-idle"] = 30;
  config["disable-keep-alive"] = false;

  // 2. Profile
  config["profile"] = {
    "store-selected": true,
    "store-fake-ip": true,
  };

  // 3. DNS
  config["dns"] = {
    "enable": true,
    "listen": "0.0.0.0:1053",
    "prefer-h3": false,
    "ipv6": false,
    "enhanced-mode": "fake-ip",
    "fake-ip-range": "198.18.0.1/16",
    "fake-ip-filter": [
      "+.lan",
      "+.local",
      "+.localhost",
      "+.home.arpa",
      "time.*.com",
      "time.*.gov",
      "pool.ntp.org",
      "+.push.apple.com",
      "mesu.apple.com",
      "swscan.apple.com",
      "captive.apple.com",
      "connectivitycheck.gstatic.com",
      "connectivitycheck.android.com",
      "www.msftconnecttest.com",
      "www.msftncsi.com",
    ],
    "default-nameserver": [
      "223.5.5.5",
      "119.29.29.29",
    ],
    "nameserver": [
      "https://dns.alidns.com/dns-query",
      "https://doh.pub/dns-query",
    ],
    "nameserver-policy": {
      "geosite:cn,private": [
        "https://dns.alidns.com/dns-query",
        "https://doh.pub/dns-query",
      ],
      "geosite:geolocation-!cn": [
        "https://cloudflare-dns.com/dns-query",
        "https://dns.google/dns-query",
      ],
    },
    "proxy-server-nameserver": [
      "https://dns.alidns.com/dns-query",
      "https://doh.pub/dns-query",
    ],
    "direct-nameserver": [
      "223.5.5.5",
      "119.29.29.29",
    ],
  };

  // 4. TUN
  config["tun"] = {
    "enable": true,
    "device": "FlClash",
    "stack": "gvisor",
    "dns-hijack": [
      "any:53",
      "tcp://any:53",
    ],
    "auto-route": true,
    "auto-detect-interface": true,
    "strict-route": true,
    "mtu": 1280,
    "inet4-address": [
      "172.19.0.1/30",
    ],
    "auto-redirect": false,
    "disable-icmp-forwarding": true,
  };

  // 5. Sniffer
  config["sniffer"] = {
    "enable": true,
    "parse-pure-ip": true,
    "force-dns-mapping": true,
    "override-destination": true,
    "sniff": {
      "HTTP": { "ports": [80, "8080-8880"] },
      "TLS": { "ports": [443, 8443] },
      "QUIC": { "ports": [443, 8443] },
    },
    "skip-domain": [
      "+.push.apple.com",
      "+.mijia.cloud",
    ],
  };

  // 6. NTP
  config["ntp"] = {
    "enable": true,
    "write-to-system": false,
    "server": "time.apple.com",
    "port": 123,
    "interval": 30,
  };

  // 7. 提取机场原始节点
  const originalProxies = Array.isArray(config["proxies"]) ? config["proxies"] : [];
  const proxyNames = originalProxies
    .filter((proxy) => proxy && proxy.name)
    .map((proxy) => String(proxy.name));

  // 8. 图标配置
  const iconBaseURL = "https://cdn.jsdelivr.net/gh/n0de-sudo/Perfect-Rules@main/Clash/icons/";
  const groupIcons = {
    "一键代理": "Proxy.png",
    "自动选择": "Proxy.png",
    "国内直连": "China.png",
    "MediaFire": "Proxy.png",
    "AI": "AI.png",
    "YouTube": "YouTube.png",
    "Google": "Google.png",
    "GitHub": "GitHub.png",
    "网络检测": "Network-test.png",
    "Netflix": "Netflix.png",
    "Spotify": "Spotify.png",
    "Steam": "Steam.png",
    "Telegram": "Telegram.png",
    "TikTok": "TikTok.png",
    "Apple": "Apple.png",
    "Microsoft": "Microsoft.png",
    "香港": "Hong_Kong.png",
    "台湾": "Taiwan.png",
    "日本": "Japan.png",
    "新加坡": "Singapore.png",
    "马来西亚": "Other.png",
    "韩国": "Korea.png",
    "美国": "United_States.png",
    "加拿大": "Other.png",
    "英国": "Other.png",
    "其他地区": "Other.png",
  };

  const getGroupIcon = (name) => (groupIcons[name] ? iconBaseURL + groupIcons[name] : undefined);

  // 9. 远程规则集
  const ruleBaseURL = "https://cdn.jsdelivr.net/gh/n0de-sudo/Perfect-Rules@main/Clash/rules/";
  const createRuleProvider = (filename) => ({
    "type": "http",
    "behavior": "classical",
    "format": "yaml",
    "url": ruleBaseURL + filename,
    "path": "./rules/" + filename,
    "interval": 86400,
  });

  config["rule-providers"] = {
    "AI": createRuleProvider("ai.yaml"),
    "YouTube": createRuleProvider("youtube.yaml"),
    "Google": createRuleProvider("google.yaml"),
    "GitHub": createRuleProvider("github.yaml"),
    "Netflix": createRuleProvider("netflix.yaml"),
    "Spotify": createRuleProvider("spotify.yaml"),
    "Steam": createRuleProvider("steam.yaml"),
    "Telegram": createRuleProvider("telegram.yaml"),
    "TikTok": createRuleProvider("tiktok.yaml"),
    "Apple": createRuleProvider("apple.yaml"),
    "Microsoft": createRuleProvider("microsoft.yaml"),
    "NetworkTest": createRuleProvider("network-test.yaml"),
  };

  // 10. 地区识别（新增马来西亚）
  const regionPatterns = {
    "香港": [/香港/i, /\bHK\b/i, /\bHKG\b/i, /Hong\s*Kong/i],
    "台湾": [/台湾/i, /台灣/i, /\bTW\b/i, /\bTPE\b/i, /\bKHH\b/i, /\bTSA\b/i, /Taiwan/i, /Taipei/i],
    "日本": [/日本/i, /\bJP\b/i, /\bNRT\b/i, /\bHND\b/i, /\bKIX\b/i, /\bCTS\b/i, /\bFUK\b/i, /Japan/i, /Tokyo/i, /Osaka/i],
    "新加坡": [/新加坡/i, /\bSG\b/i, /\bSIN\b/i, /\bXSP\b/i, /Singapore/i],
    "马来西亚": [/马来西亚/i, /馬來西亞/i, /\bMY\b/i, /\bMYS\b/i, /\bKUL\b/i, /Malaysia/i, /Kuala\s*Lumpur/i],
    "韩国": [/韩国/i, /韓國/i, /\bKR\b/i, /\bICN\b/i, /\bGMP\b/i, /\bPUS\b/i, /Korea/i, /Seoul/i],
    "美国": [/美国/i, /\bUS\b/i, /\bUSA\b/i, /\bLAX\b/i, /\bSFO\b/i, /\bJFK\b/i, /\bSJC\b/i, /United\s*States/i, /America/i, /Los\s*Angeles/i, /San\s*Jose/i, /New\s*York/i],
    "加拿大": [/加拿大/i, /\bCA\b/i, /Canada/i, /Toronto/i, /Vancouver/i, /Montreal/i],
    "英国": [/英国/i, /\bUK\b/i, /United\s*Kingdom/i, /England/i, /London/i, /Manchester/i],
  };

  const regionOrder = ["香港", "台湾", "日本", "新加坡", "马来西亚", "韩国", "美国", "加拿大", "英国", "其他地区"];
  const regionNodes = Object.fromEntries(regionOrder.map((r) => [r, []]));

  const detectRegion = (name) => {
    for (const region of Object.keys(regionPatterns)) {
      if (regionPatterns[region].some((regex) => regex.test(name))) {
        return region;
      }
    }
    return "其他地区";
  };

  proxyNames.forEach((name) => {
    regionNodes[detectRegion(name)].push(name);
  });

  // 11. 生成地区测速组
  const urlTestBase = {
    "type": "url-test",
    "url": "https://www.gstatic.com/generate_204",
    "interval": 300,
    "timeout": 5000,
    "tolerance": 50,
    "lazy": true,
    "max-failed-times": 3,
    "expected-status": 204,
  };

  const regionGroups = regionOrder
    .filter((region) => regionNodes[region].length > 0)
    .map((region) => ({
      "name": region,
      ...urlTestBase,
      "proxies": regionNodes[region],
      ...(getGroupIcon(region) ? { "icon": getGroupIcon(region) } : {}),
    }));

  const availableRegions = regionGroups.map((g) => g.name);
  const nonHkRegions = availableRegions.filter((r) => r !== "香港");

  // 12. 核心基础组
  const autoSelectGroup = proxyNames.length > 0
    ? {
        "name": "自动选择",
        ...urlTestBase,
        "proxies": proxyNames,
        "icon": getGroupIcon("自动选择"),
      }
    : null;

  const mainSelector = {
    "name": "一键代理",
    "type": "select",
    "proxies": [
      ...(autoSelectGroup ? ["自动选择"] : []),
      ...availableRegions,
      "国内直连",
    ],
    "icon": getGroupIcon("一键代理"),
  };

  const domesticDirectGroup = {
    "name": "国内直连",
    "type": "select",
    "proxies": ["DIRECT"],
    "icon": getGroupIcon("国内直连"),
  };

  // 13. 业务分流组
  const createBusinessGroup = (name, mode = "proxy") => {
    let proxies;
    if (mode === "direct") {
      proxies = ["国内直连", "一键代理", ...availableRegions];
    } else if (mode === "no-hk") {
      proxies = [
        ...nonHkRegions,
        "一键代理",
        ...(availableRegions.includes("香港") ? ["香港"] : []),
        "国内直连",
      ];
    } else {
      proxies = ["一键代理", ...availableRegions, "国内直连"];
    }

    return {
      "name": name,
      "type": "select",
      "proxies": proxies,
      ...(getGroupIcon(name) ? { "icon": getGroupIcon(name) } : {}),
    };
  };

  // MediaFire 专属分组（仅限新加坡 / 台湾 / 马来西亚，均不可用时兜底一键代理）
  const mediafireRegions = ["新加坡", "台湾", "马来西亚"].filter((r) => availableRegions.includes(r));
  const mediafireGroup = {
    "name": "MediaFire",
    "type": "select",
    "proxies": [
      ...mediafireRegions,
      "一键代理",
      "国内直连",
    ],
    "icon": getGroupIcon("MediaFire"),
  };

  const businessGroups = [
    createBusinessGroup("AI", "no-hk"),
    createBusinessGroup("YouTube"),
    createBusinessGroup("Google"),
    createBusinessGroup("GitHub"),
    createBusinessGroup("Netflix"),
    createBusinessGroup("Spotify"),
    createBusinessGroup("Steam"),
    createBusinessGroup("Telegram"),
    createBusinessGroup("TikTok", "no-hk"),
    createBusinessGroup("Apple", "direct"),
    createBusinessGroup("Microsoft", "direct"),
    mediafireGroup,
    createBusinessGroup("网络检测"),
  ];

  // 14. 组装最终策略组
  config["proxy-groups"] = [
    mainSelector,
    ...(autoSelectGroup ? [autoSelectGroup] : []),
    ...businessGroups,
    ...regionGroups,
    domesticDirectGroup,
  ];

  // 15. 自定义前置代理规则（优先级最高，防止被微软直连或国内兜底拦截）
  const autoTarget = autoSelectGroup ? "自动选择" : "一键代理";
  const jpTarget = availableRegions.includes("日本") ? "日本" : autoTarget;

  const customProxyRules = [
    // === OneDrive & Live（优先于微软直连） ===
    `DOMAIN-KEYWORD,onedrive,${autoTarget}`,
    `DOMAIN-SUFFIX,1drv.ms,${autoTarget}`,
    `DOMAIN-SUFFIX,1drv.com,${autoTarget}`,
    `DOMAIN-SUFFIX,live.com,${autoTarget}`,

    // === LinkedIn 完整版（含静态资源 CDN，规则模式下等同全局效果） ===
    `DOMAIN-SUFFIX,linkedin.com,${autoTarget}`,
    `DOMAIN-SUFFIX,licdn.com,${autoTarget}`,
    `DOMAIN-SUFFIX,lnkd.in,${autoTarget}`,
    `DOMAIN-SUFFIX,linkedin.cn,${autoTarget}`,

    // === APKCombo ===
    `DOMAIN-SUFFIX,apkcombo.com,${autoTarget}`,

    // === MediaFire（限定新加坡 / 台湾 / 马来西亚节点） ===
    "DOMAIN-SUFFIX,mediafire.com,MediaFire",

    // === DMM（自动锁定日本地区节点） ===
    `DOMAIN-SUFFIX,dmm.co.jp,${jpTarget}`,
    `DOMAIN-SUFFIX,dmm.com,${jpTarget}`,
    `DOMAIN-SUFFIX,dmm-extension.com,${jpTarget}`,
  ];

  // 16. 自定义前置直连规则
  const customDirectRules = [
    // === 办公与常用软件进程直连（已移除 OneDrive.exe 以确保其走代理） ===
    "PROCESS-NAME,OUTLOOK.EXE,DIRECT",
    "PROCESS-NAME,olk.exe,DIRECT",
    "PROCESS-NAME,ms-teams.exe,DIRECT",
    "PROCESS-NAME,ONENOTE.EXE,DIRECT",
    "PROCESS-NAME,MailClient.exe,DIRECT",
    "PROCESS-NAME,wechat.exe,DIRECT",
    "PROCESS-NAME,wxwork.exe,DIRECT",
    "PROCESS-NAME,腾讯微云.exe,DIRECT",
    "PROCESS-NAME,WeiyunApp.exe,DIRECT",
    "PROCESS-NAME,wylogin.exe,DIRECT",
    "PROCESS-NAME,语雀.exe,DIRECT",
    "PROCESS-NAME,wolai.exe,DIRECT",
    "PROCESS-NAME,vivaldi.exe,DIRECT",
    "PROCESS-NAME,QQBrowser.exe,DIRECT",
    "PROCESS-NAME,quark.exe,DIRECT",
    "PROCESS-NAME,QuarkCloudDrive.exe,DIRECT",
    "PROCESS-NAME,TeamViewer.exe,DIRECT",
    "PROCESS-NAME,SunloginClient.exe,DIRECT",
    "PROCESS-NAME,PhoneExperienceHost.exe,DIRECT",
    "PROCESS-NAME,O+Connect.exe,DIRECT",
    "PROCESS-NAME,BitComet.exe,DIRECT",
    "PROCESS-NAME,BitCometService.exe,DIRECT",
    "PROCESS-NAME,Thunder.exe,DIRECT",

    // === 微软与办公域名直连（OneDrive 已在上方优先走代理） ===
    "DOMAIN-SUFFIX,microsoft.com,DIRECT",
    "DOMAIN-SUFFIX,microsoftonline.com,DIRECT",
    "DOMAIN-SUFFIX,sharepoint.com,DIRECT",
    "DOMAIN-SUFFIX,azure.com,DIRECT",

    // === 网盘、远程与国内常用域名直连 ===
    "DOMAIN-SUFFIX,115.com,DIRECT",
    "DOMAIN-SUFFIX,anxia.com,DIRECT",
    "DOMAIN-SUFFIX,115cdn.com,DIRECT",
    "DOMAIN-SUFFIX,115.net,DIRECT",
    "DOMAIN-SUFFIX,115img.com,DIRECT",
    "DOMAIN-SUFFIX,smk115.net,DIRECT",
    "DOMAIN-SUFFIX,weiyun.com,DIRECT",
    "DOMAIN-SUFFIX,qq.com,DIRECT",
    "DOMAIN-SUFFIX,alipan.com,DIRECT",
    "DOMAIN-SUFFIX,aliyundrive.net,DIRECT",
    "DOMAIN-SUFFIX,baidu.com,DIRECT",
    "DOMAIN-SUFFIX,bilibili.com,DIRECT",
    "DOMAIN-SUFFIX,douyin.com,DIRECT",
    "DOMAIN-SUFFIX,oray.com,DIRECT",
    "DOMAIN-SUFFIX,oray.net,DIRECT",
    "DOMAIN-SUFFIX,sunlogin.net,DIRECT",

    // === 其他自定义直连域名 ===
    "DOMAIN-SUFFIX,siliconflow.cn,DIRECT",
    "DOMAIN-SUFFIX,pickuphelp.asia,DIRECT",
    "DOMAIN-SUFFIX,itellyou.cn,DIRECT",
    "DOMAIN-SUFFIX,duanjubaike.net,DIRECT",
    "DOMAIN-SUFFIX,tabbit.com,DIRECT",
    "DOMAIN-SUFFIX,macxgame.com,DIRECT",
    "DOMAIN-SUFFIX,wuyou.net,DIRECT",
    "DOMAIN-SUFFIX,qwen.com,DIRECT",
    "DOMAIN-SUFFIX,torkitty.com,DIRECT",
    "DOMAIN-SUFFIX,66yingshi.com,DIRECT",
    "DOMAIN-SUFFIX,vcinema.cn,DIRECT",
    "DOMAIN-SUFFIX,charleskeith.com,DIRECT",
    "DOMAIN-SUFFIX,1lou.me,DIRECT",
    "DOMAIN-SUFFIX,qbittorrent.org,DIRECT",
    "DOMAIN-SUFFIX,sszzys.cn,DIRECT",
    "DOMAIN-SUFFIX,amazon.com,DIRECT",
    "DOMAIN-SUFFIX,shumengb.com,DIRECT",
    "DOMAIN-SUFFIX,rrdynb.com,DIRECT",
    "DOMAIN-SUFFIX,naiyous.com,DIRECT",
    "DOMAIN-SUFFIX,gying.net,DIRECT",
    "DOMAIN-SUFFIX,msi.cn,DIRECT",
  ];

  // 17. 最终分流规则
  config["rules"] = [
    // Private / LAN
    "DOMAIN-SUFFIX,lan,DIRECT",
    "DOMAIN-SUFFIX,local,DIRECT",
    "DOMAIN-SUFFIX,localhost,DIRECT",
    "IP-CIDR,127.0.0.0/8,DIRECT,no-resolve",
    "IP-CIDR,10.0.0.0/8,DIRECT,no-resolve",
    "IP-CIDR,172.16.0.0/12,DIRECT,no-resolve",
    "IP-CIDR,192.168.0.0/16,DIRECT,no-resolve",

    // 自定义前置代理规则
    ...customProxyRules,

    // 自定义前置直连规则
    ...customDirectRules,

    // Service Rules (YouTube 必须在 Google 之前)
    "RULE-SET,NetworkTest,网络检测",
    "RULE-SET,AI,AI",
    "RULE-SET,YouTube,YouTube",
    "RULE-SET,Google,Google",
    "RULE-SET,GitHub,GitHub",
    "RULE-SET,Netflix,Netflix",
    "RULE-SET,Spotify,Spotify",
    "RULE-SET,Steam,Steam",
    "RULE-SET,Telegram,Telegram",
    "RULE-SET,TikTok,TikTok",
    "RULE-SET,Apple,Apple",
    "RULE-SET,Microsoft,Microsoft",

    // Private & China 兜底
    "GEOSITE,private,国内直连",
    "GEOIP,private,国内直连,no-resolve",
    "GEOSITE,cn,国内直连",
    "GEOIP,cn,国内直连,no-resolve",

    // Final
    "MATCH,一键代理",
  ];

  return config;
};
