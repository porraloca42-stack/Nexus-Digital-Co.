import {CREATIVE_REGISTRY} from './campaigns.mjs';
// V3 Premium — baseada no rascunho aprovado. Mantém copy e LinkRouter existentes.
export const landingHtml = String.raw`<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="theme-color" content="#08070a">
<meta name="description" content="Acesso VIP gratuito ao Ofertismo: cupons, promoções e achados selecionados diretamente no WhatsApp.">
<meta property="og:type" content="website"><meta property="og:locale" content="pt_BR"><meta property="og:site_name" content="Ofertismo">
<meta property="og:title" content="Ofertismo VIP | Pare de pagar caro. Entre para o VIP!"><meta property="og:description" content="Grupo VIP gratuito de ofertas, cupons e achados pelo WhatsApp. Acesse sem mensalidade.">
<meta name="twitter:card" content="summary"><link rel="icon" href="/logo-oft.webp" type="image/webp">
<title>Ofertismo VIP | Cupons, Ofertas e Achados no WhatsApp</title>
<style>
:root{color-scheme:dark;--ink:#09080e;--txt:#fffdf8;--secondary:#d7cfd1;--red:#ff2431;--orange:#ff700d;--amber:#ffb000;--yellow:#ffe42d;--line:rgba(255,84,45,.45)}
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth}
body{margin:0;background:#07060b;color:var(--txt);font-family:Inter,Arial,Helvetica,system-ui,sans-serif;line-height:1.45;-webkit-font-smoothing:antialiased;overflow-x:hidden}
img{display:block;max-width:100%}a{color:inherit}button{font:inherit;cursor:pointer}a:focus-visible,button:focus-visible,summary:focus-visible{outline:3px solid #ffe355;outline-offset:4px}
.skip{position:absolute;top:-80px;left:14px;z-index:100;padding:12px;background:#ffb521;color:black;border-radius:6px}.skip:focus{top:12px}
.shell{width:min(1150px,calc(100% - 42px));margin:0 auto}
.v3-top{position:relative;isolation:isolate;overflow:hidden;background:radial-gradient(ellipse at 91% 44%,rgba(227,32,14,.21),transparent 43%),radial-gradient(ellipse at 3% 80%,rgba(171,12,26,.12),transparent 39%),#07060b}
.v3-top::before{content:"";position:absolute;inset:14% -30% 2%;z-index:-1;background:linear-gradient(145deg,transparent 29%,rgba(255,17,15,.12) 30%,transparent 31%),linear-gradient(152deg,transparent 43%,rgba(255,102,15,.18) 43.2%,transparent 43.9%),linear-gradient(20deg,transparent 67%,rgba(255,30,14,.22) 67.2%,transparent 67.9%);pointer-events:none}
.site-head{display:flex;align-items:center;justify-content:space-between;gap:14px;padding:17px 0 15px}
.brand{display:inline-flex;align-items:center;gap:16px;text-decoration:none;min-width:0}
.brand-logo{width:72px;height:72px;object-fit:contain;flex:none;filter:drop-shadow(0 2px 12px rgba(255,80,20,.25))}
.brand-line{width:2px;height:58px;background:linear-gradient(to bottom,transparent,#fafafa 17%,#fff 82%,transparent);opacity:.65;flex:none}
.brand-title{font-size:clamp(25px,4.4vw,46px);font-weight:1000;font-style:italic;letter-spacing:-.065em;line-height:1;white-space:nowrap}
.brand-tag{display:block;color:#e9e1e4;font-size:clamp(7px,1.32vw,13px);font-weight:800;letter-spacing:.18em;line-height:1.5;margin-top:5px;white-space:nowrap}
.nav-wrap{position:relative}
.menu-btn{background:transparent;border:0;display:grid;place-items:center;gap:5px;padding:10px;min-width:44px;min-height:44px}
.menu-btn span{width:29px;height:3px;border-radius:4px;background:#fff;box-shadow:0 1px 3px #000;display:block}
.menu{position:absolute;z-index:30;right:0;top:53px;width:220px;max-width:calc(100vw - 40px);padding:9px;border:1px solid var(--line);border-radius:13px;background:#1d1015;box-shadow:0 12px 42px rgba(0,0,0,.7)}
.menu[hidden]{display:none}.menu a{display:block;text-decoration:none;padding:12px 13px;font-weight:750;border-radius:7px;font-size:14px}.menu a:hover{background:#4e2226}
.vip-kicker{width:min(940px,100%);margin:0 auto;display:block;text-align:center;border-radius:99px;padding:11px 16px;border:2px solid #ff4b1c;background:linear-gradient(95deg,#200d0f,#35130f 35%,#320f0b 70%,#200d0e);box-shadow:inset 0 0 9px #ff2d2675,0 0 17px #e62a1444,0 3px 21px #000;font-size:clamp(12px,2.8vw,22px);font-weight:950;line-height:1.15;letter-spacing:.01em}
.hero-scene{position:relative;min-height:760px;padding-top:50px;isolation:isolate}
.hero-scene::after{content:"";position:absolute;z-index:-1;right:-14%;top:37%;width:70%;height:62%;background:radial-gradient(ellipse,#ff57121d,transparent 71%);filter:blur(22px);pointer-events:none}
.hero-copy{position:relative;z-index:2;width:52%;max-width:600px;pointer-events:none}
h1{margin:0;font-size:clamp(49px,5vw,73px);font-style:italic;line-height:.98;letter-spacing:-.058em;font-weight:1000;text-shadow:0 2px 3px #000,0 3px 14px #000}
h1 .white,h1 .warm{display:block}
h1 .warm{margin-top:5px;color:#ffce18;text-shadow:0 3px 2px rgba(255,50,0,.36),0 0 12px rgba(248,48,0,.2)}
.title-line{display:block}
.hero-hook{position:relative;margin:38px 0 0;padding:0 0 0 24px;font-size:clamp(22px,2.4vw,27px);line-height:1.32;font-weight:700;letter-spacing:-.028em;max-width:490px;text-shadow:0 2px 8px rgba(0,0,0,.82)}
.hero-hook:before{content:"";position:absolute;left:0;top:0;bottom:0;width:5px;border-radius:5px;background:#ff2130}
.hero-hook strong{color:#ffe130;font-weight:950}
.hero-phone{position:absolute;z-index:1;width:min(53%,485px);height:auto;right:-3%;top:16px;filter:drop-shadow(0 6px 13px rgba(0,0,0,.7)) drop-shadow(0 0 21px rgba(242,53,15,.32));pointer-events:none}
.hero-ring{position:absolute;z-index:0;bottom:12%;right:-2%;width:58%;height:10%;border:3px solid rgba(255,95,5,.35);border-radius:50%;box-shadow:0 0 28px #ff510a65,0 0 30px #e700202c;transform:rotate(-7deg);filter:blur(2px)}
.hero-meta{position:absolute;bottom:9px;right:2%;font-size:11px;color:#c9bac1;opacity:.8;text-align:right;z-index:2;text-shadow:0 1px 3px #000;max-width:44%}
.hero-cta-zone{position:relative;z-index:4;margin-top:6px;padding:8px 5px 10px;isolation:isolate}
.hero-cta-zone::before{content:"";position:absolute;z-index:-1;inset:8% -8% -31%;border-radius:45%;border-bottom:2px solid rgba(255,12,28,.6);box-shadow:0 20px 40px rgba(255,9,35,.17);pointer-events:none}
.cta{display:flex;justify-content:center;align-items:center;gap:22px;width:min(820px,100%);min-height:112px;margin:0 auto;padding:18px 25px;border:2px solid #ff8e19;border-radius:100px;background:linear-gradient(170deg,#ff9b12 0%,#ff520b 25%,#fb1b00 60%,#e90020 100%);box-shadow:inset 0 4px 8px rgba(255,240,83,.55),inset 0 -5px 14px rgba(99,0,0,.4),0 0 20px rgba(255,70,0,.45),0 11px 20px rgba(174,0,0,.36);color:white;text-decoration:none;text-shadow:0 3px 4px #8d0808;font-weight:1000;font-size:clamp(22px,3.55vw,35px);line-height:1.04;letter-spacing:-.032em;text-align:center;transition:transform .18s ease,filter .18s ease;cursor:pointer}
.cta:hover{transform:translateY(-2px);filter:brightness(1.07)}
.cta .cta-icon{display:grid;place-items:center;flex:none;width:72px;height:72px;background:radial-gradient(circle at 40% 38%,#19ed44,#008b29);border:4px solid white;border-radius:50%;box-shadow:0 2px 6px #a21406aa;text-shadow:none;font-size:33px;font-weight:900}
.cta-icon svg{width:43px;height:43px;fill:#fff}
.cta-divider{height:63px;width:2px;background:rgba(255,255,255,.65)}
.cta-arrow{display:grid;place-items:center;font-size:50px;line-height:1;font-weight:400;padding-left:8px}
.trust-line{display:flex;align-items:center;justify-content:center;gap:12px;margin:15px auto 0;flex-wrap:wrap;text-align:center;font-weight:800;font-size:clamp(12px,1.55vw,17px);color:#efe8e8;text-shadow:0 2px 5px #000}
.trust-line i{width:7px;height:7px;background:#ffd133;border-radius:50%;display:inline-block;flex:none}
.benefits{position:relative;background:radial-gradient(ellipse at 50% 68%,rgba(176,0,17,.11),transparent 65%),#09070b;padding:66px 0 83px;border-bottom:2px solid rgba(255,30,45,.45)}
.benefits::before{content:"";position:absolute;inset:-15px 0 auto;height:20px;border-top:2px solid #fd1829;border-radius:50%;box-shadow:0 -9px 18px #f6002133}
.section-title{font-size:clamp(29px,4.1vw,47px);font-weight:1000;line-height:1.08;letter-spacing:-.045em;text-align:center;margin:0 0 36px;text-shadow:0 1px 5px #000}
.section-title em{font-style:normal;color:#ffba16}
.benefit-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:22px}
.benefit{min-width:0;border:2px solid #e72133;border-radius:28px;background:linear-gradient(140deg,rgba(99,7,20,.50),rgba(31,9,13,.7));box-shadow:inset 0 0 20px rgba(255,45,25,.14),0 0 14px rgba(255,40,20,.34),0 12px 25px rgba(0,0,0,.4);padding:26px 13px 22px;text-align:center}
.benefit svg{display:block;margin:0 auto 9px;width:60px;height:60px;fill:none;stroke:#ffd26d;stroke-width:1.85;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 0 5px rgba(255,94,0,.6))}
.benefit:first-child svg{stroke:#fff}.benefit:nth-child(2) svg{stroke:#eee}.benefit h3{font-weight:950;line-height:1.04;font-size:clamp(18px,2.6vw,27px);margin:0;letter-spacing:-.045em}
.next-area{background:radial-gradient(ellipse at 13% 10%,rgba(250,27,45,.13),transparent 60%),linear-gradient(110deg,#300914,#390912 55%,#210712);border-top:2px solid #ff3751;padding:70px 0}
.section-flag{display:flex;align-items:center;justify-content:center;gap:23px;text-align:left}
.section-flag svg{width:88px;height:88px;flex:none;stroke:#fefefe;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.section-flag h2{font-size:clamp(30px,3.7vw,45px);font-weight:1000;line-height:1.11;letter-spacing:-.045em;margin:0}.section-flag h2 span{color:#ffad19}
.steps{margin-top:50px;display:grid;grid-template-columns:repeat(3,1fr);gap:22px}
.step{background:#160b11;border:1px solid rgba(255,110,37,.36);border-radius:17px;padding:25px 24px;box-shadow:0 12px 26px rgba(0,0,0,.2)}
.step b{font-size:31px;color:#ffbc2b}.step h3{font-size:19px;line-height:1.2;margin:10px 0 7px}.step p{font-size:14px;line-height:1.6;color:#e6dce0;margin:0}
.faq-zone{padding:81px 0 38px;background:#0b090e}
.faq-list{max-width:830px;margin:auto;display:grid;gap:12px}
details{border:1px solid rgba(255,133,63,.31);border-radius:13px;background:#1b1319;overflow:hidden}
summary{font-weight:830;font-size:16px;padding:18px 21px;display:flex;align-items:center;justify-content:space-between;gap:10px;cursor:pointer;list-style:none}
summary::-webkit-details-marker{display:none}summary:after{content:"+";color:#ffbd46;font-size:23px;line-height:1}details[open] summary:after{content:"−"}
details p{margin:0;padding:0 21px 22px;color:#d5cbd0;line-height:1.6;font-size:14px}
.end-cta{background:radial-gradient(ellipse at 50% 50%,rgba(255,30,17,.16),transparent 70%);padding:50px 0 74px;text-align:center}
.end-cta h2{font-size:clamp(27px,4.1vw,46px);font-weight:1000;line-height:1.15;margin:0 auto 26px;max-width:760px}
.end-cta h2 strong{color:#ffcb22}
.end-cta .cta{max-width:720px;min-height:85px;font-size:clamp(22px,3vw,29px)}.end-cta .cta-icon{width:57px;height:57px}.end-cta .cta-icon svg{width:34px;height:34px}.end-cta .cta-divider{height:46px}
.footer{border-top:1px solid rgba(255,81,43,.32);padding:25px 0 98px;font-size:12px;color:#b0a6ae;background:#07060b}
.footer-inner{display:flex;justify-content:center;align-items:center;gap:6px 14px;flex-wrap:wrap;text-align:center}.footer a{color:#e9c4a4}
.sticky{display:none}
@media(min-width:641px){.sticky.cookie-cta{display:block;position:fixed;left:0;right:0;z-index:55;padding:8px 14px;background:rgba(7,6,11,.96);border-top:1px solid rgba(255,96,47,.45)}.sticky.cookie-cta .cta{max-width:500px;min-height:48px;margin:0 auto;font-size:16px;padding:9px}}
@media(max-width:900px){.hero-scene{min-height:615px}.hero-phone{width:min(52%,410px);right:-4%;top:28px}.hero-hook{max-width:92%;font-size:clamp(17px,3vw,24px)}h1{font-size:clamp(39px,6vw,58px)}.brand-logo{width:60px;height:60px}.brand-line{height:43px}.brand{gap:12px}.brand-title{font-size:clamp(24px,4.8vw,38px)}}
@media(max-width:640px){
 .shell{width:calc(100% - 34px)}.site-head{padding:5px 0 10px}.brand-logo{width:60px;height:60px}.brand-line{height:44px;width:1px}.brand-title{font-size:clamp(23px,7vw,32px)}.brand-tag{font-size:clamp(6px,1.7vw,10px);letter-spacing:.1em}.brand{gap:9px}.menu-btn{min-width:39px;padding:4px}.menu-btn span{width:25px;height:3px}.menu{top:43px}
 .vip-kicker{font-size:clamp(11px,2.8vw,14px);padding:8px 9px;border-width:2px}
 .hero-scene{min-height:clamp(342px,86vw,435px);padding-top:24px}
 .hero-copy{width:58%}h1{font-size:clamp(29px,7.35vw,39px);line-height:.98;letter-spacing:-.063em}.title-line{white-space:nowrap}
 .hero-hook{margin-top:23px;padding-left:10px;font-size:clamp(12px,3.25vw,17px);line-height:1.30;letter-spacing:-.025em;max-width:96%;font-weight:700}.hero-hook:before{width:3px}
 .hero-phone{top:3px;right:-7.5%;width:64%;max-width:none}.hero-ring{right:-7%;bottom:4%;width:69%;height:8%}
 .hero-meta{font-size:7px;max-width:48%;bottom:0;right:0;line-height:1.3}
 .hero-cta-zone{margin-top:4px;padding:5px 0 9px}
 .cta{width:100%;min-height:69px;gap:10px;padding:10px 16px;border-width:1.5px;font-size:clamp(18px,5vw,24px);box-shadow:inset 0 2px 6px rgba(255,240,83,.55),0 0 18px rgba(255,70,0,.50),0 5px 10px rgba(174,0,0,.30)}
 .cta .cta-icon{width:47px;height:47px;border-width:3px}.cta-icon svg{width:30px;height:30px}.cta-divider{height:41px;width:1px}.cta-arrow{font-size:33px;padding-left:0}
 .trust-line{font-size:clamp(10px,2.9vw,13px);gap:8px;margin-top:14px;white-space:nowrap}.trust-line i{width:5px;height:5px}
 .benefits{padding:38px 0 48px}.section-title{font-size:clamp(23px,6vw,32px);margin-bottom:23px}.benefit-grid{gap:8px}.benefit{padding:16px 5px 18px;border-radius:18px;border-width:1.5px}.benefit svg{width:40px;height:40px;margin-bottom:9px}.benefit h3{font-size:clamp(13px,3.7vw,17px)}
 .next-area{padding:41px 0 50px}.section-flag{gap:12px}.section-flag svg{width:52px;height:52px}.section-flag h2{font-size:clamp(24px,6.4vw,33px)}.steps{grid-template-columns:1fr;gap:12px;margin-top:28px}.step{padding:19px}.step b{font-size:26px}.step h3{font-size:17px;margin:5px 0}.step p{font-size:14px}
 .faq-zone{padding:55px 0 30px}.faq-list{gap:10px}summary{font-size:14px;padding:16px}.end-cta{padding:32px 0 48px}.end-cta h2{font-size:28px}.end-cta .cta{font-size:19px;min-height:70px}.end-cta .cta-icon{width:43px;height:43px}.end-cta .cta-icon svg{width:27px;height:27px}.end-cta .cta-divider{height:38px}
 .footer{padding-bottom:95px}.sticky{display:block;position:fixed;bottom:0;left:0;right:0;z-index:55;padding:10px 14px calc(10px + env(safe-area-inset-bottom));border-top:1px solid rgba(255,96,47,.45);background:rgba(7,6,11,.96);backdrop-filter:blur(12px);transform:translateY(110%);opacity:0;pointer-events:none;transition:transform .25s,opacity .25s}.sticky.active{transform:translateY(0);opacity:1;pointer-events:auto}.sticky .cta{min-height:48px;font-size:15px;padding:9px;gap:10px}.sticky .cta-icon{width:32px;height:32px;border-width:2px}.sticky .cta-icon svg{width:18px;height:18px}.sticky .cta-divider{height:27px}.sticky .cta-arrow{font-size:23px}
}
@media(max-width:365px){.hero-scene{min-height:335px}.hero-copy{width:59%}h1{font-size:clamp(27px,7.3vw,29px)}.hero-hook{font-size:12px;margin-top:20px}.hero-phone{width:67%;right:-9%}.vip-kicker{letter-spacing:-.02em}.cta{font-size:18px}.trust-line{font-size:9px;gap:5px;white-space:nowrap}}
/* V3.1 – hero mobile sem sobreposição: headline, texto e celular em blocos separados. */
@media(max-width:640px){
 .site-head{padding:9px 0 16px}
 .brand-logo{width:58px;height:58px}
 .vip-kicker{font-size:clamp(11px,3.1vw,14px);line-height:1.27;padding:11px 8px}
 .hero-scene{display:flex;flex-direction:column;align-items:center;min-height:0;padding-top:27px;gap:14px}
 .hero-copy{position:relative;order:0;width:100%;max-width:100%;text-align:center;pointer-events:auto}
 h1{font-size:clamp(36px,10.3vw,52px);line-height:1.03;letter-spacing:-.047em}
 .title-line{white-space:normal}
 h1 .warm{margin-top:9px}
 .hero-hook{max-width:40ch;margin:26px auto 0;padding:0 0 0 16px;text-align:left;font-size:clamp(17px,4.35vw,20px);line-height:1.47;letter-spacing:-.015em;font-weight:680}
 .hero-hook:before{width:4px}
 .hero-phone{position:relative;order:1;right:auto;top:auto;width:min(100%,445px);max-width:445px;height:auto;margin:0 auto;filter:drop-shadow(0 11px 16px rgba(0,0,0,.72))}
 .hero-ring{right:auto;left:7%;bottom:61px;width:86%;height:57px;z-index:0;opacity:.8}
 .hero-meta{position:relative;order:2;bottom:auto;right:auto;font-size:11px;line-height:1.4;max-width:100%;width:100%;margin:0 auto;text-align:center;opacity:.9}
 .hero-cta-zone{margin-top:22px;padding:0 0 58px}
 .hero-cta-zone::before{inset:auto -6% 0;height:27px;border-radius:50%;border-bottom:2px solid rgba(255,25,35,.58);box-shadow:0 10px 25px rgba(255,20,32,.18)}
 .cta{min-height:83px;padding:14px 14px;gap:12px;font-size:clamp(19px,5.45vw,27px)}
 .cta .cta-icon{width:50px;height:50px}.cta-icon svg{width:30px;height:30px}.cta-divider{height:44px}
 .trust-line{max-width:560px;margin:24px auto 0;padding:0 7px;gap:8px 10px;font-size:clamp(12px,3.25vw,15px);line-height:1.42;flex-wrap:wrap;white-space:normal}
 .trust-line i{width:6px;height:6px}
 .benefits{padding:45px 0 55px}
 .benefits::before{inset:0 0 auto;height:8px}
}
@media(max-width:365px){
 .hero-scene{min-height:0;padding-top:27px}
 .hero-copy{width:100%}
 h1{font-size:clamp(33px,10vw,39px)}
 .hero-hook{font-size:16px;margin-top:22px;line-height:1.5}
 .hero-phone{width:100%;right:auto}
 .trust-line{font-size:12px;gap:8px;white-space:normal}
 .cta{font-size:19px;gap:8px}
}/* V3.2 – hero mobile lado a lado, conforme rascunho aprovado */
@media(max-width:640px){
 .site-head{padding:4px 0 7px}
 .vip-kicker{font-size:clamp(11px,2.85vw,14px);line-height:1.16;padding:8px 7px}
 .hero-scene{display:grid;grid-template-columns:minmax(0,52%) minmax(0,48%);align-items:start;min-height:0;padding:17px 0 7px;gap:0}
 .hero-copy{position:relative;grid-column:1;grid-row:1;align-self:start;order:initial;width:100%;max-width:100%;text-align:left;z-index:2;pointer-events:none}
 h1{font-size:clamp(26px,7.45vw,40px);line-height:1.035;letter-spacing:-.063em;text-align:left}
 .title-line{white-space:nowrap}
 h1 .warm{margin-top:5px}h1 .warm .title-line:last-child{font-size:1.23em;line-height:1.00}
 .hero-hook{max-width:100%;margin:clamp(20px,6.3vw,27px) 0 0;padding:0 0 0 10px;text-align:left;font-size:clamp(12px,3.38vw,17px);line-height:1.30;letter-spacing:-.027em;font-weight:730}
 .hero-hook:before{width:3px}
 .hero-phone{position:relative;grid-column:2;grid-row:1;align-self:start;order:initial;right:auto;top:-23px;width:calc(100% + 32px);max-width:none;height:auto;margin:0 -17px 0 -5px;filter:drop-shadow(0 7px 12px rgba(0,0,0,.70)) drop-shadow(0 0 14px rgba(255,55,5,.15));z-index:1}
 .hero-ring{position:absolute;right:-4%;left:auto;bottom:5px;width:55%;height:39px;opacity:.7;z-index:0}
 .hero-meta{position:absolute;order:initial;bottom:1px;right:0;max-width:52%;width:52%;margin:0;text-align:right;font-size:clamp(7px,1.92vw,9px);line-height:1.25;opacity:.8;z-index:2}
 .hero-cta-zone{margin-top:5px;padding:0 0 8px}
 .hero-cta-zone::before{inset:auto -6% 0;height:17px}
 .cta{min-height:64px;font-size:clamp(19px,5.65vw,25px);padding:9px 14px}
 .trust-line{margin:10px auto 0;padding:0 4px;gap:7px;line-height:1.30;font-size:clamp(9.5px,2.75vw,13px);white-space:nowrap;flex-wrap:nowrap}
 .trust-line i{width:5px;height:5px}
 .hero-cta-zone::before{display:none}
 .benefits{padding:5px 0 52px}
 .section-title{position:relative;margin-bottom:18px}
 .section-title::before,.section-title::after{content:"";position:absolute;bottom:9px;width:12%;height:3px;border-radius:9px;background:#ff1732;box-shadow:0 0 8px rgba(255,23,50,.4)}
 .section-title::before{left:0}.section-title::after{right:0}
 .benefits::before{display:none}
}
@media(max-width:365px){
 .hero-scene{min-height:0;padding-top:16px}
 .hero-copy{width:100%}
 h1{font-size:clamp(24px,7.3vw,27px)}
 .hero-hook{font-size:clamp(11.6px,3.55vw,12.6px);margin-top:17px;line-height:1.30}
 .hero-phone{width:calc(100% + 23px);right:auto;top:-20px;margin-left:-5px}
 .trust-line{font-size:clamp(9px,2.8vw,10px);gap:4px;flex-wrap:nowrap;white-space:nowrap}
 .cta{font-size:clamp(18px,5.3vw,20px);gap:8px}
}

/* V3.3 — arte visual aprovada, sem reinterpretação da composição no celular. */
.v3-reference-mobile{display:none}
@media(max-width:640px){
  .v3-reference-mobile{display:block;background:#07060a}
  .v3-top,.benefits{display:none!important}
  .v3-art-canvas{position:relative;width:100%;line-height:0}
  .v3-approved-art{display:block;width:100%;height:auto;max-width:none}
  .v3-art-cta,.v3-art-brand{position:absolute;z-index:5;display:block;text-decoration:none}
  .v3-art-cta{top:61.4%;left:3.8%;width:92.2%;height:10.35%;border-radius:999px;cursor:pointer}
  .v3-art-cta:focus-visible,.v3-art-brand:focus-visible,.v3-art-menu-toggle:focus-visible{outline:3px solid white;outline-offset:2px}
  .v3-art-brand{top:0;left:3%;width:70%;height:9%}
  .v3-art-menu-toggle{position:absolute;z-index:20;top:1%;right:2.3%;width:13%;height:6%;border:0;border-radius:6px;background:transparent;color:transparent;cursor:pointer}
  .v3-art-menu{position:absolute;z-index:30;right:3.5%;top:7.8%;width:min(250px,75%);background:#16080e;border:1px solid #ff7534;border-radius:13px;box-shadow:0 12px 26px #000b;padding:8px;line-height:1.4}
  .v3-art-menu[hidden]{display:none!important}
  .v3-art-menu a{display:block;padding:12px 10px;border-radius:6px;color:#fff;font-size:15px;font-weight:780;text-decoration:none}
  .v3-art-menu a:hover,.v3-art-menu a:focus-visible{background:#4e1918}
  .v3-art-features-anchor{position:absolute;left:0;top:78%;width:1px;height:1px}
  .v3-art-a11y{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;clip-path:inset(50%)}
  .next-area{padding-top:44px}
  .sticky{display:block}
}


/* V3.4: desktop compacto; preserva integralmente a composição mobile aprovada. */
@media(min-width:641px){
  .v3-top .shell{width:min(1140px,calc(100% - 62px))}
  .site-head{padding:12px 0 10px}
  .brand-tag{font-size:clamp(12px,1.2vw,15px);letter-spacing:.12em;margin-top:6px}
  .vip-kicker{font-size:clamp(15px,1.8vw,21px);padding:9px 16px}
  .hero-scene{min-height:610px;padding-top:34px}
  .hero-copy{width:56%;max-width:620px}
  .hero-phone{width:min(40%,395px);right:1%;top:18px}
  .hero-hook{margin-top:29px;font-size:clamp(20px,2vw,26px);max-width:510px}
  .hero-ring{right:3%;bottom:3%;width:44%;height:8%}
  .hero-cta-zone{margin-top:0;padding:0 4px 13px}
  .hero-cta-zone::before{inset:12% -6% -15%}
  .cta{min-height:97px}
  .trust-line{margin-top:15px}
  .benefits{padding:43px 0 61px}
}
@media(min-width:641px) and (max-width:900px){
  .hero-scene{min-height:clamp(505px,60vw,548px);padding-top:28px}
  .hero-phone{width:min(45%,365px);right:0;top:9px}
  .hero-hook{font-size:clamp(16px,2.5vw,21px);margin-top:23px}
  h1{font-size:clamp(31px,5vw,46px)}
  .brand-tag{font-size:11px}
  .cta{min-height:80px}
}

@media(prefers-reduced-motion:reduce){html{scroll-behavior:auto}*,*::before,*::after{transition:none!important;animation:none!important}}
</style>
</head><body>
<a class="skip" href="#conteudo">Ir para o conteúdo</a>
<main id="conteudo">
<section class="v3-reference-mobile" aria-labelledby="v3-art-heading">
 <div class="v3-art-canvas">
  <img class="v3-approved-art" src="/v34-mockup-phone-sharp.webp" width="1728" height="3072" fetchpriority="high" decoding="async" alt="Ofertismo VIP — pare de pagar caro, entre para o VIP! Grupo gratuito de ofertas, cupons e achados com um exemplo visual de ofertas no WhatsApp.">
  <div class="v3-art-a11y">
   <h1 id="v3-art-heading">PARE DE PAGAR CARO. ENTRE PARA O VIP!</h1>
   <p>Imagine comprar um produto hoje e descobrir amanhã que poderia ter pago até 50% menos numa oferta relâmpago ou bug de preço.</p>
   <p>100% gratuito, sem mensalidade. Saia quando quiser.</p>
   <h2>Por que entrar no Ofertismo VIP?</h2>
   <p>Cupons especiais, achados imperdíveis e seleção VIP.</p>
  </div>
  <a class="v3-art-brand" href="/" aria-label="Ofertismo — início"></a>
  <button id="v3-art-menu-btn" class="v3-art-menu-toggle" type="button" aria-label="Abrir menu" aria-expanded="false" aria-controls="v3-art-menu"></button>
  <nav id="v3-art-menu" class="v3-art-menu" aria-label="Navegação da página" hidden>
   <a href="#v3-art-features">Benefícios do VIP</a>
   <a href="#como-funciona">Como funciona</a>
   <a href="#perguntas">Dúvidas frequentes</a>
   <a href="#participar">Entrar no grupo</a>
  </nav>
  <span id="v3-art-features" class="v3-art-features-anchor" aria-hidden="true"></span>
  <a id="v3-art-cta" class="v3-art-cta join-cta" href="/entrar/direto" aria-label="Entrar grátis no grupo VIP pelo WhatsApp"></a>
 </div>
</section>
<div class="v3-top">
<header class="site-head shell">
 <a class="brand" href="/" aria-label="Ofertismo — página inicial">
  <img class="brand-logo" src="/logo-oft.webp" width="192" height="192" alt="Logo oficial OFT, carrinho de ofertas">
  <span class="brand-line" aria-hidden="true"></span>
  <span><span class="brand-title">OFERTISMO</span><span class="brand-tag">OFERTAS • CUPONS • ACHADOS</span></span>
 </a>
 <div class="nav-wrap"><button id="menu-toggle" class="menu-btn" aria-label="Abrir menu" aria-expanded="false" aria-controls="navigation"><span></span><span></span><span></span></button>
 <nav id="navigation" class="menu" aria-label="Navegação principal" hidden><a href="#beneficios">Benefícios do VIP</a><a href="#como-funciona">Como funciona</a><a href="#perguntas">Dúvidas frequentes</a><a href="#participar">Entrar no grupo</a></nav></div>
</header>
<div class="shell">
 <div class="vip-kicker">ACESSO LIBERADO • GRUPO VIP GRATUITO</div>
 <section class="hero-scene" aria-label="Convite ao Ofertismo VIP">
   <div class="hero-copy"><h1><span class="white"><span class="title-line">PARE DE</span><span class="title-line">PAGAR CARO.</span></span><span class="warm"><span class="title-line">ENTRE PARA</span><span class="title-line">O VIP!</span></span></h1>
    <p class="hero-hook">Imagine comprar um produto hoje e descobrir amanhã que poderia ter pago <strong>até 50% menos</strong> numa oferta relâmpago ou bug de preço!</p>
   </div>
   <div class="hero-ring" aria-hidden="true"></div>
   <img class="hero-phone" src="/celular-ofertas-hd.webp" alt="Ilustração de uma mão segurando celular com exemplo de grupo de ofertas, produtos e preços promocionais fictícios" width="958" height="1402" fetchpriority="high" decoding="async">
 </section>
 <div class="hero-cta-zone"><a class="cta join-cta" id="hero-cta" href="/entrar/direto" aria-label="Entrar grátis no grupo VIP do Ofertismo pelo WhatsApp">
 <span class="cta-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.7 15L2 22l5.2-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-3.7 15.1l-.4-.2-2.7.7.7-2.6-.2-.4A8 8 0 0 1 12 4zm-3.4 3.5c-.5 0-.8.3-1 1-.2.6-.2 1.4.2 2.3.9 2.1 3 4.4 5.6 5.4.9.3 1.6.3 2.1.1.7-.3 1.2-1.2 1.2-1.7 0-.3-.1-.4-.4-.5l-2-.9c-.3-.1-.5-.1-.7.2l-.8 1c-.2.2-.3.3-.6.1-1.3-.7-2.3-1.7-3-3-.2-.3-.1-.4.1-.6l.7-.8c.2-.2.3-.4.2-.7l-.9-2.1c-.2-.4-.3-.5-.7-.5z"/></svg></span>
 <span class="cta-divider" aria-hidden="true"></span><span>ENTRAR GRÁTIS<br>NO GRUPO VIP</span><span class="cta-arrow" aria-hidden="true">›</span></a>
 <p class="trust-line"><span>100% gratuito</span><i></i><span>Sem mensalidade</span><i></i><span>Saia quando quiser</span></p></div>
</div></div>
<section class="benefits" id="beneficios"><div class="shell">
 <h2 class="section-title">POR QUE ENTRAR NO<br><em>OFERTISMO VIP?</em></h2>
 <div class="benefit-grid">
  <article class="benefit"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M8 18h48v10c-6 0-8 4-8 6s2 6 8 6v10H8V40c6 0 8-4 8-6s-2-6-8-6V18Z"/><path d="M25 37 39 25M25 26h.1M39 37h.1"/></svg><h3>Cupons<br>especiais</h3></article>
  <article class="benefit"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="m8 19 24-12 24 12-24 12L8 19Zm0 0v27l24 13 24-13V19M32 31v28M20 13l24 12"/></svg><h3>Achados<br>imperdíveis</h3></article>
  <article class="benefit"><svg viewBox="0 0 64 64" aria-hidden="true"><path d="M6 18 17 42l15-12 15 12 11-24-17 8-9-17-9 17-17-8Zm11 28h30v7H17v-7Z"/></svg><h3>Seleção<br>VIP</h3></article>
 </div>
</div></section>
<section class="next-area" id="como-funciona"><div class="shell">
 <div class="section-flag"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="10" y="4" width="33" height="56" rx="5"/><path d="M20 11h13M20 54h13M24 27v14l8-7-8-7m10-9 8 10m-8 0h12"/></svg><h2>COMO APROVEITAR<br><span>AS OFERTAS?</span></h2></div>
 <div class="steps">
  <article class="step"><b>01</b><h3>Entre gratuitamente</h3><p>Toque no botão e acesse nosso grupo VIP.</p></article>
  <article class="step"><b>02</b><h3>Acompanhe as oportunidades</h3><p>Receba cupons, descontos e achados diretamente no WhatsApp.</p></article>
  <article class="step"><b>03</b><h3>Aproveite seus favoritos</h3><p>Confira as condições na loja e aproveite as ofertas que fizerem sentido para você.</p></article>
 </div></div></section>
<section class="faq-zone" id="perguntas"><div class="shell"><h2 class="section-title">AINDA TEM <em>DÚVIDAS?</em></h2><div class="faq-list">
 <details><summary>Preciso pagar para entrar?</summary><p>Não! O acesso ao grupo VIP do Ofertismo é totalmente gratuito.</p></details>
 <details><summary>Que tipo de ofertas vou encontrar?</summary><p>Cupons, promoções, achados e oportunidades de diferentes tipos de produtos. A imagem do grupo é um exemplo; as ofertas disponíveis variam.</p></details>
 <details><summary>Sou obrigado a comprar alguma coisa?</summary><p>Não! Você acompanha as oportunidades e aproveita apenas o que quiser.</p></details>
 <details><summary>Posso sair do grupo quando quiser?</summary><p>Sim. É possível sair a qualquer momento nas opções do próprio WhatsApp.</p></details>
</div></div></section>
<section class="end-cta" id="participar"><div class="shell"><h2>NÃO PERCA O PRÓXIMO ACHADO!<br><strong>ENTRE GRÁTIS NO GRUPO VIP.</strong></h2>
<a class="cta join-cta" href="/entrar/direto"><span class="cta-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.7 15L2 22l5.2-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-3.7 15.1l-.4-.2-2.7.7.7-2.6-.2-.4A8 8 0 0 1 12 4zm-3.4 3.5c-.5 0-.8.3-1 1-.2.6-.2 1.4.2 2.3.9 2.1 3 4.4 5.6 5.4.9.3 1.6.3 2.1.1.7-.3 1.2-1.2 1.2-1.7 0-.3-.1-.4-.4-.5l-2-.9c-.3-.1-.5-.1-.7.2l-.8 1c-.2.2-.3.3-.6.1-1.3-.7-2.3-1.7-3-3-.2-.3-.1-.4.1-.6l.7-.8c.2-.2.3-.4.2-.7l-.9-2.1c-.2-.4-.3-.5-.7-.5z"/></svg></span><span class="cta-divider" aria-hidden="true"></span><span>ENTRAR GRÁTIS<br>NO GRUPO VIP</span><span class="cta-arrow" aria-hidden="true">›</span></a></div></section>
</main>
<footer class="footer"><div class="shell footer-inner"><span>© Ofertismo • Ofertas, Descontos e Cupons.</span></div></footer>
<div class="sticky" id="sticky"><a class="cta join-cta" href="/entrar/direto"><span class="cta-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.7 15L2 22l5.2-1.3A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-3.7 15.1l-.4-.2-2.7.7.7-2.6-.2-.4A8 8 0 0 1 12 4z"/></svg></span><span class="cta-divider" aria-hidden="true"></span><span>ENTRAR GRÁTIS NO GRUPO VIP</span><span class="cta-arrow" aria-hidden="true">›</span></a></div>
<script>
(function(){
 var menu=document.getElementById('menu-toggle'),nav=document.getElementById('navigation');
 function closeMenu(){nav.hidden=true;menu.setAttribute('aria-expanded','false');menu.setAttribute('aria-label','Abrir menu')}
 menu.addEventListener('click',function(){var open=menu.getAttribute('aria-expanded')!=='true';nav.hidden=!open;menu.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-label',open?'Fechar menu':'Abrir menu')});
 nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeMenu)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')closeMenu()});
 document.addEventListener('click',function(e){if(!e.target.closest('.nav-wrap'))closeMenu()});

 var artMenuButton=document.getElementById('v3-art-menu-btn'),artMenu=document.getElementById('v3-art-menu');
 function closeArtMenu(){
   artMenu.hidden=true;
   artMenuButton.setAttribute('aria-expanded','false');
   artMenuButton.setAttribute('aria-label','Abrir menu');
 }
 artMenuButton.addEventListener('click',function(){
   var open=artMenuButton.getAttribute('aria-expanded')!=='true';
   artMenu.hidden=!open;
   artMenuButton.setAttribute('aria-expanded',String(open));
   artMenuButton.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');
 });
 artMenu.querySelectorAll('a').forEach(function(a){a.addEventListener('click',closeArtMenu)});
 document.addEventListener('keydown',function(e){if(e.key==='Escape')closeArtMenu()});
 document.addEventListener('click',function(e){if(!e.target.closest('.v3-art-menu')&&!e.target.closest('.v3-art-menu-toggle'))closeArtMenu()});
 var p=new URLSearchParams(location.search),origin=(p.get('origem')||p.get('utm_source')||'').toLowerCase().trim(),source='direto';
 if(['meta','facebook','instagram','fb','ig','metaads'].includes(origin)||(!origin&&p.has('fbclid')))source='meta';
 else if(['team','teamlanders','team-landers'].includes(origin))source='team';
 else if(['telegram','tg'].includes(origin))source='telegram';
 else if(['social','tiktok','youtube'].includes(origin))source='social';
 else if(origin)source='outro';
 var registry=${JSON.stringify(CREATIVE_REGISTRY)},requestedCampaign=p.get('utm_campaign'),requestedCreative=p.get('utm_content');
 var creative=(source==='meta'&&Object.prototype.hasOwnProperty.call(registry,requestedCampaign)&&registry[requestedCampaign].includes(requestedCreative))?requestedCreative:'';
 var campaign=creative?requestedCampaign:'';
  var ctas=document.querySelectorAll('.join-cta'),baseHref='/entrar/'+source+(creative?'?utm_campaign='+encodeURIComponent(campaign)+'&utm_content='+encodeURIComponent(creative):'');
  // Use the server-validated href; only fall back for the standalone template fixture.
  var targetHref=baseHref,firstCTA=ctas[0];
  if(firstCTA&&firstCTA.href){try{var ssr=new URL(firstCTA.href,location.origin);if(ssr.origin===location.origin&&ssr.pathname==='/entrar/'+source&&ssr.searchParams.get('utm_campaign')===(campaign||null)&&ssr.searchParams.get('utm_content')===(creative||null))targetHref=ssr.pathname+ssr.search;}catch{}}
  ctas.forEach(function(a){a.href=targetHref});
  var detail={},targetParams=new URL(targetHref,location.origin).searchParams;
  ['campaign_id','adset_id','ad_id','platform','placement'].forEach(function(k){var v=targetParams.get(k);if(v)detail[k]=v});
 var sticky=document.getElementById('sticky'),heroCTA=document.getElementById('hero-cta'),artCTA=document.getElementById('v3-art-cta'),cookieNoticeHeight=0;
 function syncSticky(){var mobile=window.matchMedia('(max-width:640px)').matches,current=mobile?artCTA:heroCTA,rect=current.getBoundingClientRect(),limit=window.innerHeight-cookieNoticeHeight,offscreen=rect.bottom>limit||rect.bottom<=0||(typeof rect.top==='number'&&rect.top<0),shortTouch=!mobile&&typeof navigator!=='undefined'&&navigator.maxTouchPoints>0&&window.innerHeight<=500,covered=cookieNoticeHeight>0&&offscreen;sticky.classList.toggle('active',mobile&&(rect.bottom<=0||rect.bottom>limit||(typeof rect.top==='number'&&rect.top<0))||(!mobile&&(covered||shortTouch&&offscreen)));sticky.classList.toggle('cookie-cta',!mobile&&(covered||shortTouch&&offscreen))}
 window.addEventListener('scroll',syncSticky,{passive:true});window.addEventListener('resize',syncSticky);syncSticky();
 if(location.hostname==='localhost')return;
 var ticket=__OFT_MEASUREMENT_TICKET__;
 var preview=typeof ticket==='string'&&ticket.endsWith('.preview')&&location.hostname.endsWith('-ofertismo-link-router.porraloca42.workers.dev');
 if(!preview&&location.origin!=='https://ofertismo.com.br')return;
 var pageId=ticket?ticket.split('.')[0]:'', initialized=false, leadSent=false, pageviewSent=false, pageviewTimer=null;
 function preference(){return document.cookie.split(';').map(function(s){return s.trim()}).find(function(s){return s==='oft_measure=yes'||s==='oft_measure=no'})||''}
 function clearMeasurementTickets(){
  document.querySelectorAll('.join-cta').forEach(function(a){var target=new URL(a.href,location.origin);if(target.searchParams.has('measurement_ticket')){target.searchParams.delete('measurement_ticket');a.href=target.pathname+target.search}});
 }
 function cancelPageview(){if(pageviewTimer!==null){clearTimeout(pageviewTimer);pageviewTimer=null;}}
 function readFbp(){
  return document.cookie.split(';').map(function(part){return part.trim()}).find(function(part){
   return /^_fbp=fb[.][0-9]{1,3}[.][0-9]{10,16}[.][0-9]{1,30}$/.test(part);
  })||'';
 }
 function clearFbp(){
  var expired='_fbp=; Path=/; Max-Age=0; SameSite=Lax; Secure';
  document.cookie=expired;
  document.cookie=expired+'; Domain=ofertismo.com.br';
 }
 function prepareFbp(){
  if(preview||preference()!=='oft_measure=yes')return;
  try{
   if(readFbp())return;
   var random=crypto.getRandomValues(new Uint32Array(2));
   var number=String(random[0]%1000000000)+String(random[1]%1000000000).padStart(9,'0');
   // ofertismo.com.br is domain index 2. Use the documented Meta cookie format
   // and prepare only the browser ID, before the asynchronous Pixel loads.
   clearFbp();
   document.cookie='_fbp=fb.2.'+Date.now()+'.'+number+'; Domain=ofertismo.com.br; Path=/; Max-Age=7776000; SameSite=Lax; Secure';
  }catch{} // Browser restrictions must never interrupt navigation.
 }
 function sendPageview(){
  cancelPageview();
  if(pageviewSent||!initialized||preference()!=='oft_measure=yes')return;
  pageviewSent=true;
  var click=p.get('fbclid')||'',headers={'x-oft-source':source,'x-oft-campaign':campaign,'x-oft-creative':creative};
    Object.keys(detail).forEach(function(k){headers['x-oft-'+k]=detail[k]});
  if(/^[A-Za-z0-9_-]{1,512}$/.test(click))headers['x-oft-fbclid']=click;
  fetch('/api/measurement/pageview',{method:'POST',body:ticket,headers:headers,keepalive:true,credentials:'same-origin'}).catch(function(){});
 }
 function waitForFbp(attempt){
  cancelPageview();
  if(pageviewSent||!initialized||preference()!=='oft_measure=yes')return;
  if(readFbp()||attempt>=12){sendPageview();return;}
  pageviewTimer=setTimeout(function(){pageviewTimer=null;waitForFbp(attempt+1)},100);
 }
 window.addEventListener('pagehide',sendPageview);
 function initialize(){
  if(!ticket||preference()!=='oft_measure=yes')return;
  prepareFbp();
  if(initialized){if(window.fbq)fbq('consent','grant');waitForFbp(0);return;}
  initialized=true;
  if(preview){window.fbq=function(){(window.__oftPreviewEvents=window.__oftPreviewEvents||[]).push(Array.from(arguments))};}
  !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  fbq('set','autoConfig',false,'29104010142601422');
  fbq('init','29104010142601422');fbq('consent','grant');
  fbq('track','PageView',{},{eventID:pageId+'_PageView'});
  waitForFbp(0);
 }
 var preferences=document.createElement('section');
 preferences.setAttribute('aria-label','Preferências de privacidade');
 preferences.id='cookie-notice';
 preferences.style.cssText='position:fixed;bottom:0;left:0;right:0;z-index:60;padding:8px 12px calc(8px + env(safe-area-inset-bottom,0px));background:#18181b;color:#fff;font:13px/1.35 system-ui;text-align:left;border-top:1px solid #555;box-shadow:0 -3px 16px #0005;max-height:40vh;box-sizing:border-box;overflow-y:auto;overscroll-behavior:contain';
 preferences.innerHTML='<div style="max-width:600px;margin:0 auto"><div style="display:flex;align-items:center;justify-content:space-between;gap:8px"><strong style="font-size:15px">Aviso de cookies</strong><button type="button" data-choice="no" aria-label="Fechar sem aceitar" title="Fechar sem aceitar" style="display:inline-flex;align-items:center;justify-content:center;width:44px;height:44px;flex:0 0 44px;padding:0;border:0;background:transparent;color:#fff;font:24px system-ui;cursor:pointer">&times;</button></div><p style="margin:0 0 8px">Utilizamos cookies para melhorar sua experi&ecirc;ncia e medir nossos an&uacute;ncios.</p><button type="button" data-choice="yes" style="display:flex;width:100%;align-items:center;justify-content:center;min-height:44px;padding:8px 12px;border:1px solid #777;border-radius:8px;background:#303030;color:#fff;font:600 15px system-ui;cursor:pointer">Aceitar</button><a style="display:flex;align-items:center;justify-content:center;min-height:32px;color:#fff;font-size:13px;text-decoration:underline" href="/privacidade">Pol&iacute;tica de privacidade</a></div>';
 preferences.querySelectorAll('button').forEach(function(b){b.onclick=function(){
  var choice=b.getAttribute('data-choice');
  document.cookie='oft_measure='+choice+'; Path=/; Max-Age=15552000; SameSite=Lax; Secure';
  preferences.hidden=true;syncCookieLayout();
  fetch('/api/operational/choice',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(Object.assign({choice:choice,source:source,campaign:campaign,creative:creative},detail)),credentials:'omit',keepalive:true}).catch(function(){});
  if(choice==='yes')initialize();else{
   cancelPageview();
   clearMeasurementTickets();
   if(window.fbq)fbq('consent','revoke');
   if(!preview)try{clearFbp()}catch{}
  }
 }});
 var footer=document.querySelector('footer');
 footer.before(preferences);preferences.hidden=!!preference();
 // Aviso fixo, sem modal. Reserva espaço e eleva o CTA flutuante enquanto visível.
 function syncCookieLayout(){
  cookieNoticeHeight=preferences.hidden?0:Math.ceil(preferences.getBoundingClientRect().height||0);
  sticky.style.bottom=cookieNoticeHeight+'px';sticky.style.paddingBottom=cookieNoticeHeight?'10px':'';
  footer.style.marginBottom=cookieNoticeHeight+'px';
  syncSticky();
 }
 window.addEventListener('resize',syncCookieLayout);
 if(typeof window.ResizeObserver==='function')new window.ResizeObserver(syncCookieLayout).observe(preferences);
 if(window.visualViewport)window.visualViewport.addEventListener('resize',syncCookieLayout);
 syncCookieLayout();
 var manage=document.createElement('button');manage.type='button';manage.textContent='Preferências de cookies';manage.style.cssText='background:none;border:0;text-decoration:underline;color:inherit;cursor:pointer;font:inherit';
 manage.onclick=function(){preferences.hidden=false;syncCookieLayout()};document.querySelector('.footer-inner').appendChild(manage);
 initialize();
 // A short-lived transaction ID is not used for marketing or across page visits.
 var operation=typeof crypto!=='undefined'&&typeof crypto.randomUUID==='function'?crypto.randomUUID():null,joinBusy=false;
 function canMeasure(){return Boolean(ticket&&initialized&&preference()==='oft_measure=yes')}
 function fallbackJoin(target){
  if(operation)target.searchParams.set('operation',operation);
  if(canMeasure())target.searchParams.set('measurement_ticket',ticket);
  else target.searchParams.delete('measurement_ticket');
  location.assign(target.pathname+target.search);
 }
 function showJoinStatus(message){
  var status=document.getElementById('join-status');
  if(!status){status=document.createElement('div');status.id='join-status';status.setAttribute('role','status');status.style.cssText='position:fixed;top:12px;left:12px;right:12px;z-index:70;padding:12px;border-radius:8px;background:#18181b;color:#fff;text-align:center;font:14px system-ui';document.body.appendChild(status)}
  status.textContent=message;
 }
 window.addEventListener('pageshow',function(){joinBusy=false});
 document.querySelectorAll('.join-cta').forEach(function(a){a.addEventListener('click',async function(e){
  if(!e||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button>0||!operation)return;
  e.preventDefault();if(joinBusy)return;joinBusy=true;
  var target=new URL(a.href,location.origin);
  if(canMeasure())sendPageview();
  var body={operation:operation},headers={'content-type':'application/json'};
  if(canMeasure()){body.ticket=ticket;var click=p.get('fbclid')||'';if(/^[A-Za-z0-9_-]{1,512}$/.test(click))headers['x-oft-fbclid']=click;}
  var timer;
  try{
   var result=await Promise.race([fetch(target.pathname+target.search,{method:'POST',headers:headers,body:JSON.stringify(body),credentials:'same-origin',keepalive:true}).then(async function(r){return {status:r.status,data:await r.json()}}),new Promise(function(_,reject){timer=setTimeout(function(){reject(new Error('redirect_timeout'))},1500)})]);
   clearTimeout(timer);
   if(result.status===503){joinBusy=false;showJoinStatus(result.data.error||'Grupo indisponível. Tente novamente.');return;}
   if(result.status!==200||!result.data||result.data.ok!==true)throw new Error('redirect_invalid');
   var destination=new URL(result.data.url,location.origin);
   var valid=preview?destination.origin===location.origin&&destination.pathname==='/preview-redirect-done':destination.protocol==='https:'&&['chat.whatsapp.com','whatsapp.com','t.me','telegram.me'].includes(destination.hostname)&&!destination.username&&!destination.password;
   if(!valid)throw new Error('redirect_target');
   if(canMeasure()&&!leadSent&&result.data.leadEventID===pageId+'_Lead'){leadSent=true;if(window.fbq)fbq('track','Lead',{},{eventID:result.data.leadEventID});}
   location.assign(destination.href);
  }catch(err){clearTimeout(timer);fallbackJoin(target);}
 })});

})();
</script>
</body></html>`;
export { privacyHtml } from './landing.mjs';
