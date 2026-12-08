<?php if (!defined('ABSPATH')) { exit; } $pp_assets = esc_url(get_template_directory_uri() . '/assets'); ?><!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="description" content="Pawan Kumar builds AI systems, streaming infrastructure, observability platforms, and intelligent developer tools.">
<meta property="og:title" content="Pawan Kumar — Software Engineer">
<meta property="og:description" content="Pawan Kumar builds AI systems, streaming infrastructure, observability platforms, and intelligent developer tools.">
<meta name="theme-color" content="#07080A">
<link rel="icon" type="image/svg+xml" href="<?php echo $pp_assets; ?>/favicon.svg">
<?php wp_head(); ?>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&amp;family=Geist+Mono:wght@400;500&amp;display=swap">
<style>
:root{--g-bg:rgba(16,22,32,0.54);--g-bg-hi:rgba(24,33,48,0.68);--g-soft:rgba(255,255,255,0.045);--g-bd:rgba(255,255,255,0.14);--g-bd-hi:rgba(255,255,255,0.28);--g-rim:inset 0 1px 0 rgba(255,255,255,0.22),inset 0 -1px 0 rgba(255,255,255,0.04);--g-sh:0 20px 50px rgba(0,0,0,0.45)}
body{margin:0;background:#050810}
html{scroll-behavior:smooth}
a{color:#5CCFE6}a:hover{color:#F1F5F9}
.pf,.pf *{box-sizing:border-box}
.pf{background-color:#050810;background-image:radial-gradient(60% 42% at 14% 8%,rgba(92,207,230,0.16),transparent 65%),radial-gradient(48% 36% at 86% 18%,rgba(124,108,240,0.16),transparent 65%),radial-gradient(50% 40% at 78% 58%,rgba(56,211,159,0.09),transparent 65%),radial-gradient(55% 40% at 18% 82%,rgba(92,207,230,0.11),transparent 65%),linear-gradient(rgba(255,255,255,0.024) 1px,transparent 1px),linear-gradient(90deg,rgba(255,255,255,0.024) 1px,transparent 1px);background-size:auto,auto,auto,auto,64px 64px,64px 64px;background-attachment:fixed,fixed,fixed,fixed,scroll,scroll}
.pf ::selection{background:#5CCFE6;color:#041016}
.mono{font-family:'Geist Mono',ui-monospace,SFMono-Regular,Menlo,Consolas,monospace}
.pf a:focus-visible,.pf button:focus-visible,.pf input:focus-visible{outline:2px solid var(--acc);outline-offset:3px}
.skip{position:absolute;left:-9999px;top:8px}
.skip:focus{left:16px;z-index:60;background:#F1F5F9;color:#050810;padding:10px 14px;border-radius:999px}
.glass{background:linear-gradient(155deg,rgba(255,255,255,0.08) 0%,rgba(16,22,32,0.52) 45%,rgba(10,14,22,0.68) 100%);backdrop-filter:blur(24px) saturate(170%);-webkit-backdrop-filter:blur(24px) saturate(170%);border:1px solid var(--g-bd);box-shadow:var(--g-rim),var(--g-sh);border-radius:20px}
.glass-soft{background:linear-gradient(160deg,rgba(255,255,255,0.065),rgba(255,255,255,0.02));backdrop-filter:blur(14px) saturate(145%);-webkit-backdrop-filter:blur(14px) saturate(145%);border:1px solid rgba(255,255,255,0.12);box-shadow:inset 0 1px 0 rgba(255,255,255,0.16);border-radius:14px}
.navwrap{position:sticky;top:14px;z-index:40;max-width:1320px;margin:14px auto 0;padding:0 24px}
.navglass{background:linear-gradient(135deg,rgba(255,255,255,0.10),rgba(14,20,30,0.58));backdrop-filter:blur(26px) saturate(185%);-webkit-backdrop-filter:blur(26px) saturate(185%);border:1px solid rgba(255,255,255,0.18);box-shadow:inset 0 1px 0 rgba(255,255,255,0.28),0 16px 40px rgba(0,0,0,0.45);border-radius:999px}
.navlink{transition:color .18s,background .18s}
.navlink:hover{color:#F1F5F9!important}
.navlink:hover .nx{color:var(--acc)!important}
.btnp{border-radius:999px;box-shadow:inset 0 1px 0 rgba(255,255,255,0.45),0 8px 24px rgba(92,207,230,0.22);transition:background .18s,color .18s,transform .18s,box-shadow .18s}
.btnp:hover{background:#F1F5F9!important;color:#050810!important;transform:translateY(-1px);box-shadow:inset 0 1px 0 #fff,0 12px 28px rgba(255,255,255,0.18)}
.btns{border-radius:999px;background:rgba(255,255,255,0.05);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);box-shadow:inset 0 1px 0 rgba(255,255,255,0.16);transition:border-color .18s,color .18s,background .18s,transform .18s}
.btns:hover{border-color:rgba(92,207,230,0.6)!important;background:rgba(92,207,230,0.1)!important;color:#F1F5F9!important;transform:translateY(-1px)}
.hov{border-radius:16px;transition:border-color .2s,background .2s,color .2s,box-shadow .2s,transform .2s}
.hov:hover{border-color:rgba(92,207,230,0.55)!important;color:#F1F5F9!important;box-shadow:inset 0 1px 0 rgba(255,255,255,0.25),0 14px 34px rgba(0,0,0,0.4)}
.chip{border-radius:999px;transition:border-color .18s,color .18s,background .18s,box-shadow .18s}
.chip:hover{border-color:rgba(92,207,230,0.6)!important;background:rgba(92,207,230,0.1)!important;color:#F1F5F9!important}
.ln{fill:none;stroke:rgba(255,255,255,0.14);stroke-width:1;stroke-dasharray:3 5}
.ln.on{stroke:var(--acc);stroke-dasharray:4 4;animation:dash 1.1s linear infinite}
@keyframes dash{to{stroke-dashoffset:-16}}
.wire{position:relative;width:1px;height:30px;background:rgba(255,255,255,0.16);margin:0 auto}
.wire.on::after{content:'';position:absolute;left:-2px;top:0;width:5px;height:5px;border-radius:50%;background:var(--acc);box-shadow:0 0 8px var(--acc);animation:pk 1.4s linear infinite}
.pipe-node{border:1px solid rgba(255,255,255,0.12);background:rgba(255,255,255,0.035);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);box-shadow:inset 0 1px 0 rgba(255,255,255,0.12);color:#A9B4C2;border-radius:12px;transition:border-color .2s,background .2s,color .2s,box-shadow .2s}
.pipe-row.past .pipe-node{border-color:rgba(255,255,255,0.22);background:rgba(255,255,255,0.065);color:#D5DCE6}
.pipe-row.hot .pipe-node{border-color:rgba(92,207,230,0.7);background:rgba(92,207,230,0.16);color:#F1F5F9;box-shadow:inset 0 1px 0 rgba(255,255,255,0.3),0 0 0 3px rgba(92,207,230,0.14)}
@keyframes pk{0%{top:-2px;opacity:0}20%{opacity:1}100%{top:calc(100% - 3px);opacity:0}}
.blink{animation:bl 2s steps(2,start) infinite}
@keyframes bl{to{visibility:hidden}}
.caret{animation:bl 1.1s steps(2,start) infinite}
.scrollcue{animation:cue 2.4s ease-in-out 3}
@keyframes cue{0%,100%{transform:translateY(0);opacity:.5}50%{transform:translateY(6px);opacity:1}}
.navwide{display:flex}
.navbtn{display:none!important}
@media (max-width:1240px){.navwide{display:none!important}.navbtn{display:inline-flex!important}}
@media (max-width:1400px){.hidexl{display:none!important}}
@media (max-width:640px){.hidesm{display:none!important}}
@supports (animation-timeline: view()){@media (prefers-reduced-motion:no-preference){.rv{animation:rv linear both;animation-timeline:view();animation-range:entry 0% entry 30%}}}
@keyframes rv{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}.pf *,.pf *::after{animation:none!important;transition:none!important}}
.term-in{background:transparent;border:0;outline:0;color:#F1F5F9;font:inherit;flex:1;min-width:0;padding:0}
.term-in:focus-visible{outline:none!important}
.termbox:focus-within{border-color:rgba(92,207,230,0.55)!important}
.span2{grid-column:span 2}
.pipe{border-right:1px solid rgba(255,255,255,0.1)}
@media (max-width:1000px){.span2{grid-column:1 / -1}.pipe{border-right:0;border-bottom:1px solid rgba(255,255,255,0.1)}}
@media (max-width:640px){
.navwrap{padding:0 12px;top:10px;margin-top:10px}
.navglass{border-radius:20px}
.pf main>section,.pf main>div{padding-top:72px!important;padding-left:16px!important;padding-right:16px!important}
.pf main>section:first-child{padding-top:28px!important}
.pf main>section#contact{padding-bottom:72px!important}
.pf header nav,.pf footer>div{padding-left:16px!important;padding-right:16px!important}
.sech>span:last-child{display:none}
.kv{grid-template-columns:1fr!important;gap:4px!important}
.tabs{display:flex!important;overflow-x:auto;scroll-snap-type:x mandatory;gap:8px;padding-bottom:6px;margin-left:-16px!important;margin-right:-16px!important;padding-left:16px;padding-right:16px;scrollbar-width:none}
.tabs::-webkit-scrollbar{display:none}
.tabs>*{flex:0 0 72%!important;scroll-snap-align:start;min-height:96px!important}
.hnode{padding:4px 8px!important;font-size:9px!important;letter-spacing:0.06em!important;min-height:28px!important}
.pf .chip{min-height:44px!important}
.term-in{font-size:16px}
.bubble{font-size:10px}
}
.bot{position:relative;flex:none;width:calc(var(--u)*16);height:calc(var(--u)*19);animation:bfloat 4.5s ease-in-out infinite;cursor:default}
.bot-ant{position:absolute;left:50%;top:0;width:calc(var(--u)*0.5);height:calc(var(--u)*2.6);background:#3A414C;transform:translateX(-50%)}
.bot-ant::after{content:'';position:absolute;left:50%;top:calc(var(--u)*-1.2);width:calc(var(--u)*1.7);height:calc(var(--u)*1.7);border-radius:50%;background:var(--acc);transform:translateX(-50%);animation:bpulse 2.4s ease-in-out infinite}
.bot-head{position:absolute;left:0;top:calc(var(--u)*2.5);width:100%;height:calc(var(--u)*10.4);background:#1C2027;border:1px solid #333A44;border-radius:calc(var(--u)*3.2)}
.bot-visor{position:absolute;left:calc(var(--u)*1.6);right:calc(var(--u)*1.6);top:calc(var(--u)*1.5);height:calc(var(--u)*5.2);background:#06080A;border-radius:calc(var(--u)*2.2);display:flex;align-items:center;justify-content:center;gap:calc(var(--u)*2.8)}
.bot-eye{display:block;width:calc(var(--u)*1.7);height:calc(var(--u)*2.5);border-radius:99px;background:var(--acc);box-shadow:0 0 calc(var(--u)*1.6) rgba(92,207,230,0.55);animation:bblink 5s infinite}
.bot-eye.happy{background:transparent;box-shadow:none;width:calc(var(--u)*2.4);height:calc(var(--u)*1.4);border:calc(var(--u)*0.6) solid var(--acc);border-bottom:0;border-radius:99px 99px 0 0;animation:none}
.bot-eye.err{background:#EF5A5A;box-shadow:0 0 calc(var(--u)*1.6) rgba(239,90,90,0.5);width:calc(var(--u)*2.4);height:calc(var(--u)*0.8);transform:rotate(14deg);animation:none}
.bot-eye.err+.bot-eye.err{transform:rotate(-14deg)}
.bot-eye.sleep{width:calc(var(--u)*2.4);height:calc(var(--u)*0.5);box-shadow:none;opacity:0.75;animation:none}
.bot-cheek{position:absolute;bottom:calc(var(--u)*1.5);width:calc(var(--u)*1.9);height:calc(var(--u)*0.9);border-radius:99px;background:rgba(157,140,255,0.5)}
.bot-mouth{position:absolute;left:50%;bottom:calc(var(--u)*1.1);width:calc(var(--u)*2.6);height:calc(var(--u)*1.3);border:calc(var(--u)*0.45) solid #77808C;border-top:0;border-radius:0 0 99px 99px;transform:translateX(-50%)}
.bot-arm{position:absolute;top:calc(var(--u)*13.4);width:calc(var(--u)*1.5);height:calc(var(--u)*4.2);background:#2A3039;border-radius:99px;transform-origin:50% 8%}
.bot-arm.l{left:calc(var(--u)*1.4);transform:rotate(22deg)}
.bot-arm.r{right:calc(var(--u)*1.4);transform:rotate(-22deg)}
.bot-body{position:absolute;left:calc(var(--u)*3.2);right:calc(var(--u)*3.2);top:calc(var(--u)*13.1);height:calc(var(--u)*5.6);background:#1C2027;border:1px solid #333A44;border-radius:calc(var(--u)*1.6) calc(var(--u)*1.6) calc(var(--u)*2.6) calc(var(--u)*2.6)}
.bot-light{position:absolute;left:50%;top:calc(var(--u)*1.5);width:calc(var(--u)*1.4);height:calc(var(--u)*1.4);border-radius:50%;background:#38D39F;transform:translateX(-50%)}
.bot:hover .bot-arm.r,.bot.waving .bot-arm.r{animation:bwave 0.9s ease-in-out 2}
@keyframes bwave{0%,100%{transform:rotate(-22deg)}50%{transform:rotate(-160deg)}}
@keyframes bfloat{0%,100%{transform:translateY(0)}50%{transform:translateY(calc(var(--u)*-0.8))}}
@keyframes bblink{0%,93%,100%{transform:scaleY(1)}96%{transform:scaleY(0.1)}}
@keyframes bpulse{0%,100%{opacity:1}50%{opacity:0.35}}
.bubble{position:relative;border:1px solid rgba(255,255,255,0.16);background:rgba(16,22,32,0.62);backdrop-filter:blur(16px);-webkit-backdrop-filter:blur(16px);box-shadow:inset 0 1px 0 rgba(255,255,255,0.2);border-radius:14px;padding:8px 12px;font-size:11px;letter-spacing:0.06em;line-height:1.5;color:#DCE3EC}
.bubble::before{content:'';position:absolute;left:-6px;bottom:14px;width:10px;height:10px;background:rgba(16,22,32,0.75);border-left:1px solid rgba(255,255,255,0.16);border-bottom:1px solid rgba(255,255,255,0.16);transform:rotate(45deg)}
</style>
</head>
<body>
<div id="app"></div>
<noscript><div style="max-width:720px;margin:0 auto;padding:48px 16px;color:#E7EAEE;font-family:system-ui,sans-serif">
<h1>Pawan Kumar — Software Engineer</h1><p>AI systems / Streaming / Infrastructure.</p>
<p>Building systems that think, stream, and scale.</p>
<p><a href="mailto:pawankr.workplace@gmail.com">pawankr.workplace@gmail.com</a> · <a href="https://www.linkedin.com/in/pawankr85">LinkedIn</a> · <a href="https://github.com/PawanKumar85">GitHub</a></p>
<p>Enable JavaScript to see the interactive portfolio.</p></div></noscript>
<template id="dc-tpl">
<div class="pf" style="--acc: {{accent}}; min-height: 100vh; color: #E7EAEE; font-family: 'Geist', ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; -webkit-font-smoothing: antialiased; position: relative; overflow-x: clip">

<a class="skip mono" href="#systems">Skip to content</a>

<!-- ============ NAV ============ -->
<header class="navwrap">
<div class="navglass">
<nav aria-label="Primary" style="padding: 0 20px; height: 58px; display: flex; align-items: center; gap: 24px">
<a href="#top" style="display: flex; align-items: center; gap: 10px; text-decoration: none; color: #F1F5F9">
<span aria-hidden="true" style="width: 24px; height: 24px; border-radius: 8px; border: 1px solid rgba(92,207,230,0.6); background: rgba(92,207,230,0.12); display: grid; place-items: center">
<span style="width: 6px; height: 6px; border-radius: 2px; background: var(--acc)"></span>
</span>
<span class="mono" style="font-size: 12px; letter-spacing: 0.16em; font-weight: 500">PAWAN KUMAR</span>
</a>
<div class="navwide" style="flex: 1; min-width: 0; justify-content: center; gap: 18px">
<sc-for list="{{nav}}" as="n" hint-placeholder-count="6">
<a class="navlink mono" href="{{n.href}}" style="text-decoration: none; color: #A9B4C2; font-size: 11px; letter-spacing: 0.1em; display: flex; gap: 5px; padding: 8px 0; white-space: nowrap"><span class="nx" style="color: #6B7787">{{n.num}}</span><span>{{n.label}}</span></a>
</sc-for>
</div>
<div style="flex: 1" class="navbtn"></div>
<div class="mono hidesm" style="display: flex; align-items: center; gap: 8px; font-size: 11px; letter-spacing: 0.14em; color: #A9B4C2; white-space: nowrap">
<span aria-hidden="true" style="width: 7px; height: 7px; border-radius: 50%; background: #38D39F; box-shadow: 0 0 0 3px rgba(56,211,159,0.2)"></span>
<span class="hidexl">SYSTEM ONLINE</span>
</div>
<a class="btnp mono hidesm" href="#hire" style="display: inline-flex; align-items: center; height: 36px; padding: 0 16px; background: var(--acc); color: #041016; text-decoration: none; font-size: 11px; letter-spacing: 0.14em; font-weight: 500; white-space: nowrap">HIRE ME</a>
<button class="navbtn mono chip" type="button" aria-expanded="{{menuExpanded}}" aria-controls="mobile-menu" onClick="{{toggleMenu}}" style="align-items: center; gap: 8px; height: 40px; padding: 0 14px; background: rgba(255,255,255,0.06); border: 1px solid rgba(255,255,255,0.16); color: #F1F5F9; font-size: 11px; letter-spacing: 0.14em; cursor: pointer">
<span>{{menuLabel}}</span>
</button>
</nav>
<sc-if value="{{menuOpen}}" hint-placeholder-val="{{ false }}">
<div id="mobile-menu" style="border-top: 1px solid rgba(255,255,255,0.12); padding: 8px 20px 20px; display: flex; flex-direction: column">
<sc-for list="{{nav}}" as="n" hint-placeholder-count="6">
<a class="mono" href="{{n.href}}" onClick="{{closeMenu}}" style="text-decoration: none; color: #F1F5F9; font-size: 13px; letter-spacing: 0.14em; display: flex; gap: 14px; padding: 14px 0; border-bottom: 1px solid rgba(255,255,255,0.08)"><span style="color: var(--acc)">{{n.num}}</span><span>{{n.label}}</span></a>
</sc-for>
<div class="mono" style="display: flex; align-items: center; gap: 8px; font-size: 11px; letter-spacing: 0.14em; color: #A9B4C2; padding-top: 16px">
<span aria-hidden="true" style="width: 7px; height: 7px; border-radius: 50%; background: #38D39F"></span><span>SYSTEM ONLINE</span>
<a href="#hire" onClick="{{closeMenu}}" class="btnp" style="margin-left: auto; display: inline-flex; align-items: center; min-height: 44px; padding: 0 18px; background: var(--acc); color: #041016; text-decoration: none; font-weight: 500">HIRE ME</a>
</div>
</div>
</sc-if>
</div>
</header>



<!-- ============ FOOTER ============ -->
<main id="top">

<!-- ============ HERO ============ -->
<section aria-labelledby="h-hero" style="max-width: 1320px; margin: 0 auto; padding: 64px 24px 0">
<div class="mono" style="display: flex; flex-wrap: wrap; gap: 8px 24px; font-size: 11px; letter-spacing: 0.14em; color: #77808C; padding-bottom: 20px; border-bottom: 1px solid #1B1F26">
<span>SYS.000 / ARCH-CORE</span>
<span>LAST UPDATED 2026.10</span>
<span style="display: flex; gap: 8px"><span>STATUS</span><span style="color: #38D39F">OPERATIONAL</span></span>
<span style="margin-left: auto" class="hidesm">UTC <span data-pp="utc">{{utc}}</span></span>
</div>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(520px, 100%), 1fr)); gap: 48px; padding-top: 48px; align-items: start">

<!-- left -->
<div style="display: flex; flex-direction: column; gap: 32px; min-width: 0">
<div class="mono" style="display: flex; flex-direction: column; gap: 6px; font-size: 12px; letter-spacing: 0.18em">
<span style="color: #E7EAEE">SOFTWARE ENGINEER</span>
<span style="color: var(--acc)">AI SYSTEMS / STREAMING / INFRASTRUCTURE</span>
</div>
<h1 id="h-hero" style="margin: 0; font-size: clamp(44px, 6vw, 84px); line-height: 0.98; letter-spacing: -0.035em; font-weight: 600; text-wrap: balance">Building Systems That <span style="position: relative; display: inline-block">Think,<sup class="mono" style="position: absolute; left: 100%; top: 0; margin-left: 2px; font-size: 12px; line-height: 1; letter-spacing: 0.1em; color: var(--acc); font-weight: 400">AI</sup></span> <span style="position: relative; display: inline-block">Stream,<sup class="mono" style="position: absolute; left: 100%; top: 0; margin-left: 2px; font-size: 12px; line-height: 1; letter-spacing: 0.1em; color: var(--acc); font-weight: 400">HLS</sup></span> and <span style="position: relative; display: inline-block">Scale.<sup class="mono" style="position: absolute; left: 100%; top: 0; margin-left: 2px; font-size: 12px; line-height: 1; letter-spacing: 0.1em; color: var(--acc); font-weight: 400">K8S</sup></span></h1>
<p style="margin: 0; max-width: 560px; font-size: 18px; line-height: 1.55; color: #9AA3AE; text-wrap: pretty">Software Engineer building AI systems, streaming infrastructure, observability platforms, and intelligent developer tools.</p>
<div style="display: flex; flex-wrap: wrap; gap: 12px">
<a class="btnp mono" href="#systems" style="display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 22px; background: var(--acc); color: #041016; text-decoration: none; font-size: 12px; letter-spacing: 0.16em; font-weight: 500">[ EXPLORE SYSTEMS ]</a>
<a class="btns mono" href="{{ghHref}}" style="display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 22px; border: 1px solid #2E343D; color: #C9CED5; text-decoration: none; font-size: 12px; letter-spacing: 0.16em">[ VIEW GITHUB ]</a>
</div>

<!-- telemetry -->
<div style="display: flex; flex-direction: column">
<div aria-hidden="true" style="display: flex; align-items: flex-end; gap: 14px; padding-left: 16px; margin-bottom: -2px">
<div class="bot" style="--u: 3.5px">
<span class="bot-ant"></span>
<span class="bot-arm l"></span><span class="bot-arm r"></span>
<span class="bot-body"><span class="bot-light"></span></span>
<span class="bot-head"><span class="bot-visor"><span class="bot-eye"></span><span class="bot-eye"></span></span><span class="bot-cheek" style="left: calc(var(--u) * 1.3)"></span><span class="bot-cheek" style="right: calc(var(--u) * 1.3)"></span><span class="bot-mouth"></span></span>
</div>
<div class="bubble mono" style="margin-bottom: 18px">SENTINEL-01 · all services green · up <span data-pp="uptime">{{uptime}}</span></div>
</div>
<div class="glass" style="max-width: 560px; overflow: hidden">
<div class="mono" style="display: flex; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,0.1); font-size: 11px; letter-spacing: 0.14em; color: #8A96A6">
<span>SYSTEM STATUS</span><span>TEL-00</span>
</div>
<div class="mono" style="display: flex; flex-direction: column; padding: 8px 16px; font-size: 12px; letter-spacing: 0.1em">
<sc-for list="{{status}}" as="s" hint-placeholder-count="5">
<div style="display: flex; align-items: center; gap: 12px; padding: 7px 0; border-bottom: 1px dashed rgba(255,255,255,0.08)">
<span style="color: #D5DCE6; flex: 1">{{s.k}}</span>
<span style="color: #6B7787" class="hidesm">{{s.id}}</span>
<span aria-hidden="true" style="width: 6px; height: 6px; border-radius: 50%; background: #38D39F; box-shadow: 0 0 8px rgba(56,211,159,0.5)"></span>
<span style="color: #38D39F; width: 56px">ONLINE</span>
</div>
</sc-for>
<div style="display: flex; gap: 12px; padding: 10px 0 4px; color: #8A96A6; font-size: 11px">
<span style="flex: 1">SESSION UPTIME</span><span style="color: #E2E8F0" data-pp="uptime">{{uptime}}</span>
</div>
</div>
</div>
</div>
</div>

<!-- right: engine graph -->
<div style="display: flex; flex-direction: column; gap: 16px; min-width: 0">
<div class="glass" style="position: relative; width: 100%; max-width: 580px; aspect-ratio: 1 / 1; margin: 0 auto; overflow: hidden" role="group" aria-label="Engine topology. Select a node for details.">
<div class="mono" style="position: absolute; left: 16px; top: 14px; font-size: 10px; letter-spacing: 0.14em; color: #6B7787">TOPOLOGY / ENGINE</div>
<div class="mono" style="position: absolute; right: 16px; top: 14px; font-size: 10px; letter-spacing: 0.14em; color: #6B7787">08 NODES</div>
<div class="mono" style="position: absolute; left: 16px; bottom: 14px; font-size: 10px; letter-spacing: 0.14em; color: #6B7787">X 0.00 / Y 0.00</div>
<svg data-pp="hero-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" style="position: absolute; inset: 0; width: 100%; height: 100%">
<circle cx="50" cy="50" r="38" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="0.3"></circle>
<circle cx="50" cy="50" r="22" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="0.3"></circle>
<line class="{{lc0}}" x1="50" y1="50" x2="50" y2="12" vector-effect="non-scaling-stroke"></line>
<line class="{{lc1}}" x1="50" y1="50" x2="76.87" y2="23.13" vector-effect="non-scaling-stroke"></line>
<line class="{{lc2}}" x1="50" y1="50" x2="88" y2="50" vector-effect="non-scaling-stroke"></line>
<line class="{{lc3}}" x1="50" y1="50" x2="76.87" y2="76.87" vector-effect="non-scaling-stroke"></line>
<line class="{{lc4}}" x1="50" y1="50" x2="50" y2="88" vector-effect="non-scaling-stroke"></line>
<line class="{{lc5}}" x1="50" y1="50" x2="23.13" y2="76.87" vector-effect="non-scaling-stroke"></line>
<line class="{{lc6}}" x1="50" y1="50" x2="12" y2="50" vector-effect="non-scaling-stroke"></line>
<line class="{{lc7}}" x1="50" y1="50" x2="23.13" y2="23.13" vector-effect="non-scaling-stroke"></line>
</svg>
<button type="button" onClick="{{resetHero}}" onFocus="{{resetHero}}" aria-label="Engine core" class="mono glass-soft" style="position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%); width: 26%; aspect-ratio: 1 / 1; border-radius: 22px; border: 1px solid rgba(92,207,230,0.65); background: rgba(14,26,36,0.72); color: #F1F5F9; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; cursor: pointer; padding: 0; box-shadow: inset 0 1px 0 rgba(255,255,255,0.3), 0 0 30px rgba(92,207,230,0.18)">
<span style="font-size: 9px; letter-spacing: 0.16em; color: #8A96A6">ARCH-CORE</span>
<span style="font-size: clamp(12px, 1.6vw, 16px); letter-spacing: 0.16em; font-weight: 500">ENGINE</span>
<span style="font-size: 9px; letter-spacing: 0.14em; color: #38D39F">● LIVE</span>
</button>
<sc-for list="{{heroNodes}}" as="n" hint-placeholder-count="8">
<button type="button" class="mono hov hnode" aria-pressed="{{n.pressed}}" onMouseEnter="{{n.pick}}" onFocus="{{n.pick}}" onClick="{{n.pick}}" style="position: absolute; left: {{n.x}}%; top: {{n.y}}%; transform: translate(-50%, -50%); min-height: 34px; padding: 6px 12px; font-size: clamp(10px, 1.1vw, 12px); letter-spacing: 0.12em; white-space: nowrap; cursor: pointer; border-radius: 999px; backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px); {{n.style}}">{{n.k}}</button>
</sc-for>
</div>
<!-- inspector -->
<div aria-live="polite" class="glass-soft" style="max-width: 580px; width: 100%; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(150px, 100%), 1fr)); gap: 1px; border-radius: 16px">
<div style="padding: 14px 16px; display: flex; flex-direction: column; gap: 6px">
<span class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C">NODE / {{insp.id}}</span>
<span class="mono" style="font-size: 14px; letter-spacing: 0.12em; color: var(--acc)">{{insp.k}}</span>
</div>
<div style="padding: 14px 16px; display: flex; flex-direction: column; gap: 6px">
<span class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C">ROLE</span>
<span style="font-size: 13px; line-height: 1.45; color: #C9CED5">{{insp.role}}</span>
</div>
<div style="padding: 14px 16px; display: flex; flex-direction: column; gap: 6px">
<span class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C">TECHNOLOGY</span>
<span style="font-size: 13px; line-height: 1.45; color: #C9CED5">{{insp.tech}}</span>
</div>
</div>
</div>
</div>

<!-- counters + scroll -->
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr)); margin-top: 56px; border-top: 1px solid #1B1F26; border-bottom: 1px solid #1B1F26">
<sc-for list="{{counters}}" as="c" hint-placeholder-count="4">
<div style="padding: 22px 0; display: flex; align-items: baseline; gap: 14px">
<span style="font-size: 40px; font-weight: 500; letter-spacing: -0.03em; font-variant-numeric: tabular-nums">{{c.v}}</span>
<span class="mono" style="font-size: 11px; letter-spacing: 0.14em; color: #77808C">{{c.k}}</span>
</div>
</sc-for>
</div>
<a href="#about" class="mono navlink" style="display: flex; align-items: center; gap: 12px; padding: 24px 0 0; font-size: 11px; letter-spacing: 0.16em; color: #77808C; text-decoration: none; width: max-content">
<span class="scrollcue" aria-hidden="true" style="display: inline-block; width: 1px; height: 22px; background: var(--acc)"></span>
<span>SCROLL / ENGINEERING PHILOSOPHY</span>
</a>
</section>

<!-- ============ PHILOSOPHY / ABOUT ============ -->
<section id="about" aria-labelledby="h-about" style="max-width: 1320px; margin: 0 auto; padding: 120px 24px 0">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: var(--acc)">07</span><span>ABOUT</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>PRINCIPLES</span>
</div>
<h2 id="h-about" class="rv" style="margin: 28px 0 0; font-size: clamp(28px, 3.4vw, 44px); letter-spacing: -0.02em; font-weight: 600">Engineering Philosophy</h2>
<div style="margin-top: 40px; display: flex; flex-direction: column">
<sc-for list="{{principles}}" as="p" hint-placeholder-count="5">
<div class="rv" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 12px 48px; padding: 32px 0; border-top: 1px solid #1B1F26">
<div class="mono" style="display: flex; flex-direction: column; gap: 8px; font-size: 11px; letter-spacing: 0.14em">
<span style="color: var(--acc)">{{p.id}}</span>
<span style="color: #77808C; line-height: 1.6">{{p.note}}</span>
</div>
<p class="span2" style="margin: 0; font-size: clamp(24px, 3vw, 40px); line-height: 1.15; letter-spacing: -0.02em; font-weight: 500; text-wrap: balance">{{p.text}}</p>
</div>
</sc-for>
</div>
</section>

<!-- ============ SYSTEMS ============ -->
<section id="systems" aria-labelledby="h-systems" style="max-width: 1320px; margin: 0 auto; padding: 120px 24px 0">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: var(--acc)">01</span><span>SYSTEMS</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>SYS.001 — SYS.005</span>
</div>
<div class="rv" style="display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 20px; margin-top: 28px">
<h2 id="h-systems" style="margin: 0; font-size: clamp(36px, 5vw, 64px); letter-spacing: -0.03em; font-weight: 600; line-height: 1">SYSTEMS I BUILD</h2>
<button type="button" class="mono btns" aria-pressed="{{flowPressed}}" onClick="{{toggleFlow}}" style="display: inline-flex; align-items: center; gap: 10px; min-height: 44px; padding: 0 16px; background: transparent; border: 1px solid #262B33; color: #C9CED5; font-size: 11px; letter-spacing: 0.14em; cursor: pointer">
<span aria-hidden="true" style="width: 7px; height: 7px; border-radius: 50%; {{flowDot}}"></span>
<span>{{flowLabel}}</span>
</button>
</div>

<!-- system selector cards -->
<div class="tabs" role="group" aria-label="Select a system" style="margin-top: 36px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(220px, 100%), 1fr)); gap: 8px">
<sc-for list="{{projects}}" as="p" hint-placeholder-count="5">
<button type="button" class="hov" aria-pressed="{{p.pressed}}" onClick="{{p.pick}}" style="text-align: left; cursor: pointer; padding: 16px; min-height: 112px; display: flex; flex-direction: column; justify-content: space-between; gap: 14px; font-family: inherit; {{p.tabStyle}}">
<span class="mono" style="display: flex; justify-content: space-between; font-size: 10px; letter-spacing: 0.14em; color: #77808C"><span>{{p.id}}</span><span>{{p.code}}</span></span>
<span style="font-size: 15px; font-weight: 600; letter-spacing: 0.01em; line-height: 1.25">{{p.title}}</span>
</button>
</sc-for>
</div>

<!-- active system -->
<article aria-live="polite" class="glass" style="margin-top: 16px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(440px, 100%), 1fr)); overflow: hidden">
<!-- pipeline -->
<div class="pipe" style="padding: 28px 24px 32px; min-width: 0">
<div class="mono" style="display: flex; justify-content: space-between; font-size: 10px; letter-spacing: 0.14em; color: #77808C; margin-bottom: 24px">
<span>DATA PATH / {{cur.code}}</span><span>{{cur.stageCount}} STAGES</span>
</div>
<div data-pp="pipe" style="display: flex; flex-direction: column; align-items: center">
<sc-for list="{{cur.rows}}" as="r" hint-placeholder-count="6">
<div class="{{r.cls}}" style="display: flex; flex-direction: column; align-items: center; width: 100%">
<div style="display: flex; justify-content: center; gap: 8px; width: 100%; max-width: 420px">
<sc-for list="{{r.nodes}}" as="n" hint-placeholder-count="1">
<div class="mono pipe-node" style="flex: 1 1 0; max-width: 300px; min-height: 40px; display: flex; align-items: center; justify-content: center; text-align: center; padding: 8px 10px; font-size: 11px; letter-spacing: 0.12em; line-height: 1.3">{{n.k}}</div>
</sc-for>
</div>
<sc-if value="{{r.wire}}" hint-placeholder-val="{{ true }}">
<div class="{{wireCls}}" style="height: 18px"></div>
</sc-if>
</div>
</sc-for>
</div>
</div>
<!-- detail -->
<div style="padding: 28px 28px 32px; display: flex; flex-direction: column; gap: 24px; min-width: 0">
<div class="mono" style="display: flex; flex-wrap: wrap; gap: 8px 20px; font-size: 10px; letter-spacing: 0.14em; color: #77808C">
<span style="color: var(--acc)">{{cur.id}}</span><span>{{cur.domain}}</span>
</div>
<div style="display: flex; flex-direction: column; gap: 12px">
<h3 style="margin: 0; font-size: clamp(26px, 2.8vw, 36px); letter-spacing: -0.02em; font-weight: 600; line-height: 1.1">{{cur.title}}</h3>
<p style="margin: 0; font-size: 17px; line-height: 1.55; color: #9AA3AE; max-width: 560px">{{cur.desc}}</p>
</div>
<div class="glass-soft" style="padding: 20px; display: flex; flex-direction: column; gap: 10px">
<span class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C">THESIS</span>
<p style="margin: 0; font-size: clamp(20px, 2.2vw, 28px); line-height: 1.2; letter-spacing: -0.015em; font-weight: 500"><sc-for list="{{cur.thesis}}" as="t" hint-placeholder-count="1"><span style="{{t.style}}">{{t.t}}</span></sc-for></p>
<p style="margin: 0; font-size: 14px; line-height: 1.55; color: #9AA3AE">{{cur.thesisNote}}</p>
</div>
<div>
<div class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C; padding-bottom: 10px; border-bottom: 1px solid #1B1F26">{{cur.sideTitle}}</div>
<dl style="margin: 0; display: flex; flex-direction: column">
<sc-for list="{{cur.side}}" as="s" hint-placeholder-count="6">
<div class="kv" style="display: grid; grid-template-columns: minmax(0, 190px) minmax(0, 1fr); gap: 16px; padding: 10px 0; border-bottom: 1px dashed #161A20">
<dt class="mono" style="font-size: 11px; letter-spacing: 0.12em; color: #C9CED5">{{s.k}}</dt>
<dd style="margin: 0; font-size: 13px; line-height: 1.5; color: #9AA3AE">{{s.v}}</dd>
</div>
</sc-for>
</dl>
</div>
<sc-if value="{{cur.hasResults}}" hint-placeholder-val="{{ false }}">
<div style="border: 1px solid #1B1F26">
<div class="mono" style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 8px; padding: 10px 14px; border-bottom: 1px solid #1B1F26; font-size: 10px; letter-spacing: 0.14em; color: #77808C"><span>EXAMPLE QUERY / ILLUSTRATIVE</span><span>TOP 3</span></div>
<div class="mono" style="padding: 12px 14px; font-size: 12px; color: #E7EAEE; border-bottom: 1px solid #1B1F26"><span style="color: var(--acc)">?</span> where do we explain segment freshness</div>
<sc-for list="{{cur.results}}" as="h" hint-placeholder-count="3">
<div style="display: flex; gap: 14px; padding: 10px 14px; border-bottom: 1px dashed #161A20; align-items: baseline">
<span class="mono" style="font-size: 11px; color: var(--acc); white-space: nowrap">{{h.ts}}</span>
<span style="font-size: 13px; line-height: 1.5; color: #9AA3AE; flex: 1">{{h.text}}</span>
</div>
</sc-for>
</div>
</sc-if>
</div>
</article>
</section>

<!-- ============ PROJECTS ============ -->
<section id="projects" aria-labelledby="h-projects" style="max-width: 1320px; margin: 0 auto; padding: 120px 24px 0">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: var(--acc)">02</span><span>PROJECTS</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>PRJ-01 — PRJ-05</span>
</div>
<div class="rv" style="display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 20px; margin-top: 28px">
<h2 id="h-projects" style="margin: 0; font-size: clamp(36px, 5vw, 64px); letter-spacing: -0.03em; font-weight: 600; line-height: 1">PROJECTS</h2>
<p style="margin: 0; font-size: 15px; color: #9AA3AE; max-width: 460px; line-height: 1.55">Products and tools, shipped or in progress. The systems above describe architectures; these are the builds.</p>
</div>
<div style="margin-top: 36px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr)); gap: 16px">
<sc-for list="{{work}}" as="w" hint-placeholder-count="5">
<article class="hov rv glass" style="padding: 24px; display: flex; flex-direction: column; gap: 18px; color: #D5DCE6; {{w.span}}">
<div class="mono" style="display: flex; justify-content: space-between; align-items: center; gap: 12px; font-size: 10px; letter-spacing: 0.14em; color: #77808C">
<span>{{w.id}} / {{w.kind}}</span>
<span style="display: flex; align-items: center; gap: 6px; padding: 3px 8px; {{w.statusStyle}}"><span aria-hidden="true" style="width: 6px; height: 6px; border-radius: 50%; {{w.dot}}"></span>{{w.status}}</span>
</div>
<div style="display: flex; flex-direction: column; gap: 10px">
<h3 style="margin: 0; font-size: clamp(22px, 2.4vw, 30px); letter-spacing: -0.02em; font-weight: 600; line-height: 1.15; color: #E7EAEE">{{w.title}}</h3>
<p style="margin: 0; font-size: 15px; line-height: 1.55; color: #9AA3AE; max-width: 640px">{{w.desc}}</p>
</div>
<ul style="list-style: none; margin: 0; padding: 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(280px, 100%), 1fr)); gap: 8px 24px">
<sc-for list="{{w.points}}" as="pt" hint-placeholder-count="3">
<li style="display: flex; gap: 10px; font-size: 13px; line-height: 1.5; color: #C9CED5"><span aria-hidden="true" style="flex: none; width: 5px; height: 5px; margin-top: 7px; background: var(--acc)"></span><span>{{pt.t}}</span></li>
</sc-for>
</ul>
<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: auto">
<sc-for list="{{w.stack}}" as="sk" hint-placeholder-count="4">
<span class="mono" style="font-size: 11px; padding: 4px 8px; border: 1px solid #262B33; color: #9AA3AE">{{sk.t}}</span>
</sc-for>
</div>
<sc-if value="{{w.hasUrl}}" hint-placeholder-val="{{ false }}">
<a class="mono" href="{{w.url}}" style="font-size: 11px; letter-spacing: 0.14em; text-decoration: none; display: inline-flex; align-items: center; min-height: 32px; width: max-content">VISIT {{w.urlLabel}} ↗</a>
</sc-if>
</article>
</sc-for>
</div>
</section>

<!-- ============ HIRE ME ============ -->
<section id="hire" aria-labelledby="h-hire" style="max-width: 1320px; margin: 0 auto; padding: 120px 24px 0">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: var(--acc)">02.B</span><span>HIRE ME</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>HIRE-01</span>
</div>
<div style="margin-top: 36px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(500px, 100%), 1fr)); gap: 48px; align-items: start">

<!-- pitch -->
<div style="display: flex; flex-direction: column; gap: 28px; min-width: 0">
<span class="mono rv" style="display: inline-flex; align-items: center; gap: 8px; width: max-content; padding: 6px 10px; font-size: 11px; letter-spacing: 0.14em; {{availStyle}}"><span aria-hidden="true" style="width: 7px; height: 7px; border-radius: 50%; {{availDot}}"></span>{{availLabel}}</span>
<h2 id="h-hire" class="rv" style="margin: 0; font-size: clamp(40px, 6vw, 80px); letter-spacing: -0.035em; font-weight: 600; line-height: 0.98">HIRE ME</h2>
<p class="rv" style="margin: 0; font-size: 18px; line-height: 1.55; color: #9AA3AE; max-width: 560px; text-wrap: pretty">Need someone who can design the system, build it, and keep it observable once it is live? I work across AI, streaming and backend infrastructure.</p>
<div class="rv">
<div class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C; padding-bottom: 10px; border-bottom: 1px solid #1B1F26">WHAT I BRING</div>
<ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column">
<sc-for list="{{bring}}" as="b" hint-placeholder-count="4">
<li style="display: grid; grid-template-columns: 44px minmax(0, 1fr); gap: 12px; padding: 14px 0; border-bottom: 1px dashed #161A20">
<span class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: var(--acc); padding-top: 3px">{{b.id}}</span>
<span style="display: flex; flex-direction: column; gap: 4px"><span style="font-size: 15px; font-weight: 600; color: #E7EAEE">{{b.k}}</span><span style="font-size: 13px; line-height: 1.5; color: #9AA3AE">{{b.v}}</span></span>
</li>
</sc-for>
</ul>
</div>
<div class="rv">
<div class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C; padding-bottom: 12px">ROLES I FIT</div>
<div style="display: flex; flex-wrap: wrap; gap: 6px">
<sc-for list="{{roles}}" as="r" hint-placeholder-count="5">
<span class="mono" style="font-size: 12px; padding: 7px 11px; border: 1px solid #262B33; color: #C9CED5">{{r.t}}</span>
</sc-for>
</div>
</div>
</div>

<!-- brief composer -->
<div class="rv glass" style="min-width: 0; overflow: hidden">
<div class="mono" style="display: flex; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,0.1); font-size: 10px; letter-spacing: 0.14em; color: #8A96A6"><span>COMPOSE A BRIEF</span><span>3 STEPS</span></div>
<div style="padding: 20px 20px 24px; display: flex; flex-direction: column; gap: 24px">
<div aria-hidden="true" style="display: flex; align-items: flex-end; gap: 14px">
<div class="bot" style="--u: 3.4px">
<span class="bot-ant"></span>
<span class="bot-arm l"></span><span class="bot-arm r"></span>
<span class="bot-body"><span class="bot-light"></span></span>
<span class="bot-head"><span class="bot-visor"><span class="{{hireEye}}"></span><span class="{{hireEye}}"></span></span><span class="bot-cheek" style="left: calc(var(--u) * 1.3)"></span><span class="bot-cheek" style="right: calc(var(--u) * 1.3)"></span><span class="bot-mouth"></span></span>
</div>
<div class="bubble mono" style="margin-bottom: 16px">{{hireSay}}</div>
</div>

<fieldset style="border: 0; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px">
<legend class="mono" style="padding: 0 0 10px; font-size: 11px; letter-spacing: 0.14em; color: #C9CED5"><span style="color: var(--acc)">01</span>  WHAT DO YOU NEED?</legend>
<div style="display: flex; flex-wrap: wrap; gap: 6px">
<sc-for list="{{needs}}" as="n" hint-placeholder-count="6">
<button type="button" class="chip mono" aria-pressed="{{n.pressed}}" onClick="{{n.pick}}" style="min-height: 40px; padding: 0 12px; font-size: 12px; cursor: pointer; {{n.style}}">{{n.mark}} {{n.k}}</button>
</sc-for>
</div>
</fieldset>

<fieldset style="border: 0; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 10px">
<legend class="mono" style="padding: 0 0 10px; font-size: 11px; letter-spacing: 0.14em; color: #C9CED5"><span style="color: var(--acc)">02</span>  ENGAGEMENT</legend>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(120px, 100%), 1fr)); gap: 6px">
<sc-for list="{{engs}}" as="e" hint-placeholder-count="3">
<button type="button" class="chip mono" aria-pressed="{{e.pressed}}" onClick="{{e.pick}}" style="min-height: 44px; padding: 0 12px; font-size: 12px; letter-spacing: 0.08em; cursor: pointer; {{e.style}}">{{e.k}}</button>
</sc-for>
</div>
</fieldset>

<div style="display: flex; flex-direction: column; gap: 10px">
<span class="mono" style="font-size: 11px; letter-spacing: 0.14em; color: #C9CED5"><span style="color: var(--acc)">03</span>  PREVIEW</span>
<pre class="mono glass-soft" aria-live="polite" style="margin: 0; padding: 14px; font-size: 12px; line-height: 1.6; color: #B6C0CE; white-space: pre-wrap; word-break: break-word">{{briefPreview}}</pre>
</div>

<div style="display: flex; flex-wrap: wrap; gap: 10px">
<a class="btnp mono" href="{{briefHref}}" style="display: inline-flex; align-items: center; min-height: 48px; padding: 0 22px; background: var(--acc); color: #041016; text-decoration: none; font-size: 12px; letter-spacing: 0.16em; font-weight: 500">[ SEND BRIEF ]</a>
<a class="btns mono" href="{{liHref}}" style="display: inline-flex; align-items: center; min-height: 48px; padding: 0 18px; border: 1px solid #2E343D; color: #C9CED5; text-decoration: none; font-size: 12px; letter-spacing: 0.16em">[ LINKEDIN ]</a>
<sc-if value="{{hasResume}}" hint-placeholder-val="{{ false }}">
<a class="btns mono" href="{{resumeHref}}" style="display: inline-flex; align-items: center; min-height: 48px; padding: 0 18px; border: 1px solid #2E343D; color: #C9CED5; text-decoration: none; font-size: 12px; letter-spacing: 0.16em">[ RÉSUMÉ ↓ ]</a>
</sc-if>
</div>
<p class="mono" style="margin: 0; font-size: 11px; color: #77808C; line-height: 1.5">Opens your email app with the brief filled in, addressed to {{emailAddr}}.</p>
</div>
</div>
</div>
</section>

<!-- ============ ARCHITECTURE LAB ============ -->
<section id="lab" aria-labelledby="h-lab" style="max-width: 1320px; margin: 0 auto; padding: 120px 24px 0">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: var(--acc)">03</span><span>ARCHITECTURE</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>LAB-01 / REQUEST PATH</span>
</div>
<div class="rv" style="display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 20px; margin-top: 28px">
<div style="display: flex; flex-direction: column; gap: 12px">
<h2 id="h-lab" style="margin: 0; font-size: clamp(36px, 5vw, 64px); letter-spacing: -0.03em; font-weight: 600; line-height: 1">ARCHITECTURE LAB</h2>
<p style="margin: 0; font-size: 16px; color: #9AA3AE; max-width: 560px; line-height: 1.55">Select any node to inspect it. Run a trace to follow one request through routing, retrieval, observability and QoE scoring.</p>
</div>
<button type="button" class="btnp mono" onClick="{{runTrace}}" style="display: inline-flex; align-items: center; gap: 10px; min-height: 48px; padding: 0 22px; background: var(--acc); color: #041016; border: 0; font-size: 12px; letter-spacing: 0.16em; font-weight: 500; cursor: pointer">{{traceBtn}}</button>
</div>

<div style="margin-top: 36px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(380px, 100%), 1fr)); gap: 16px; align-items: start">
<!-- diagram -->
<div class="span2 glass" style="min-width: 0; padding: 28px 20px 32px">
<div class="mono" style="display: flex; justify-content: space-between; font-size: 10px; letter-spacing: 0.14em; color: #77808C; margin-bottom: 24px"><span>TOPOLOGY / 09 NODES</span><span>{{traceState}}</span></div>
<div style="display: flex; flex-direction: column; align-items: center">
<sc-for list="{{labRows}}" as="r" hint-placeholder-count="6">
<div style="display: flex; flex-direction: column; align-items: center; width: 100%">
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(130px, 100%), 1fr)); gap: 8px; width: 100%; {{r.width}}">
<sc-for list="{{r.nodes}}" as="n" hint-placeholder-count="1">
<button type="button" class="mono hov" aria-pressed="{{n.pressed}}" onClick="{{n.pick}}" style="min-height: 52px; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 8px; cursor: pointer; {{n.style}}">
<span style="font-size: 9px; letter-spacing: 0.14em; color: #77808C">{{n.id}}</span>
<span style="font-size: 12px; letter-spacing: 0.12em">{{n.k}}</span>
</button>
</sc-for>
</div>
<sc-if value="{{r.wire}}" hint-placeholder-val="{{ true }}">
<div style="display: flex; align-items: center; gap: 10px; height: 34px">
<span class="mono" style="font-size: 9px; letter-spacing: 0.12em; color: #5A626D; width: 90px; text-align: right">{{r.proto}}</span>
<div class="{{wireCls}}" style="height: 34px; margin: 0"></div>
<span style="width: 90px"></span>
</div>
</sc-if>
</div>
</sc-for>
</div>
</div>
<!-- inspector + trace -->
<div style="display: flex; flex-direction: column; gap: 16px; min-width: 0">
<div aria-live="polite" class="glass">
<div class="mono" style="display: flex; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,0.1); font-size: 10px; letter-spacing: 0.14em; color: #8A96A6"><span>INSPECTOR</span><span>{{labNode.id}}</span></div>
<dl style="margin: 0; padding: 6px 16px 14px; display: flex; flex-direction: column">
<div style="padding: 10px 0; border-bottom: 1px dashed #161A20"><dt class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C">NODE</dt><dd class="mono" style="margin: 6px 0 0; font-size: 15px; letter-spacing: 0.12em; color: var(--acc)">{{labNode.full}}</dd></div>
<div style="padding: 10px 0; border-bottom: 1px dashed #161A20"><dt class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C">ROLE</dt><dd style="margin: 6px 0 0; font-size: 14px; color: #E7EAEE">{{labNode.role}}</dd></div>
<div style="padding: 10px 0; border-bottom: 1px dashed #161A20"><dt class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C">TECHNOLOGY</dt><dd style="margin: 6px 0 0; font-size: 14px; color: #E7EAEE">{{labNode.tech}}</dd></div>
<div style="padding: 10px 0"><dt class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C">USED FOR</dt><dd style="margin: 6px 0 0; font-size: 14px; line-height: 1.5; color: #9AA3AE">{{labNode.used}}</dd></div>
</dl>
</div>
<div class="glass-soft" style="border-radius: 18px">
<div class="mono" style="display: flex; justify-content: space-between; padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,0.1); font-size: 10px; letter-spacing: 0.14em; color: #8A96A6"><span>TRACE LOG</span><span style="color: #F2B544">SIMULATED</span></div>
<div class="mono" role="log" aria-live="polite" style="padding: 12px 16px; min-height: 184px; display: flex; flex-direction: column; gap: 6px; font-size: 11px; line-height: 1.5">
<sc-if value="{{traceIdle}}" hint-placeholder-val="{{ true }}">
<span style="color: #5A626D">no trace running. press RUN TRACE.</span>
</sc-if>
<sc-for list="{{traceLog}}" as="l" hint-placeholder-count="0">
<div style="display: flex; gap: 10px"><span style="color: #5A626D; white-space: nowrap">{{l.t}}</span><span style="color: #C9CED5; word-break: break-word">{{l.text}}</span></div>
</sc-for>
</div>
</div>
</div>
</div>
</section>

<!-- ============ SKILLS ============ -->
<section id="skills" aria-labelledby="h-skills" style="max-width: 1320px; margin: 0 auto; padding: 120px 24px 0">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: var(--acc)">04</span><span>SKILLS</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>CAPABILITIES / 08</span>
</div>
<div class="rv" style="display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 20px; margin-top: 28px">
<h2 id="h-skills" style="margin: 0; font-size: clamp(36px, 5vw, 64px); letter-spacing: -0.03em; font-weight: 600; line-height: 1">SKILLS</h2>
<p style="margin: 0; font-size: 15px; color: #9AA3AE; max-width: 460px; line-height: 1.55">Capabilities, each linked to the work that shows it. Specific tools are in the matrix below.</p>
</div>
<div style="margin-top: 36px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(290px, 100%), 1fr)); gap: 12px">
<sc-for list="{{skills}}" as="k" hint-placeholder-count="8">
<div class="rv glass" style="padding: 22px; display: flex; flex-direction: column; gap: 16px">
<span class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: var(--acc)">{{k.id}}</span>
<h3 style="margin: 0; font-size: 19px; font-weight: 600; letter-spacing: -0.01em; color: #E7EAEE">{{k.k}}</h3>
<ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px">
<sc-for list="{{k.items}}" as="it" hint-placeholder-count="3">
<li style="font-size: 13px; line-height: 1.5; color: #9AA3AE; padding-left: 14px; border-left: 1px solid #262B33">{{it.t}}</li>
</sc-for>
</ul>
<div style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px; margin-top: auto; padding-top: 12px; border-top: 1px dashed #1B1F26">
<span class="mono" style="font-size: 9px; letter-spacing: 0.14em; color: #5A626D; margin-right: 4px">EVIDENCE</span>
<sc-for list="{{k.ev}}" as="e" hint-placeholder-count="2">
<a class="chip mono" href="{{e.href}}" onClick="{{e.pick}}" style="font-size: 10px; letter-spacing: 0.08em; padding: 4px 7px; border: 1px solid #262B33; color: #C9CED5; text-decoration: none">{{e.k}}</a>
</sc-for>
</div>
</div>
</sc-for>
</div>
</section>

<!-- ============ STACK ============ -->
<section id="stack" aria-labelledby="h-stack" style="max-width: 1320px; margin: 0 auto; padding: 120px 24px 0">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: var(--acc)">04.B</span><span>STACK</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>{{techCount}} ENTRIES / 06 LAYERS</span>
</div>
<div class="rv" style="display: flex; flex-wrap: wrap; align-items: end; justify-content: space-between; gap: 20px; margin-top: 28px">
<h2 id="h-stack" style="margin: 0; font-size: clamp(36px, 5vw, 64px); letter-spacing: -0.03em; font-weight: 600; line-height: 1">TECH MATRIX</h2>
<p style="margin: 0; font-size: 15px; color: #9AA3AE; max-width: 420px; line-height: 1.55">Select a technology to see which systems on this page it belongs to.</p>
</div>
<!-- selection readout -->
<div aria-live="polite" class="mono glass-soft" style="margin-top: 28px; padding: 14px 16px; display: flex; flex-wrap: wrap; gap: 8px 28px; font-size: 11px; letter-spacing: 0.12em; align-items: baseline">
<span style="color: #8A96A6">SELECTED</span>
<span style="color: var(--acc); font-size: 13px">{{techSel.name}}</span>
<span style="color: #8A96A6">LAYER <span style="color: #E2E8F0">{{techSel.cat}}</span></span>
<span style="color: #8A96A6; flex: 1 1 320px">RELATED <span style="color: #E2E8F0">{{techSel.rel}}</span></span>
</div>
<div style="margin-top: 12px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(300px, 100%), 1fr)); gap: 12px">
<sc-for list="{{stack}}" as="c" hint-placeholder-count="6">
<div class="rv glass" style="padding: 20px; display: flex; flex-direction: column; gap: 18px">
<div class="mono" style="display: flex; justify-content: space-between; align-items: baseline; font-size: 10px; letter-spacing: 0.14em; color: #77808C">
<span style="color: #E7EAEE; font-size: 12px; letter-spacing: 0.16em">{{c.name}}</span>
<span>{{c.id}} / {{c.count}}</span>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 6px">
<sc-for list="{{c.items}}" as="t" hint-placeholder-count="5">
<button type="button" class="chip mono" aria-pressed="{{t.pressed}}" onClick="{{t.pick}}" style="min-height: 36px; padding: 0 12px; font-size: 12px; letter-spacing: 0.04em; cursor: pointer; {{t.style}}">{{t.name}}</button>
</sc-for>
</div>
</div>
</sc-for>
</div>
</section>

<!-- ============ EXPERIENCE + EDUCATION ============ -->
<div style="max-width: 1320px; margin: 0 auto; padding: 120px 24px 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(520px, 100%), 1fr)); gap: 64px 48px; align-items: start">

<section id="experience" aria-labelledby="h-exp" style="grid-column: span 1">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: var(--acc)">05</span><span>EXPERIENCE</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>LOG</span>
</div>
<h2 id="h-exp" class="rv" style="margin: 28px 0 28px; font-size: clamp(30px, 3.6vw, 48px); letter-spacing: -0.025em; font-weight: 600; line-height: 1.05">Experience</h2>
<ol style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column">
<sc-for list="{{experience}}" as="x" hint-placeholder-count="2">
<li class="rv" style="border-top: 1px solid #1B1F26; padding: 24px 0; display: flex; flex-wrap: wrap; gap: 14px 28px">
<div class="mono" style="flex: 0 0 150px; display: flex; flex-direction: column; gap: 10px; font-size: 10px; letter-spacing: 0.14em">
<span style="color: var(--acc)">{{x.id}}</span>
<span style="color: #F2B544; border: 1px dashed #5C4A22; padding: 5px 7px; line-height: 1.5; width: max-content; max-width: 100%">{{x.dates}}</span>
</div>
<div style="flex: 1 1 300px; min-width: 0; display: flex; flex-direction: column; gap: 12px">
<div style="display: flex; flex-direction: column; gap: 4px">
<h3 style="margin: 0; font-size: 22px; font-weight: 600; letter-spacing: -0.015em; color: #E7EAEE">{{x.role}}</h3>
<span class="mono" style="font-size: 12px; letter-spacing: 0.1em; color: #C9CED5">{{x.org}}</span>
</div>
<p style="margin: 0; font-size: 14px; line-height: 1.6; color: #9AA3AE">{{x.desc}}</p>
<ul style="list-style: none; margin: 0; padding: 0; display: flex; flex-direction: column; gap: 6px">
<sc-for list="{{x.points}}" as="pt" hint-placeholder-count="3">
<li style="display: flex; gap: 10px; font-size: 13px; line-height: 1.5; color: #C9CED5"><span aria-hidden="true" class="mono" style="color: #5A626D">›</span><span>{{pt.t}}</span></li>
</sc-for>
</ul>
<div style="display: flex; flex-wrap: wrap; gap: 6px">
<sc-for list="{{x.stack}}" as="sk" hint-placeholder-count="4">
<span class="mono" style="font-size: 11px; padding: 4px 8px; border: 1px solid #262B33; color: #9AA3AE">{{sk.t}}</span>
</sc-for>
</div>
</div>
</li>
</sc-for>
</ol>
</section>

<section id="education" aria-labelledby="h-edu">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: var(--acc)">05.B</span><span>EDUCATION</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>RECORDS</span>
</div>
<h2 id="h-edu" class="rv" style="margin: 28px 0 28px; font-size: clamp(30px, 3.6vw, 48px); letter-spacing: -0.025em; font-weight: 600; line-height: 1.05">Education</h2>
<div style="display: flex; flex-direction: column; gap: 12px">
<sc-for list="{{education}}" as="e" hint-placeholder-count="2">
<div class="rv" style="border: 1px dashed #2A2F3A; background: rgba(12,14,17,0.7)">
<div class="mono" style="display: flex; justify-content: space-between; padding: 12px 16px; border-bottom: 1px dashed #2A2F3A; font-size: 10px; letter-spacing: 0.14em; color: #77808C">
<span>{{e.id}} / {{e.kind}}</span>
<span style="display: flex; align-items: center; gap: 6px; color: #F2B544"><span aria-hidden="true" style="width: 6px; height: 6px; border-radius: 50%; background: #F2B544"></span>AWAITING INPUT</span>
</div>
<dl style="margin: 0; padding: 4px 16px 12px; display: flex; flex-direction: column">
<sc-for list="{{e.fields}}" as="f" hint-placeholder-count="4">
<div style="display: grid; grid-template-columns: minmax(0, 130px) minmax(0, 1fr); gap: 16px; padding: 10px 0; border-bottom: 1px dashed #161A20">
<dt class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C">{{f.k}}</dt>
<dd class="mono" style="margin: 0; font-size: 12px; color: #9AA3AE">{{f.v}}</dd>
</div>
</sc-for>
</dl>
</div>
</sc-for>
<p style="margin: 4px 0 0; font-size: 13px; color: #77808C; line-height: 1.5">Fields stay empty until real details are added. Nothing here is filled in on your behalf.</p>
</div>
</section>
</div>

<!-- ============ TIMELINE + RESEARCH ============ -->
<div style="max-width: 1320px; margin: 0 auto; padding: 120px 24px 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(460px, 100%), 1fr)); gap: 64px 48px; align-items: start">

<section aria-labelledby="h-time">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: var(--acc)">07.B</span><span>TIMELINE</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>ORDER ONLY</span>
</div>
<h2 id="h-time" class="rv" style="margin: 28px 0 8px; font-size: clamp(30px, 3.6vw, 48px); letter-spacing: -0.025em; font-weight: 600; line-height: 1.05">Technical evolution</h2>
<p class="rv" style="margin: 0 0 28px; font-size: 14px; color: #77808C; line-height: 1.55">The sequence of domains, not an employment history.</p>
<ol style="list-style: none; margin: 0; padding: 0; position: relative">
<sc-for list="{{timeline}}" as="t" hint-placeholder-count="10">
<li class="rv" style="display: grid; grid-template-columns: 56px 20px minmax(0, 1fr); align-items: stretch">
<span class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #5A626D; padding-top: 15px">{{t.id}}</span>
<span aria-hidden="true" style="position: relative; display: flex; justify-content: center">
<span style="position: absolute; top: 0; bottom: 0; width: 1px; background: #1B1F26"></span>
<span style="position: relative; margin-top: 18px; width: 9px; height: 9px; {{t.dot}}"></span>
</span>
<div style="padding: 10px 0 14px 12px; display: flex; flex-direction: column; gap: 3px">
<span class="mono" style="font-size: 13px; letter-spacing: 0.12em; {{t.color}}">{{t.k}}<sc-if value="{{t.now}}" hint-placeholder-val="{{ false }}"><span style="margin-left: 10px; font-size: 10px; color: #9D8CFF; border: 1px solid #4A3F8C; padding: 2px 6px">NOW</span></sc-if></span>
<span style="font-size: 13px; color: #77808C; line-height: 1.45">{{t.v}}</span>
</div>
</li>
</sc-for>
</ol>
</section>

<section id="research" aria-labelledby="h-research">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: #9D8CFF">06</span><span>RESEARCH</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>LAB NOTEBOOK</span>
</div>
<h2 id="h-research" class="rv" style="margin: 28px 0 8px; font-size: clamp(30px, 3.6vw, 48px); letter-spacing: -0.025em; font-weight: 600; line-height: 1.05">CURRENTLY EXPLORING</h2>
<p class="rv" style="margin: 0 0 28px; font-size: 14px; color: #77808C; line-height: 1.55">Open questions, each tracked as an experiment.</p>
<div style="display: flex; flex-direction: column; gap: 8px">
<sc-for list="{{research}}" as="r" hint-placeholder-count="10">
<div class="rv hov" style="border: 1px dashed #2A2F3A; padding: 14px 16px; display: grid; grid-template-columns: 64px minmax(0, 1fr) auto; gap: 14px; align-items: baseline; color: #C9CED5">
<span class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #9D8CFF">{{r.id}}</span>
<div style="display: flex; flex-direction: column; gap: 4px; min-width: 0">
<span style="font-size: 15px; font-weight: 600; color: #E7EAEE">{{r.k}}</span>
<span style="font-size: 13px; color: #9AA3AE; line-height: 1.45">{{r.q}}</span>
</div>
<span class="mono" style="font-size: 9px; letter-spacing: 0.14em; color: #9D8CFF; border: 1px solid #3A3270; padding: 3px 6px">OPEN</span>
</div>
</sc-for>
</div>
</section>
</div>

<!-- ============ ACTIVITY + TERMINAL ============ -->
<div style="max-width: 1320px; margin: 0 auto; padding: 120px 24px 0; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(460px, 100%), 1fr)); gap: 64px 16px; align-items: start">

<section id="activity" aria-labelledby="h-activity">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: var(--acc)">ACT</span><span>GITHUB</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>SRC-01</span>
</div>
<h2 id="h-activity" class="rv" style="margin: 28px 0 28px; font-size: clamp(30px, 3.6vw, 48px); letter-spacing: -0.025em; font-weight: 600; line-height: 1.05">Project activity</h2>
<div class="glass" style="overflow: hidden">
<div class="mono" style="display: flex; justify-content: space-between; align-items: center; padding: 12px 16px; border-bottom: 1px solid rgba(255,255,255,0.1); font-size: 10px; letter-spacing: 0.14em; color: #8A96A6">
<span>GITHUB API</span>
<span style="display: flex; align-items: center; gap: 8px; color: #F2B544"><span aria-hidden="true" style="width: 6px; height: 6px; border-radius: 50%; background: #F2B544"></span>NOT CONNECTED</span>
</div>
<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(min(140px, 100%), 1fr)); gap: 1px; background: rgba(255,255,255,0.08)">
<sc-for list="{{activity}}" as="a" hint-placeholder-count="5">
<div style="background: rgba(12,18,28,0.65); padding: 16px; display: flex; flex-direction: column; gap: 10px; min-height: 92px">
<span class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C">{{a.k}}</span>
<span class="mono" style="font-size: 20px; color: #5A626D">—</span>
</div>
</sc-for>
</div>
<div style="padding: 16px; display: flex; flex-direction: column; gap: 10px; border-top: 1px solid #1B1F26">
<span class="mono" style="font-size: 10px; letter-spacing: 0.14em; color: #77808C">CONTRIBUTIONS / 26 WEEKS</span>
<div aria-hidden="true" style="display: grid; grid-template-columns: repeat(26, minmax(0, 1fr)); gap: 3px">
<sc-for list="{{grid}}" as="g" hint-placeholder-count="26">
<span style="aspect-ratio: 1 / 1; border: 1px dashed #20252D"></span>
</sc-for>
</div>
<div style="display: flex; align-items: center; gap: 16px; margin-top: 8px">
<div class="bot" aria-hidden="true" style="--u: 2.6px">
<span class="bot-ant"></span>
<span class="bot-arm l"></span><span class="bot-arm r"></span>
<span class="bot-body"><span class="bot-light" style="background: #F2B544"></span></span>
<span class="bot-head"><span class="bot-visor"><span class="bot-eye sleep"></span><span class="bot-eye sleep"></span></span><span class="bot-cheek" style="left: calc(var(--u) * 1.3)"></span><span class="bot-cheek" style="right: calc(var(--u) * 1.3)"></span><span class="bot-mouth" style="width: calc(var(--u) * 1.6); height: calc(var(--u) * 0.6); border-radius: 0; border-width: 0 0 calc(var(--u) * 0.45) 0"></span></span>
</div>
<p style="margin: 0; font-size: 13px; color: #77808C; line-height: 1.5"><span class="mono" style="color: #9AA3AE; letter-spacing: 0.08em">IDLE-BOT · zzz</span><span style="display: block">Awaiting data. Stats appear only when the GitHub API is connected; nothing here is estimated.</span></p>
</div>
</div>
</div>
</section>

<section aria-labelledby="h-term">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: var(--acc)">TTY</span><span>TERMINAL</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>OPTIONAL</span>
</div>
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; justify-content: space-between; gap: 16px; margin: 28px 0 20px">
<h2 id="h-term" class="rv" style="margin: 0 0 8px; font-size: clamp(30px, 3.6vw, 48px); letter-spacing: -0.025em; font-weight: 600; line-height: 1.05">pawan@futuretech</h2>
<div aria-hidden="true" style="display: flex; align-items: flex-end; gap: 14px">
<div class="bot" style="--u: 3.4px">
<span class="bot-ant"></span>
<span class="bot-arm l"></span><span class="bot-arm r"></span>
<span class="bot-body"><span class="bot-light"></span></span>
<span class="bot-head"><span class="bot-visor"><span class="{{termEye}}"></span><span class="{{termEye}}"></span></span><span class="bot-cheek" style="left: calc(var(--u) * 1.3)"></span><span class="bot-cheek" style="right: calc(var(--u) * 1.3)"></span><span class="bot-mouth"></span></span>
</div>
<div class="bubble mono" style="margin-bottom: 16px; max-width: 220px">{{botSay}}</div>
</div>
</div>
<div class="termbox glass" style="overflow: hidden">
<div class="mono" style="display: flex; align-items: center; gap: 8px; padding: 10px 14px; border-bottom: 1px solid rgba(255,255,255,0.1); font-size: 10px; letter-spacing: 0.14em; color: #8A96A6">
<span aria-hidden="true" style="width: 8px; height: 8px; border: 1px solid #3A414C"></span>
<span aria-hidden="true" style="width: 8px; height: 8px; border: 1px solid #3A414C"></span>
<span style="flex: 1; text-align: center">~/profile — zsh</span>
<button type="button" onClick="{{clearTerm}}" class="mono chip" style="background: transparent; border: 1px solid #262B33; color: #9AA3AE; font-size: 10px; letter-spacing: 0.12em; padding: 4px 8px; cursor: pointer">CLEAR</button>
</div>
<div class="mono" role="log" aria-live="polite" aria-label="Terminal output" style="height: 300px; overflow-y: auto; padding: 14px; font-size: 12px; line-height: 1.6; display: flex; flex-direction: column-reverse">
<div>
<sc-for list="{{lines}}" as="l" hint-placeholder-count="8">
<div style="white-space: pre-wrap; word-break: break-word; {{l.style}}">{{l.text}}</div>
</sc-for>
</div>
</div>
<div class="mono" style="display: flex; align-items: center; gap: 8px; padding: 12px 14px; border-top: 1px solid #1B1F26; font-size: 12px">
<label for="term-input" style="color: var(--acc); white-space: nowrap">pawan@futuretech:~$</label>
<input id="term-input" class="term-in" type="text" autocomplete="off" spellcheck="false" value="{{cmd}}" onChange="{{onCmd}}" onKeyDown="{{onKey}}" placeholder="type help">
</div>
</div>
<div style="display: flex; flex-wrap: wrap; gap: 6px; margin-top: 10px" role="group" aria-label="Quick commands">
<sc-for list="{{quick}}" as="q" hint-placeholder-count="6">
<button type="button" class="chip mono" onClick="{{q.run}}" style="min-height: 36px; padding: 0 12px; background: transparent; border: 1px solid #262B33; color: #9AA3AE; font-size: 11px; letter-spacing: 0.08em; cursor: pointer">{{q.k}}</button>
</sc-for>
</div>
</section>
</div>

<!-- ============ CONTACT ============ -->
<section id="contact" aria-labelledby="h-contact" style="max-width: 1320px; margin: 0 auto; padding: 140px 24px 120px">
<div class="mono rv sech" style="display: flex; gap: 16px; align-items: center; font-size: 11px; letter-spacing: 0.16em; color: #77808C">
<span style="color: var(--acc)">08</span><span>CONTACT</span><span style="flex: 1; height: 1px; background: #1B1F26"></span><span>CHANNEL OPEN</span>
</div>
<div style="display: flex; flex-wrap: wrap; align-items: flex-end; gap: 24px 40px; margin-top: 40px">
<h2 id="h-contact" class="rv" style="margin: 0; flex: 1 1 600px; font-size: clamp(44px, 8vw, 120px); letter-spacing: -0.04em; font-weight: 600; line-height: 0.95">BUILD SOMETHING USEFUL.</h2>
<div aria-hidden="true" style="display: flex; align-items: flex-end; gap: 14px">
<div class="bot waving" style="--u: 6px">
<span class="bot-ant"></span>
<span class="bot-arm l"></span><span class="bot-arm r"></span>
<span class="bot-body"><span class="bot-light"></span></span>
<span class="bot-head"><span class="bot-visor"><span class="bot-eye happy"></span><span class="bot-eye happy"></span></span><span class="bot-cheek" style="left: calc(var(--u) * 1.3)"></span><span class="bot-cheek" style="right: calc(var(--u) * 1.3)"></span><span class="bot-mouth"></span></span>
</div>
<div class="bubble mono" style="margin-bottom: 30px; white-space: nowrap">MAIL-BOT · say hi!</div>
</div>
</div>
<p class="rv" style="margin: 28px 0 0; font-size: 18px; line-height: 1.55; color: #9AA3AE; max-width: 620px">Interested in AI systems, infrastructure, streaming technology, or intelligent developer tools?</p>
<div class="rv" style="display: flex; flex-wrap: wrap; gap: 12px; margin-top: 36px">
<sc-for list="{{contacts}}" as="c" hint-placeholder-count="3">
<a class="{{c.cls}}" href="{{c.href}}" style="display: inline-flex; flex-direction: column; justify-content: center; gap: 4px; min-height: 64px; padding: 10px 22px; text-decoration: none; font-family: 'Geist Mono', ui-monospace, Menlo, monospace; {{c.style}}">
<span style="font-size: 12px; letter-spacing: 0.16em; font-weight: 500">[ {{c.k}} ]</span>
<span style="font-size: 11px; letter-spacing: 0.04em; opacity: 0.75">{{c.v}}</span>
</a>
</sc-for>
</div>
</section>

</main><footer style="border-top: 1px solid #1B1F26">
<div class="mono" style="max-width: 1320px; margin: 0 auto; padding: 32px 24px 40px; display: grid; grid-template-columns: repeat(auto-fit, minmax(min(240px, 100%), 1fr)); gap: 24px; font-size: 11px; letter-spacing: 0.14em; color: #77808C">
<div style="display: flex; flex-direction: column; gap: 6px">
<span style="color: #E7EAEE">PAWAN KUMAR</span><span>SOFTWARE ENGINEER</span>
</div>
<div style="display: flex; flex-direction: column; gap: 6px">
<span>AI / INFRASTRUCTURE / STREAMING / SYSTEMS</span>
</div>
<div style="display: flex; flex-direction: column; gap: 6px">
<span style="display: flex; align-items: center; gap: 8px">SYSTEM STATUS: <span style="color: #38D39F">ONLINE</span></span>
<span>© 2026 PAWAN KUMAR</span>
</div>
</div>
</footer>

</div>
</template>
<?php $pp_dir = get_template_directory() . '/assets'; ?>
<script src="<?php echo $pp_assets; ?>/preact.min.js?v=<?php echo filemtime($pp_dir . '/preact.min.js'); ?>"></script>
<script src="<?php echo $pp_assets; ?>/dc-runtime.js?v=<?php echo filemtime($pp_dir . '/dc-runtime.js'); ?>"></script>
<script src="<?php echo $pp_assets; ?>/portfolio.js?v=<?php echo filemtime($pp_dir . '/portfolio.js'); ?>"></script>
<?php wp_footer(); ?>
</body>
</html>
