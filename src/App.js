import { useState, useRef, useEffect } from "react";

/* ═══════════════════════════════════════════════════════════════════════════
   GLOBAL CSS
═══════════════════════════════════════════════════════════════════════════ */
const CSS = `
@import url('https://fonts.googleapis.com/css2?family=Sora:wght@300;400;500;600;700;800&family=Playfair+Display:wght@700&family=JetBrains+Mono:wght@400;500&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0;}
:root{
  --bg:#07101f; --s1:#0c1628; --s2:#111e35; --s3:#172540; --s4:#1e2f4e;
  --bd:rgba(80,130,220,.15); --bd2:rgba(80,130,220,.30);
  --admin:#4f8eff; --adim:rgba(79,142,255,.13);
  --doc:#00d4a8;   --ddim:rgba(0,212,168,.13);
  --pat:#ff7043;   --pdim:rgba(255,112,67,.13);
  --tx:#ddeeff; --t2:#7a9abf; --t3:#3d5470;
  --danger:#ff5a5a; --warn:#ffb347; --green:#00d4a8;
  --r:10px; --rs:7px; --shadow:0 20px 60px rgba(0,0,0,.7);
  --ff:'Sora',sans-serif; --fd:'Playfair Display',serif; --fm:'JetBrains Mono',monospace;
}
html,body{height:100%;background:var(--bg);color:var(--tx);font-family:var(--ff);font-size:13px;line-height:1.6;}
::-webkit-scrollbar{width:4px;}::-webkit-scrollbar-track{background:transparent;}::-webkit-scrollbar-thumb{background:var(--s4);border-radius:4px;}

/* Shell */
.shell{display:flex;height:100vh;overflow:hidden;}

/* Sidebar */
.sidebar{width:220px;flex-shrink:0;display:flex;flex-direction:column;overflow:hidden;border-right:1px solid var(--bd);transition:background .3s;}
.sb-logo{padding:16px 14px 14px;border-bottom:1px solid var(--bd);display:flex;align-items:center;gap:10px;}
.sb-logo-ic{width:34px;height:34px;border-radius:10px;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:16px;}
.sb-nav{flex:1;padding:10px 7px;overflow-y:auto;}
.sb-section{margin-bottom:18px;}
.sb-section-label{font-size:9px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:var(--t3);padding:0 9px 6px;}
.si{display:flex;align-items:center;gap:9px;padding:8px 9px;border-radius:var(--rs);cursor:pointer;color:var(--t2);font-size:12.5px;font-weight:500;margin-bottom:2px;transition:all .15s;position:relative;white-space:nowrap;}
.si:hover{background:rgba(255,255,255,.04);color:var(--tx);}
.si.active{color:var(--tx);}
.si-icon{font-size:15px;width:18px;text-align:center;flex-shrink:0;}
.si-badge{margin-left:auto;font-size:10px;font-weight:700;border-radius:10px;padding:1px 6px;color:#030810;}
.sb-footer{padding:10px 7px;border-top:1px solid var(--bd);}
.sb-user-row{display:flex;align-items:center;gap:9px;padding:7px 9px;border-radius:var(--rs);cursor:pointer;}
.sb-user-row:hover{background:rgba(255,255,255,.04);}
.sb-uname{font-size:12px;font-weight:600;}
.sb-urole{font-size:10px;color:var(--t3);}
.sb-logout-btn{width:100%;margin-top:6px;padding:7px;border-radius:var(--rs);border:1px solid var(--bd);background:transparent;color:var(--t2);font-size:12px;cursor:pointer;font-family:var(--ff);transition:all .15s;}
.sb-logout-btn:hover{background:var(--s2);color:var(--tx);}

/* Main */
.main{flex:1;display:flex;flex-direction:column;overflow:hidden;}
.topbar{height:52px;flex-shrink:0;background:var(--s1);border-bottom:1px solid var(--bd);display:flex;align-items:center;padding:0 20px;gap:12px;position:relative;}
.topbar-title{font-size:17px;font-weight:700;flex:1;}
.topbar-date{font-size:10px;color:var(--t3);display:block;font-weight:400;margin-top:1px;}
.content{flex:1;overflow-y:auto;padding:22px;}

/* Avatar button + dropdown */
.av-btn{position:relative;}
.av{width:34px;height:34px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;cursor:pointer;transition:all .2s;border:2px solid transparent;}
.av:hover{filter:brightness(1.15);}
.av-dropdown{position:absolute;top:calc(100% + 10px);right:0;z-index:200;background:var(--s2);border:1px solid var(--bd2);border-radius:12px;width:220px;box-shadow:var(--shadow);animation:fadeUp .15s ease;overflow:hidden;}
@keyframes fadeUp{from{opacity:0;transform:translateY(8px);}to{opacity:1;transform:translateY(0);}}
.av-dd-header{padding:14px 14px 10px;border-bottom:1px solid var(--bd);}
.av-dd-name{font-size:13px;font-weight:700;}
.av-dd-email{font-size:10.5px;color:var(--t3);margin-top:1px;}
.av-dd-section{padding:6px 6px;}
.av-dd-label{font-size:9px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--t3);padding:4px 8px 2px;}
.av-dd-item{display:flex;align-items:center;gap:9px;padding:8px 10px;border-radius:var(--rs);cursor:pointer;transition:all .15s;font-size:12.5px;color:var(--t2);}
.av-dd-item:hover{background:var(--s3);color:var(--tx);}
.av-dd-item.current{font-weight:600;}
.av-dd-sep{height:1px;background:var(--bd);margin:4px 6px;}
.av-dd-logout{display:flex;align-items:center;gap:9px;padding:9px 10px;border-radius:var(--rs);cursor:pointer;font-size:12.5px;color:var(--danger);transition:all .15s;margin:4px 6px 8px;}
.av-dd-logout:hover{background:rgba(255,90,90,.1);}

/* Badges */
.badge{display:inline-flex;align-items:center;padding:2px 8px;border-radius:20px;font-size:10px;font-weight:600;white-space:nowrap;}
.b-green{background:rgba(0,212,168,.12);color:var(--doc);}
.b-blue{background:rgba(79,142,255,.12);color:var(--admin);}
.b-orange{background:rgba(255,112,67,.12);color:var(--pat);}
.b-red{background:rgba(255,90,90,.12);color:var(--danger);}
.b-yellow{background:rgba(255,179,71,.12);color:var(--warn);}
.b-gray{background:var(--s3);color:var(--t2);}

/* Buttons */
.btn{display:inline-flex;align-items:center;gap:5px;padding:8px 16px;border-radius:var(--rs);font-size:12.5px;font-weight:600;cursor:pointer;border:none;font-family:var(--ff);white-space:nowrap;transition:all .15s;}
.btn:hover{filter:brightness(1.1);transform:translateY(-1px);}
.btn:active{transform:translateY(0);}
.btn-primary{background:var(--admin);color:#030810;}
.btn-doc{background:var(--doc);color:#030810;}
.btn-pat{background:var(--pat);color:#1a0500;}
.btn-outline{background:transparent;color:var(--t2);border:1px solid var(--bd);}
.btn-outline:hover{background:var(--s2);color:var(--tx);}
.btn-danger{background:rgba(255,90,90,.1);color:var(--danger);border:1px solid rgba(255,90,90,.2);}
.btn-danger:hover{background:rgba(255,90,90,.2);}
.btn-sm{padding:5px 11px;font-size:11.5px;}
.btn-xs{padding:3px 9px;font-size:11px;}

/* Cards */
.card{background:var(--s1);border:1px solid var(--bd);border-radius:var(--r);padding:18px;transition:border-color .15s;}
.card:hover{border-color:var(--bd2);}
.card-hd{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;}
.card-title{font-size:13px;font-weight:600;}

/* Stat cards */
.stat-grid{display:grid;gap:14px;margin-bottom:20px;}
.sg4{grid-template-columns:repeat(4,1fr);}
.sg3{grid-template-columns:repeat(3,1fr);}
.sg2{grid-template-columns:1fr 1fr;}
.scard{background:var(--s1);border:1px solid var(--bd);border-radius:var(--r);padding:16px;transition:all .15s;position:relative;overflow:hidden;}
.scard:hover{border-color:var(--bd2);transform:translateY(-2px);}
.scard-icon{width:34px;height:34px;border-radius:9px;display:flex;align-items:center;justify-content:center;font-size:15px;margin-bottom:12px;}
.scard-val{font-size:26px;font-weight:800;line-height:1;margin-bottom:4px;}
.scard-label{font-size:11px;color:var(--t2);margin-bottom:4px;}
.scard-delta{font-size:10px;}
.delta-up{color:var(--green);}.delta-dn{color:var(--danger);}.delta-nt{color:var(--t3);}

/* Grid layouts */
.g2{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin-bottom:20px;}
.g3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-bottom:20px;}

/* Table */
.table-wrap{overflow-x:auto;}
table{width:100%;border-collapse:collapse;}
thead tr{border-bottom:1px solid var(--bd);}
th{padding:9px 12px;text-align:left;font-size:10px;font-weight:700;color:var(--t3);text-transform:uppercase;letter-spacing:.07em;white-space:nowrap;}
td{padding:10px 12px;font-size:12.5px;color:var(--t2);border-bottom:1px solid rgba(80,130,220,.05);}
tr:last-child td{border-bottom:none;}
tbody tr{transition:background .15s;}
tbody tr:hover td{background:var(--s2);color:var(--tx);}
.td-primary{color:var(--tx);font-weight:600;}
.tag{display:inline-block;padding:2px 8px;border-radius:4px;font-size:11px;background:var(--s3);color:var(--t2);}

/* Bar chart */
.mini-chart{display:flex;align-items:flex-end;gap:4px;height:72px;}
.bar-col{flex:1;border-radius:3px 3px 0 0;min-height:3px;opacity:.75;transition:opacity .15s;cursor:pointer;}
.bar-col:hover{opacity:1;}
.chart-x{display:flex;gap:4px;margin-top:6px;}
.chart-x span{flex:1;text-align:center;font-size:9px;color:var(--t3);}

/* Progress bar */
.pb{height:4px;background:var(--s3);border-radius:3px;overflow:hidden;margin-top:5px;}
.pf{height:100%;border-radius:3px;}

/* Timeline */
.tl{padding-left:16px;position:relative;}
.tl::before{content:'';position:absolute;left:3px;top:8px;bottom:8px;width:1px;background:var(--bd);}
.tli{position:relative;padding-bottom:14px;}
.tld{position:absolute;left:-15px;top:5px;width:7px;height:7px;border-radius:50%;border:2px solid var(--bg);}
.tl-date{font-size:10px;color:var(--t3);margin-bottom:2px;}
.tl-body{font-size:11.5px;color:var(--t2);}

/* Appointment card */
.appt-card{background:var(--s2);border:1px solid var(--bd);border-radius:var(--r);padding:11px 13px;margin-bottom:8px;display:flex;gap:11px;align-items:flex-start;transition:all .15s;cursor:pointer;}
.appt-card:hover{border-color:var(--bd2);background:var(--s3);}
.appt-time{text-align:center;min-width:46px;background:var(--s1);border-radius:var(--rs);padding:6px;border:1px solid var(--bd);}
.appt-t{font-size:12px;font-weight:700;font-family:var(--fm);line-height:1;}
.appt-am{font-size:9px;color:var(--t3);text-transform:uppercase;margin-top:1px;}

/* Vitals */
.vgrid{display:grid;grid-template-columns:1fr 1fr;gap:9px;}
.vcard{background:var(--s2);border:1px solid var(--bd);border-radius:var(--rs);padding:12px;}
.vlabel{font-size:9.5px;color:var(--t3);text-transform:uppercase;letter-spacing:.07em;margin-bottom:2px;margin-top:6px;}
.vval{font-size:20px;font-weight:700;line-height:1;}
.vunit{font-size:10px;color:var(--t3);margin-left:2px;}

/* Medicine card */
.med-card{background:var(--s2);border:1px solid var(--bd);border-radius:var(--rs);padding:10px 13px;margin-bottom:8px;display:flex;align-items:center;gap:11px;transition:all .15s;}
.med-card:hover{border-color:var(--bd2);}

/* Report card */
.rep-card{background:var(--s2);border:1px solid var(--bd);border-radius:var(--rs);padding:11px 13px;margin-bottom:8px;display:flex;gap:11px;align-items:center;cursor:pointer;transition:all .15s;}
.rep-card:hover{background:var(--s3);border-color:var(--bd2);}
.rep-icon{width:36px;height:36px;border-radius:var(--rs);display:flex;align-items:center;justify-content:center;font-size:17px;flex-shrink:0;}

/* Patient row */
.pt-row{display:flex;align-items:center;gap:10px;padding:9px;border-radius:var(--rs);cursor:pointer;transition:all .15s;border:1px solid transparent;margin-bottom:4px;}
.pt-row:hover{background:var(--s2);border-color:var(--bd);}
.pt-row.sel{border-color:var(--bd2);}
.pt-av{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:700;flex-shrink:0;}

/* Tabs */
.tabs{display:flex;gap:2px;border-bottom:1px solid var(--bd);margin-bottom:16px;}
.tab{padding:7px 13px;font-size:12px;font-weight:500;color:var(--t2);cursor:pointer;border-bottom:2px solid transparent;margin-bottom:-1px;transition:all .15s;}
.tab:hover{color:var(--tx);}
.tab.active{color:var(--tx);border-bottom-color:currentColor;}

/* Modal */
.overlay{position:fixed;inset:0;z-index:100;background:rgba(0,0,0,.78);backdrop-filter:blur(5px);display:flex;align-items:flex-start;justify-content:center;padding:28px 16px;overflow-y:auto;}
.modal{background:var(--s1);border:1px solid var(--bd2);border-radius:16px;padding:28px;width:100%;max-width:700px;margin:auto;box-shadow:var(--shadow);animation:slideUp .2s ease;}
.modal-sm{max-width:430px;}
@keyframes slideUp{from{opacity:0;transform:translateY(16px);}to{opacity:1;transform:translateY(0);}}
.modal-head{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:24px;}
.modal-title{font-size:19px;font-weight:700;}
.modal-subtitle{font-size:11px;color:var(--t3);margin-top:3px;}
.modal-footer{display:flex;gap:10px;justify-content:flex-end;margin-top:24px;padding-top:18px;border-top:1px solid var(--bd);}

/* Step bar */
.step-bar{display:flex;align-items:center;margin-bottom:26px;}
.step-item{display:flex;align-items:center;flex:1;}
.step-dot{width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0;transition:all .2s;}
.step-dot.done{background:var(--admin);color:#030810;}
.step-dot.active{background:var(--adim);color:var(--admin);border:2px solid var(--admin);}
.step-dot.idle{background:var(--s3);color:var(--t3);border:1px solid var(--bd);}
.step-label{font-size:11px;font-weight:600;margin-left:8px;white-space:nowrap;}
.step-label.done{color:var(--t2);}.step-label.active{color:var(--admin);}.step-label.idle{color:var(--t3);}
.step-line{flex:1;height:1px;background:var(--bd);margin:0 8px;}
.step-line.done{background:var(--admin);}

/* Form */
.fsec-label{font-size:10.5px;font-weight:700;color:var(--admin);text-transform:uppercase;letter-spacing:.08em;margin-bottom:14px;padding-bottom:8px;border-bottom:1px solid var(--bd);}
.fg{margin-bottom:14px;}
.fg label{display:block;font-size:10px;font-weight:700;color:var(--t2);text-transform:uppercase;letter-spacing:.07em;margin-bottom:6px;}
.req{color:var(--danger);margin-left:2px;}
.fi{width:100%;background:var(--s2);border:1px solid var(--bd);border-radius:var(--rs);padding:9px 12px;color:var(--tx);font-size:13px;font-family:var(--ff);outline:none;transition:border .15s;}
.fi:focus{border-color:var(--admin);box-shadow:0 0 0 3px rgba(79,142,255,.07);}
.fi.err{border-color:var(--danger);}
.fi::placeholder{color:var(--t3);}
select.fi option{background:var(--s2);}
textarea.fi{resize:vertical;min-height:75px;}
.err-msg{font-size:10.5px;color:var(--danger);margin-top:4px;}
.grid2{display:grid;grid-template-columns:1fr 1fr;gap:14px;}
.grid3{display:grid;grid-template-columns:1fr 1fr 1fr;gap:14px;}

/* Summary box */
.summary-box{background:var(--s2);border:1px solid var(--bd);border-radius:var(--rs);padding:16px;margin-top:4px;}
.summary-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;}
.sum-key{font-size:10px;color:var(--t3);margin-bottom:2px;}
.sum-val{font-size:12px;font-weight:600;color:var(--tx);}

/* Toast */
.toast{position:fixed;bottom:22px;right:22px;z-index:300;background:var(--s2);border:1px solid var(--bd2);border-radius:var(--rs);padding:12px 18px;display:flex;align-items:center;gap:10px;font-size:12.5px;box-shadow:var(--shadow);min-width:240px;animation:slideUp .2s ease;border-left:3px solid var(--green);}

/* Login page */
.login-page{min-height:100vh;display:flex;align-items:center;justify-content:center;background:var(--bg);background-image:radial-gradient(ellipse 60% 50% at 15% 60%,rgba(79,142,255,.07) 0%,transparent 100%),radial-gradient(ellipse 50% 60% at 85% 30%,rgba(0,212,168,.06) 0%,transparent 100%);position:relative;overflow:hidden;}
.grid-bg{position:absolute;inset:0;background-image:linear-gradient(rgba(79,142,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(79,142,255,.04) 1px,transparent 1px);background-size:38px 38px;pointer-events:none;}
.login-wrap{width:100%;max-width:460px;padding:20px;animation:slideUp .4s ease;}
.login-brand{text-align:center;margin-bottom:28px;}
.brand-icon{width:60px;height:60px;border-radius:18px;margin:0 auto 12px;background:linear-gradient(135deg,var(--admin),var(--doc));display:flex;align-items:center;justify-content:center;font-size:28px;}
.brand-name{font-size:30px;font-weight:800;}.brand-name span{color:var(--admin);}
.brand-sub{font-size:10px;color:var(--t3);letter-spacing:.14em;text-transform:uppercase;margin-top:3px;}
.login-card{background:var(--s1);border:1px solid var(--bd);border-radius:20px;overflow:hidden;}
.role-tabs{display:grid;grid-template-columns:repeat(3,1fr);}
.role-tab{padding:16px 8px;text-align:center;cursor:pointer;transition:all .2s;border-bottom:2px solid transparent;}
.role-tab:hover{background:var(--s2);}
.role-tab.active-admin{border-bottom-color:var(--admin);background:var(--adim);}
.role-tab.active-doc{border-bottom-color:var(--doc);background:var(--ddim);}
.role-tab.active-pat{border-bottom-color:var(--pat);background:var(--pdim);}
.role-tab-icon{font-size:22px;margin-bottom:5px;display:block;}
.role-tab-name{font-size:11px;font-weight:600;color:var(--t2);}
.role-tab.active-admin .role-tab-name,.role-tab.active-doc .role-tab-name,.role-tab.active-pat .role-tab-name{color:var(--tx);}
.login-form-wrap{padding:24px;}
.login-title{font-size:21px;font-weight:700;margin-bottom:4px;}
.login-desc{font-size:12px;color:var(--t2);margin-bottom:22px;}
.field-wrap{position:relative;margin-bottom:14px;}
.field-wrap label{display:block;font-size:10px;font-weight:700;color:var(--t2);text-transform:uppercase;letter-spacing:.07em;margin-bottom:6px;}
.field-icon{position:absolute;left:11px;bottom:9px;font-size:14px;pointer-events:none;}
.fi-login{width:100%;background:var(--s2);border:1px solid var(--bd);border-radius:var(--rs);padding:9px 12px 9px 36px;color:var(--tx);font-size:13px;font-family:var(--ff);outline:none;transition:border .15s;}
.fi-login:focus{border-color:var(--focus-c,var(--admin));}
.fi-login::placeholder{color:var(--t3);}
.demo-hint{font-size:10.5px;color:var(--t3);background:var(--s3);border-radius:var(--rs);padding:7px 10px;font-family:var(--fm);margin-bottom:16px;border-left:2px solid var(--hint-c,var(--admin));}
.login-btn{width:100%;padding:11px;border-radius:var(--rs);border:none;font-size:13px;font-weight:700;font-family:var(--ff);cursor:pointer;transition:all .2s;display:flex;align-items:center;justify-content:center;gap:7px;}
.login-btn:hover{filter:brightness(1.1);}
.login-btn-admin{background:linear-gradient(135deg,var(--admin),#6fa3ff);color:#030810;}
.login-btn-doctor{background:linear-gradient(135deg,var(--doc),#00f0c0);color:#020e0a;}
.login-btn-patient{background:linear-gradient(135deg,var(--pat),#ff9a76);color:#1a0700;}
.login-sec-note{text-align:center;margin-top:12px;font-size:10px;color:var(--t3);}

/* Detail panel */
.detail-header{background:var(--s1);border:1px solid var(--bd);border-radius:var(--r);padding:22px;display:flex;gap:18px;align-items:flex-start;margin-bottom:16px;}
.detail-avatar{width:62px;height:62px;border-radius:50%;flex-shrink:0;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;background:var(--adim);color:var(--admin);border:2px solid rgba(79,142,255,.25);}
.info-row{display:flex;align-items:flex-start;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--bd);font-size:12px;}
.info-row:last-child{border-bottom:none;}
.info-key{color:var(--t3);font-size:11px;}
.info-val{color:var(--tx);font-weight:600;text-align:right;max-width:220px;}

/* Book appointment steps */
.book-steps{display:flex;align-items:center;gap:10px;margin-bottom:20px;}
.book-dot{width:26px;height:26px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;flex-shrink:0;transition:all .2s;}
.slot-pill{padding:8px 18px;border-radius:var(--rs);border:1px solid var(--bd);background:var(--s2);cursor:pointer;font-family:var(--fm);font-size:13px;font-weight:600;transition:all .2s;}
.slot-pill:hover{border-color:var(--bd2);}

/* Misc */
.section-heading{font-size:20px;font-weight:700;margin-bottom:4px;}
.section-sub{font-size:11px;color:var(--t3);margin-bottom:20px;}
.sep{height:1px;background:var(--bd);margin:14px 0;}
.mono{font-family:var(--fm);}
.empty-state{text-align:center;padding:48px 20px;color:var(--t3);}
.empty-icon{font-size:36px;margin-bottom:10px;opacity:.4;}
`;

/* ═══════════════════════════════════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════════════════════════════════ */
const INITIAL_PATIENTS = [
  { id:"PT-001", name:"Arundhati Sharma", age:"42", gender:"Female", blood:"O+", phone:"+91 98765 43210", email:"arundhati@email.com", address:"12 MG Road, Jaipur", doctor:"Dr. Rohan Mehta", ward:"Cardiology", status:"Admitted", diagnosis:"Hypertension", severity:"Medium", weight:"68 kg", height:"162 cm", allergies:"None", emergency:"Ramesh Sharma (+91 98001 11222)", notes:"On anti-hypertensive therapy. Monitor BP twice daily.", date:"2024-03-10" },
  { id:"PT-002", name:"Vikram Nair", age:"35", gender:"Male", blood:"B+", phone:"+91 87654 32109", email:"vikram@email.com", address:"45 Lal Bagh, Jaipur", doctor:"Dr. Sunita Patel", ward:"Orthopedics", status:"Outpatient", diagnosis:"Fracture – Left Femur", severity:"High", weight:"74 kg", height:"178 cm", allergies:"Penicillin", emergency:"Meera Nair (+91 98002 22333)", notes:"Post-operative. Physiotherapy 3x/week.", date:"2024-03-12" },
  { id:"PT-003", name:"Priya Menon", age:"28", gender:"Female", blood:"A-", phone:"+91 76543 21098", email:"priya@email.com", address:"8 Civil Lines, Jaipur", doctor:"Dr. Kavitha Reddy", ward:"Maternity", status:"Admitted", diagnosis:"Prenatal Care – 32 weeks", severity:"Low", weight:"61 kg", height:"155 cm", allergies:"None", emergency:"Arun Menon (+91 98003 33444)", notes:"Routine prenatal monitoring.", date:"2024-03-08" },
  { id:"PT-004", name:"Rajan Gupta", age:"58", gender:"Male", blood:"AB+", phone:"+91 65432 10987", email:"rajan@email.com", address:"3 Tonk Road, Jaipur", doctor:"Dr. Mohan Iyer", ward:"Oncology", status:"Critical", diagnosis:"Lung Carcinoma – Stage III", severity:"Critical", weight:"55 kg", height:"170 cm", allergies:"Sulfa drugs", emergency:"Sunita Gupta (+91 98004 44555)", notes:"Chemo cycle 3 in progress.", date:"2024-03-05" },
  { id:"PT-005", name:"Sunita Devi", age:"67", gender:"Female", blood:"O-", phone:"+91 54321 09876", email:"sunita@email.com", address:"22 Vaishali Nagar, Jaipur", doctor:"Dr. Pradeep Kumar", ward:"Neurology", status:"Discharged", diagnosis:"Ischemic Stroke", severity:"High", weight:"59 kg", height:"153 cm", allergies:"Aspirin (mild)", emergency:"Rajiv Devi (+91 98005 55666)", notes:"Follow-up physiotherapy scheduled.", date:"2024-02-28" },
];
const DOCTORS_LIST = ["Dr. Rohan Mehta","Dr. Sunita Patel","Dr. Kavitha Reddy","Dr. Mohan Iyer","Dr. Pradeep Kumar","Dr. Ananya Joshi","Dr. Kiran Bose"];
const WARDS_LIST   = ["Cardiology","Orthopedics","Maternity","Oncology","Neurology","Emergency","Dermatology","ICU","General","Pediatrics","Psychiatry"];
const BLOOD_GROUPS = ["A+","A-","B+","B-","AB+","AB-","O+","O-"];
const TODAY_APPTS  = [
  { id:1, patient:"Arundhati Sharma", time:"09:00", ampm:"AM", type:"Follow-up", status:"Completed",   reason:"BP Check" },
  { id:2, patient:"Kiran Bose",       time:"10:30", ampm:"AM", type:"New",       status:"In Progress", reason:"Chest pain" },
  { id:3, patient:"Leela Nair",       time:"11:00", ampm:"AM", type:"Follow-up", status:"Waiting",     reason:"Echo review" },
  { id:4, patient:"Arjun Shetty",     time:"02:00", ampm:"PM", type:"Emergency", status:"Scheduled",   reason:"Palpitations" },
  { id:5, patient:"Meena Roy",        time:"03:30", ampm:"PM", type:"Follow-up", status:"Scheduled",   reason:"Meds review" },
];
const MY_MEDS = [
  { name:"Amlodipine",   dose:"5mg",   freq:"Once daily",    time:"8:00 AM",  icon:"💊", taken:true  },
  { name:"Bisoprolol",   dose:"2.5mg", freq:"Once daily",    time:"8:00 AM",  icon:"💊", taken:true  },
  { name:"Aspirin",      dose:"75mg",  freq:"Once daily",    time:"1:00 PM",  icon:"💊", taken:false },
  { name:"Atorvastatin", dose:"20mg",  freq:"Once bedtime",  time:"10:00 PM", icon:"💊", taken:false },
];
const MY_REPORTS = [
  { name:"ECG Report",     date:"2024-03-11", doctor:"Dr. Rohan Mehta", type:"Cardiology", icon:"❤️", status:"Normal"   },
  { name:"CBC Blood Test", date:"2024-03-09", doctor:"Dr. Rohan Mehta", type:"Lab",        icon:"🩸", status:"Normal"   },
  { name:"Chest X-Ray",    date:"2024-02-28", doctor:"Dr. Rohan Mehta", type:"Radiology",  icon:"🫁", status:"Review"   },
  { name:"Lipid Profile",  date:"2024-02-15", doctor:"Dr. Rohan Mehta", type:"Lab",        icon:"🧪", status:"Abnormal" },
];
const AVAIL_SLOTS = [
  { doc:"Dr. Rohan Mehta",   spec:"Cardiology",  exp:"14 yrs", rating:"4.9", fee:"₹800",  avatar:"RM",
    dates:[{ date:"Mar 20, Thu", slots:["9:00 AM","10:00 AM","11:30 AM","2:00 PM","3:30 PM","4:30 PM"] },{ date:"Mar 21, Fri", slots:["10:00 AM","11:00 AM","2:30 PM","4:00 PM"] },{ date:"Mar 24, Mon", slots:["9:30 AM","11:00 AM","3:00 PM"] }]},
  { doc:"Dr. Sunita Patel",  spec:"Orthopedics", exp:"11 yrs", rating:"4.7", fee:"₹700",  avatar:"SP",
    dates:[{ date:"Mar 20, Thu", slots:["9:30 AM","11:00 AM","2:00 PM","4:00 PM"] },{ date:"Mar 22, Sat", slots:["10:00 AM","11:30 AM","12:30 PM"] },{ date:"Mar 25, Tue", slots:["9:00 AM","10:30 AM","2:00 PM","3:30 PM"] }]},
  { doc:"Dr. Kavitha Reddy", spec:"Gynecology",  exp:"16 yrs", rating:"4.8", fee:"₹750",  avatar:"KR",
    dates:[{ date:"Mar 21, Fri", slots:["11:00 AM","12:00 PM","3:00 PM","4:30 PM","5:00 PM"] },{ date:"Mar 23, Sun", slots:["10:00 AM","11:00 AM"] },{ date:"Mar 24, Mon", slots:["9:00 AM","10:30 AM","2:00 PM","4:00 PM"] }]},
  { doc:"Dr. Mohan Iyer",    spec:"Oncology",    exp:"20 yrs", rating:"4.9", fee:"₹1200", avatar:"MI",
    dates:[{ date:"Mar 21, Fri", slots:["10:00 AM","12:00 PM","3:00 PM"] },{ date:"Mar 24, Mon", slots:["9:00 AM","11:00 AM","2:30 PM","4:30 PM"] },{ date:"Mar 26, Wed", slots:["10:30 AM","2:00 PM"] }]},
  { doc:"Dr. Pradeep Kumar", spec:"Neurology",   exp:"13 yrs", rating:"4.6", fee:"₹900",  avatar:"PK",
    dates:[{ date:"Mar 20, Thu", slots:["9:00 AM","10:30 AM","12:00 PM","3:00 PM","5:00 PM"] },{ date:"Mar 22, Sat", slots:["10:00 AM","11:30 AM","1:00 PM"] },{ date:"Mar 25, Tue", slots:["9:30 AM","11:00 AM","2:00 PM","4:00 PM"] }]},
  { doc:"Dr. Ananya Joshi",  spec:"Dermatology", exp:"8 yrs",  rating:"4.7", fee:"₹600",  avatar:"AJ",
    dates:[{ date:"Mar 21, Fri", slots:["9:00 AM","10:00 AM","11:00 AM","2:00 PM","3:00 PM","4:00 PM"] },{ date:"Mar 23, Sun", slots:["11:00 AM","12:00 PM","2:00 PM"] },{ date:"Mar 26, Wed", slots:["9:30 AM","10:30 AM","3:30 PM","4:30 PM"] }]},
  { doc:"Dr. Kiran Bose",    spec:"Emergency",   exp:"10 yrs", rating:"4.8", fee:"₹500",  avatar:"KB",
    dates:[{ date:"Mar 20, Thu", slots:["8:00 AM","9:00 AM","10:00 AM","11:00 AM","12:00 PM","2:00 PM","3:00 PM","4:00 PM","5:00 PM"] },{ date:"Mar 21, Fri", slots:["8:00 AM","9:00 AM","10:00 AM","2:00 PM","3:00 PM","4:00 PM"] },{ date:"Mar 22, Sat", slots:["9:00 AM","10:00 AM","11:00 AM","3:00 PM"] }]},
];
const ROLE_USERS = {
  admin:   { name:"Admin Sharma",    email:"admin@medpulse.in",   initials:"AS" },
  doctor:  { name:"Dr. Rohan Mehta", email:"doctor@medpulse.in",  initials:"RM" },
  patient: { name:"Arundhati Sharma",email:"patient@medpulse.in", initials:"AS" },
};

/* ═══════════════════════════════════════════════════════════════════════════
   HELPERS
═══════════════════════════════════════════════════════════════════════════ */
function statusBadge(s) {
  const m = { Admitted:"b-blue", Outpatient:"b-green", Critical:"b-red", Discharged:"b-gray", "In Progress":"b-blue", Waiting:"b-yellow", Scheduled:"b-gray", Completed:"b-green", Normal:"b-green", Review:"b-yellow", Abnormal:"b-red" };
  return <span className={`badge ${m[s]||"b-gray"}`}>{s}</span>;
}
function sevBadge(s) {
  const m = { Critical:"b-red", High:"b-yellow", Medium:"b-blue", Low:"b-green" };
  return <span className={`badge ${m[s]||"b-gray"}`}>{s}</span>;
}
function MiniBar({ data, color, labels }) {
  const mx = Math.max(...data);
  return (
    <div>
      <div className="mini-chart">
        {data.map((v,i) => <div key={i} className="bar-col" style={{ height:`${Math.round(v/mx*100)}%`, background:color }} />)}
      </div>
      <div className="chart-x">{(labels||["M","T","W","T","F","S","S"]).map((l,i)=><span key={i}>{l}</span>)}</div>
    </div>
  );
}
function ProgBar({ v, color }) {
  return <div className="pb"><div className="pf" style={{ width:`${v}%`, background:color }} /></div>;
}
function StatCard({ icon, val, label, delta, deltaClass, bg, vc }) {
  return (
    <div className="scard">
      <div className="scard-icon" style={{ background:bg }}>{icon}</div>
      <div className="scard-val" style={{ color:vc }}>{val}</div>
      <div className="scard-label">{label}</div>
      <div className={`scard-delta ${deltaClass}`}>{delta}</div>
    </div>
  );
}
function genId(patients) {
  const nums = patients.map(p => parseInt(p.id.split("-")[1]||0));
  return `PT-${String((nums.length ? Math.max(...nums) : 0)+1).padStart(3,"0")}`;
}
function blankForm() {
  return { name:"",age:"",gender:"",blood:"",phone:"",email:"",address:"",ward:"",doctor:"",diagnosis:"",status:"Admitted",severity:"Low",weight:"",height:"",allergies:"",emergency:"",notes:"" };
}
function validateStep(step, form) {
  const e = {};
  if (step===1) {
    if (!form.name?.trim()) e.name="Full name is required";
    if (!form.age||isNaN(form.age)||+form.age<1||+form.age>120) e.age="Valid age 1–120 required";
    if (!form.gender) e.gender="Select gender";
    if (!form.blood)  e.blood="Select blood group";
    if (!form.phone?.trim()) e.phone="Phone required";
    else if (!/^[\d\s\+\-]{7,15}$/.test((form.phone||"").trim())) e.phone="Invalid phone format";
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email="Invalid email";
  }
  if (step===2) {
    if (!form.ward)              e.ward="Select a ward";
    if (!form.doctor)            e.doctor="Select attending doctor";
    if (!form.diagnosis?.trim()) e.diagnosis="Diagnosis required";
    if (!form.status)            e.status="Select status";
    if (!form.severity)          e.severity="Select severity";
  }
  return e;
}

/* ═══════════════════════════════════════════════════════════════════════════
   LOGIN PAGE
═══════════════════════════════════════════════════════════════════════════ */
function LoginPage({ onLogin }) {
  const [role, setRole] = useState("admin");
  const [email, setEmail] = useState("admin@medpulse.in");
  const [pass, setPass]   = useState("admin123");
  const [loading, setLoading] = useState(false);

  const CONFIG = {
    admin:   { label:"Admin",   icon:"👑", hint:"admin@medpulse.in / admin123",   desc:"Full system access — patients, doctors & analytics", btnCls:"login-btn-admin",   focusC:"var(--admin)", hintC:"var(--admin)", activeClass:"active-admin" },
    doctor:  { label:"Doctor",  icon:"🩺", hint:"doctor@medpulse.in / doctor123",  desc:"Schedule, patient records & analytics",              btnCls:"login-btn-doctor",  focusC:"var(--doc)",   hintC:"var(--doc)",   activeClass:"active-doc"   },
    patient: { label:"Patient", icon:"🧑‍⚕️", hint:"patient@medpulse.in / patient123",desc:"Reports, medicines & book appointments",             btnCls:"login-btn-patient", focusC:"var(--pat)",   hintC:"var(--pat)",   activeClass:"active-pat"   },
  };

  function pickRole(r) {
    setRole(r);
    setEmail(CONFIG[r].hint.split(" / ")[0]);
    setPass(CONFIG[r].hint.split(" / ")[1]);
  }
  function submit() {
    setLoading(true);
    setTimeout(() => { setLoading(false); onLogin(role); }, 800);
  }

  const C = CONFIG[role];
  return (
    <div className="login-page">
      <div className="grid-bg" />
      <div className="login-wrap">
        <div className="login-brand">
          <div className="brand-icon">🏥</div>
          <div className="brand-name">Med<span>Pulse</span></div>
          <div className="brand-sub">Healthcare Management System</div>
        </div>
        <div className="login-card">
          <div className="role-tabs">
            {Object.entries(CONFIG).map(([k,v]) => (
              <div key={k} className={`role-tab ${role===k ? v.activeClass : ""}`} onClick={() => pickRole(k)}>
                <span className="role-tab-icon">{v.icon}</span>
                <div className="role-tab-name">{v.label}</div>
              </div>
            ))}
          </div>
          <div style={{ height:1, background:"var(--bd)" }} />
          <div className="login-form-wrap">
            <div className="login-title">Sign in as <span style={{ color:C.focusC }}>{C.label}</span></div>
            <div className="login-desc">{C.desc}</div>
            <div className="field-wrap">
              <label>Email Address</label>
              <span className="field-icon">✉️</span>
              <input className="fi-login" style={{ "--focus-c":C.focusC }} type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="your@email.com" />
            </div>
            <div className="field-wrap">
              <label>Password</label>
              <span className="field-icon">🔒</span>
              <input className="fi-login" style={{ "--focus-c":C.focusC }} type="password" value={pass} onChange={e=>setPass(e.target.value)} placeholder="••••••••" />
            </div>
            <div className="demo-hint" style={{ "--hint-c":C.hintC }}>Demo → {C.hint}</div>
            <button className={`login-btn ${C.btnCls}`} onClick={submit} disabled={loading}>
              {loading ? <><span style={{ width:14,height:14,border:"2px solid currentColor",borderTopColor:"transparent",borderRadius:"50%",display:"inline-block",animation:"spin .7s linear infinite" }} />Authenticating…</> : `Sign in as ${C.label} →`}
            </button>
            <div className="login-sec-note">🔐 JWT secured · bcrypt hashed · Rate limited</div>
          </div>
        </div>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg);}}`}</style>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   AVATAR DROPDOWN
═══════════════════════════════════════════════════════════════════════════ */
function AvatarDropdown({ role, onLogout, onSwitch }) {
  const [open, setOpen] = useState(false);
  const ref = useRef();
  const u = ROLE_USERS[role];
  const roleColor = role==="admin" ? "var(--admin)" : role==="doctor" ? "var(--doc)" : "var(--pat)";
  const roleDim   = role==="admin" ? "var(--adim)"  : role==="doctor" ? "var(--ddim)" : "var(--pdim)";
  const roleBorder= role==="admin" ? "rgba(79,142,255,.35)" : role==="doctor" ? "rgba(0,212,168,.35)" : "rgba(255,112,67,.35)";

  useEffect(() => {
    function handler(e) { if (ref.current && !ref.current.contains(e.target)) setOpen(false); }
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const switchRoles = ["admin","doctor","patient"].filter(r => r !== role);

  return (
    <div className="av-btn" ref={ref}>
      <div className="av" style={{ background:roleDim, color:roleColor, borderColor:roleBorder }} onClick={() => setOpen(o=>!o)}>
        {u.initials}
      </div>
      {open && (
        <div className="av-dropdown">
          <div className="av-dd-header">
            <div className="av-dd-name">{u.name}</div>
            <div className="av-dd-email">{u.email}</div>
            <div style={{ marginTop:6 }}><span className={`badge ${role==="admin"?"b-blue":role==="doctor"?"b-green":"b-orange"}`}>{role.toUpperCase()}</span></div>
          </div>
          <div className="av-dd-section">
            <div className="av-dd-label">Switch Role</div>
            {switchRoles.map(r => (
              <div key={r} className="av-dd-item" onClick={() => { setOpen(false); onSwitch(r); }}>
                <span style={{ fontSize:16 }}>{r==="admin"?"👑":r==="doctor"?"🩺":"🧑‍⚕️"}</span>
                <div>
                  <div style={{ fontWeight:600, color:"var(--tx)", fontSize:12.5 }}>{ROLE_USERS[r].name}</div>
                  <div style={{ fontSize:10, color:"var(--t3)" }}>Login as {r}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="av-dd-sep" />
          <div className="av-dd-logout" onClick={() => { setOpen(false); onLogout(); }}>
            <span style={{ fontSize:15 }}>🚪</span>
            <span style={{ fontWeight:600 }}>Sign Out</span>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PATIENT ADD/EDIT MODAL
═══════════════════════════════════════════════════════════════════════════ */
function PatientModal({ editData, onClose, onSave }) {
  const isEdit = !!editData;
  const [step, setStep]     = useState(1);
  const [form, setForm]     = useState(isEdit ? {...editData} : blankForm());
  const [errors, setErrors] = useState({});

  const set = (k,v) => setForm(f=>({...f,[k]:v}));
  const clearErr = k => setErrors(e=>{ const n={...e}; delete n[k]; return n; });

  function next() {
    const errs = validateStep(step, form);
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setErrors({}); setStep(s=>s+1);
  }
  function back() { setErrors({}); setStep(s=>s-1); }
  function submit() {
    const all = { ...validateStep(1,form), ...validateStep(2,form) };
    if (Object.keys(all).length) { setErrors(all); setStep(Object.keys(validateStep(1,form)).length ? 1 : 2); return; }
    onSave(form);
  }

  const inp = (field, placeholder, type="text", extra={}) => (
    <input className={`fi${errors[field]?" err":""}`} type={type} value={form[field]||""} placeholder={placeholder}
      onChange={e=>{ set(field,e.target.value); clearErr(field); }} {...extra} />
  );
  const sel = (field, opts, ph="Select…") => (
    <select className={`fi${errors[field]?" err":""}`} value={form[field]||""} onChange={e=>{ set(field,e.target.value); clearErr(field); }}>
      <option value="">{ph}</option>
      {opts.map(o=><option key={o} value={o}>{o}</option>)}
    </select>
  );
  const F = ({ label, required, error, children }) => (
    <div className="fg">
      <label>{label}{required && <span className="req">*</span>}</label>
      {children}
      {error && <div className="err-msg">⚠ {error}</div>}
    </div>
  );

  const steps = ["Personal Info","Medical Info","Additional Details"];
  return (
    <div className="overlay" onClick={e=>e.target===e.currentTarget&&onClose()}>
      <div className="modal">
        <div className="modal-head">
          <div>
            <div className="modal-title">{isEdit?"✏️ Edit Patient Record":"➕ Register New Patient"}</div>
            <div className="modal-subtitle">Step {step} of 3 · {steps[step-1]}</div>
          </div>
          <button className="btn btn-outline btn-xs" style={{ fontSize:16,padding:"4px 10px",lineHeight:1 }} onClick={onClose}>✕</button>
        </div>
        {/* Step bar */}
        <div className="step-bar">
          {steps.map((lbl,i) => {
            const n=i+1; const state=n<step?"done":n===step?"active":"idle";
            return (
              <div className="step-item" key={n}>
                <div className={`step-dot ${state}`}>{n<step?"✓":n}</div>
                <span className={`step-label ${state}`}>{lbl}</span>
                {i<steps.length-1 && <div className={`step-line ${n<step?"done":""}`} />}
              </div>
            );
          })}
        </div>

        {step===1 && <>
          <div className="fsec-label">Personal Information</div>
          <div className="grid2">
            <F label="Full Name" required error={errors.name}>{inp("name","e.g. Arundhati Sharma")}</F>
            <F label="Age" required error={errors.age}>{inp("age","e.g. 42","number",{min:1,max:120})}</F>
          </div>
          <div className="grid3">
            <F label="Gender" required error={errors.gender}>{sel("gender",["Male","Female","Other"])}</F>
            <F label="Blood Group" required error={errors.blood}>{sel("blood",BLOOD_GROUPS)}</F>
            <F label="Phone" required error={errors.phone}>{inp("phone","+91 XXXXX XXXXX","tel")}</F>
          </div>
          <div className="grid2">
            <F label="Email" error={errors.email}>{inp("email","patient@email.com","email")}</F>
            <F label="Address">{inp("address","Street, City")}</F>
          </div>
        </>}

        {step===2 && <>
          <div className="fsec-label">Medical Information</div>
          <div className="grid2">
            <F label="Ward / Department" required error={errors.ward}>{sel("ward",WARDS_LIST,"Select ward…")}</F>
            <F label="Attending Doctor" required error={errors.doctor}>{sel("doctor",DOCTORS_LIST,"Select doctor…")}</F>
          </div>
          <F label="Primary Diagnosis" required error={errors.diagnosis}>{inp("diagnosis","e.g. Hypertension, Type 2 Diabetes…")}</F>
          <div className="grid2">
            <F label="Status" required error={errors.status}>{sel("status",["Admitted","Outpatient","Critical","Discharged"])}</F>
            <F label="Severity" required error={errors.severity}>{sel("severity",["Low","Medium","High","Critical"])}</F>
          </div>
          <div className="grid2">
            <F label="Weight">{inp("weight","e.g. 68 kg")}</F>
            <F label="Height">{inp("height","e.g. 162 cm")}</F>
          </div>
        </>}

        {step===3 && <>
          <div className="fsec-label">Additional Details</div>
          <div className="grid2">
            <F label="Known Allergies">{inp("allergies","e.g. Penicillin, None")}</F>
            <F label="Emergency Contact">{inp("emergency","Name + Phone")}</F>
          </div>
          <F label="Clinical Notes">
            <textarea className="fi" value={form.notes||""} onChange={e=>set("notes",e.target.value)} placeholder="Clinical observations, treatment notes…" />
          </F>
          <div className="summary-box">
            <div style={{ fontSize:11,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12 }}>📋 Summary Preview</div>
            <div className="summary-grid">
              {[["Name",form.name||"—"],["Age / Gender",`${form.age||"—"} / ${form.gender||"—"}`],["Blood",form.blood||"—"],["Phone",form.phone||"—"],["Ward",form.ward||"—"],["Doctor",form.doctor||"—"],["Diagnosis",form.diagnosis||"—"],["Status / Severity",`${form.status||"—"} / ${form.severity||"—"}`]].map(([k,v])=>(
                <div key={k}><div className="sum-key">{k}</div><div className="sum-val">{v}</div></div>
              ))}
            </div>
          </div>
        </>}

        <div className="modal-footer">
          {step>1 ? <button className="btn btn-outline btn-sm" onClick={back}>← Back</button>
                  : <button className="btn btn-outline btn-sm" onClick={onClose}>Cancel</button>}
          {step<3 ? <button className="btn btn-primary btn-sm" onClick={next}>Next →</button>
                  : <button className="btn btn-primary btn-sm" onClick={submit}>{isEdit?"💾 Save Changes":"➕ Add Patient"}</button>}
        </div>
      </div>
    </div>
  );
}

function DeleteModal({ patient, onCancel, onConfirm }) {
  return (
    <div className="overlay" onClick={e=>e.target===e.currentTarget&&onCancel()}>
      <div className="modal modal-sm">
        <div className="modal-head">
          <div className="modal-title" style={{ color:"var(--danger)" }}>🗑 Delete Patient</div>
          <button className="btn btn-outline btn-xs" style={{ fontSize:16,padding:"4px 10px",lineHeight:1 }} onClick={onCancel}>✕</button>
        </div>
        <div style={{ background:"rgba(255,90,90,.07)",border:"1px solid rgba(255,90,90,.18)",borderRadius:"var(--rs)",padding:14,marginBottom:18 }}>
          <div style={{ fontSize:14,fontWeight:700,marginBottom:4 }}>{patient.name}</div>
          <div style={{ fontSize:11.5,color:"var(--t2)" }}>{patient.id} · {patient.ward} · {patient.diagnosis}</div>
        </div>
        <div style={{ fontSize:13,color:"var(--t2)",lineHeight:1.6 }}>
          This permanently removes the record. This action <strong style={{ color:"var(--danger)" }}>cannot be undone</strong>.
        </div>
        <div className="modal-footer">
          <button className="btn btn-outline btn-sm" onClick={onCancel}>Cancel</button>
          <button className="btn btn-danger btn-sm" onClick={() => onConfirm(patient.id)}>Yes, Delete</button>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PATIENT DETAIL
═══════════════════════════════════════════════════════════════════════════ */
function PatientDetail({ patient, onBack, onEdit, onDelete }) {
  return (
    <div>
      <button className="btn btn-outline btn-sm" style={{ marginBottom:18 }} onClick={onBack}>← Back to Patients</button>
      <div className="detail-header">
        <div className="detail-avatar">{patient.name.charAt(0)}</div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:21,fontWeight:700,marginBottom:5 }}>{patient.name}</div>
          <div style={{ display:"flex",gap:8,flexWrap:"wrap",marginBottom:9 }}>
            {statusBadge(patient.status)} {sevBadge(patient.severity)}
          </div>
          <div style={{ display:"flex",gap:16,flexWrap:"wrap",fontSize:11.5,color:"var(--t2)" }}>
            <span>🆔 {patient.id}</span><span>🎂 {patient.age}y · {patient.gender}</span>
            <span>🩸 {patient.blood}</span><span>📞 {patient.phone}</span>
            {patient.email&&<span>✉️ {patient.email}</span>}
            <span>🏥 {patient.ward}</span><span>👨‍⚕️ {patient.doctor}</span><span>📅 {patient.date}</span>
          </div>
        </div>
        <div style={{ display:"flex",gap:8,flexShrink:0 }}>
          <button className="btn btn-primary btn-sm" onClick={()=>onEdit(patient)}>✏️ Edit</button>
          <button className="btn btn-danger btn-sm" onClick={()=>onDelete(patient)}>🗑 Delete</button>
        </div>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
        <div className="card">
          <div style={{ fontSize:11,fontWeight:700,color:"var(--admin)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12 }}>Medical Information</div>
          {[["Diagnosis",patient.diagnosis],["Ward",patient.ward],["Doctor",patient.doctor],["Status",patient.status],["Severity",patient.severity],["Allergies",patient.allergies||"None"],["Weight",patient.weight||"—"],["Height",patient.height||"—"]].map(([k,v])=>(
            <div className="info-row" key={k}><span className="info-key">{k}</span><span className="info-val">{v}</span></div>
          ))}
        </div>
        <div className="card">
          <div style={{ fontSize:11,fontWeight:700,color:"var(--admin)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12 }}>Personal Information</div>
          {[["Phone",patient.phone],["Email",patient.email||"—"],["Address",patient.address||"—"],["Emergency",patient.emergency||"—"]].map(([k,v])=>(
            <div className="info-row" key={k}><span className="info-key">{k}</span><span className="info-val" style={{ maxWidth:220 }}>{v}</span></div>
          ))}
          {patient.notes&&<div style={{ paddingTop:12 }}>
            <div style={{ fontSize:10,color:"var(--t3)",marginBottom:4,textTransform:"uppercase",letterSpacing:".07em" }}>Clinical Notes</div>
            <div style={{ fontSize:12,color:"var(--t2)",lineHeight:1.6 }}>{patient.notes}</div>
          </div>}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PATIENTS PAGE (shared by Admin & Doctor)
═══════════════════════════════════════════════════════════════════════════ */
function PatientsPage({ role, patients, setPatients, showToast }) {
  const [search, setSearch]   = useState("");
  const [fStatus, setFStatus] = useState("All");
  const [fWard, setFWard]     = useState("All");
  const [modal, setModal]     = useState(null);
  const [delTarget, setDel]   = useState(null);
  const [detail, setDetail]   = useState(null);

  const wards = ["All",...new Set(patients.map(p=>p.ward))];
  const filtered = patients.filter(p => {
    const q = search.toLowerCase();
    return (fStatus==="All"||p.status===fStatus) && (fWard==="All"||p.ward===fWard) &&
      (!q||p.name.toLowerCase().includes(q)||p.id.toLowerCase().includes(q)||p.diagnosis.toLowerCase().includes(q)||p.doctor.toLowerCase().includes(q));
  });

  function handleSave(form) {
    if (modal && modal!=="add") {
      setPatients(ps=>ps.map(p=>p.id===modal.id?{...p,...form}:p));
      setDetail(d=>d?.id===modal.id?{...d,...form}:d);
      showToast(`${form.name}'s record updated`);
    } else {
      const np = {...form, id:genId(patients), date:new Date().toISOString().slice(0,10)};
      setPatients(ps=>[...ps,np]);
      setDetail(np);
      showToast(`${np.name} (${np.id}) registered`);
    }
    setModal(null);
  }
  function handleDelete(id) {
    const pt = patients.find(p=>p.id===id);
    setPatients(ps=>ps.filter(p=>p.id!==id));
    if (detail?.id===id) setDetail(null);
    setDel(null);
    showToast(`${pt.name} removed`, "var(--danger)");
  }

  const accentColor = role==="admin" ? "var(--admin)" : "var(--doc)";

  if (detail) return (
    <>
      <PatientDetail patient={detail} onBack={()=>setDetail(null)} onEdit={p=>setModal(p)} onDelete={p=>setDel(p)} />
      {modal && <PatientModal editData={modal==="add"?null:modal} onClose={()=>setModal(null)} onSave={handleSave} />}
      {delTarget && <DeleteModal patient={delTarget} onCancel={()=>setDel(null)} onConfirm={handleDelete} />}
    </>
  );

  return (
    <>
      <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:20 }}>
        <div>
          <div className="section-heading">{role==="admin"?"All Patients":"My Patients"}</div>
          <div className="section-sub">{filtered.length} of {patients.length} patients · {patients.filter(p=>p.status==="Critical").length} critical</div>
        </div>
        {role==="admin" && <button className="btn btn-primary" onClick={()=>setModal("add")}>➕ Add New Patient</button>}
      </div>

      <div className="card" style={{ marginBottom:16 }}>
        <div style={{ display:"flex",gap:10,flexWrap:"wrap",alignItems:"center" }}>
          <div style={{ flex:1,minWidth:200,display:"flex",alignItems:"center",gap:8,background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:"var(--rs)",padding:"8px 12px" }}>
            <span style={{ fontSize:14,color:"var(--t3)" }}>🔍</span>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search name, ID, diagnosis, doctor…"
              style={{ background:"none",border:"none",outline:"none",color:"var(--tx)",fontSize:12.5,fontFamily:"var(--ff)",width:"100%" }} />
            {search && <span onClick={()=>setSearch("")} style={{ cursor:"pointer",color:"var(--t3)",fontSize:15 }}>✕</span>}
          </div>
          {[{ val:fStatus, set:setFStatus, opts:["All","Admitted","Outpatient","Critical","Discharged"] },
            { val:fWard,   set:setFWard,   opts:wards }].map((f,i) => (
            <select key={i} value={f.val} onChange={e=>f.set(e.target.value)}
              style={{ background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:"var(--rs)",padding:"8px 12px",color:"var(--tx)",fontSize:12.5,fontFamily:"var(--ff)",outline:"none",cursor:"pointer" }}>
              {f.opts.map(o=><option key={o}>{o}</option>)}
            </select>
          ))}
          {(search||fStatus!=="All"||fWard!=="All") && <button className="btn btn-outline btn-sm" onClick={()=>{setSearch("");setFStatus("All");setFWard("All");}}>Clear</button>}
        </div>
      </div>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>ID</th><th>Patient</th><th>Age / Gender</th><th>Ward</th>
                <th>Doctor</th><th>Diagnosis</th><th>Status</th><th>Severity</th>
                <th style={{ textAlign:"center" }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id}>
                  <td><span className="mono" style={{ fontSize:11,color:accentColor }}>{p.id}</span></td>
                  <td>
                    <div className="td-primary" style={{ cursor:"pointer" }} onClick={()=>setDetail(p)}>{p.name}</div>
                    <div style={{ fontSize:10.5,color:"var(--t3)",marginTop:1 }}>{p.phone}</div>
                  </td>
                  <td>{p.age} / {p.gender.charAt(0)}</td>
                  <td><span className="tag">{p.ward}</span></td>
                  <td style={{ color:"var(--t2)",maxWidth:150,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis" }}>{p.doctor}</td>
                  <td style={{ maxWidth:170,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis",color:"var(--t2)" }}>{p.diagnosis}</td>
                  <td>{statusBadge(p.status)}</td>
                  <td>{sevBadge(p.severity)}</td>
                  <td>
                    <div style={{ display:"flex",alignItems:"center",gap:6,justifyContent:"center" }}>
                      <button className="btn btn-outline btn-xs" onClick={()=>setDetail(p)} title="View">👁</button>
                      {role==="admin" && <>
                        <button className="btn btn-outline btn-xs" onClick={()=>setModal(p)} title="Edit">✏️</button>
                        <button className="btn btn-danger btn-xs" onClick={()=>setDel(p)} title="Delete">🗑</button>
                      </>}
                    </div>
                  </td>
                </tr>
              ))}
              {filtered.length===0 && (
                <tr><td colSpan={9}>
                  <div className="empty-state">
                    <div className="empty-icon">🔍</div>
                    <div>No patients match your filters</div>
                    <button className="btn btn-outline btn-sm" style={{ marginTop:12 }} onClick={()=>{setSearch("");setFStatus("All");setFWard("All");}}>Clear filters</button>
                  </div>
                </td></tr>
              )}
            </tbody>
          </table>
        </div>
        {filtered.length>0 && <div style={{ paddingTop:10,fontSize:11,color:"var(--t3)" }}>Showing {filtered.length} patient{filtered.length!==1?"s":""}</div>}
      </div>

      {modal && <PatientModal editData={modal==="add"?null:modal} onClose={()=>setModal(null)} onSave={handleSave} />}
      {delTarget && <DeleteModal patient={delTarget} onCancel={()=>setDel(null)} onConfirm={handleDelete} />}
    </>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ADMIN DASHBOARD
═══════════════════════════════════════════════════════════════════════════ */
function AdminDash({ patients }) {
  const critical = patients.filter(p=>p.severity==="Critical");
  return (
    <div>
      <div style={{ background:"linear-gradient(135deg,rgba(79,142,255,.09),rgba(79,142,255,.02))",border:"1px solid rgba(79,142,255,.2)",borderRadius:"var(--r)",padding:18,marginBottom:20,display:"flex",gap:14,alignItems:"center" }}>
        <div style={{ fontSize:32 }}>👑</div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:18,fontWeight:700,marginBottom:3 }}>Admin Dashboard — Full Access</div>
          <div style={{ fontSize:12,color:"var(--t2)" }}>Complete visibility over all patients, doctors, appointments and system health.</div>
        </div>
      </div>
      <div className="stat-grid sg4">
        <StatCard icon="👥" val={patients.length}         label="Total Patients"   delta="↑ 12% this week" deltaClass="delta-up" bg="var(--adim)" vc="var(--admin)" />
        <StatCard icon="🩺" val={DOCTORS_LIST.length}     label="Active Doctors"   delta="All on duty"     deltaClass="delta-nt" bg="var(--adim)" vc="var(--admin)" />
        <StatCard icon="🚨" val={critical.length}         label="Critical Cases"   delta="⚠ Needs attention" deltaClass="delta-dn" bg="var(--adim)" vc="var(--admin)" />
        <StatCard icon="📅" val={TODAY_APPTS.length}      label="Today's Appts"    delta="3 remaining"     deltaClass="delta-nt" bg="var(--adim)" vc="var(--admin)" />
      </div>
      <div className="g2">
        <div className="card">
          <div className="card-hd"><span className="card-title">Weekly Admissions</span><span className="badge b-blue">This Week</span></div>
          <MiniBar data={[4,7,5,9,6,8,7]} color="var(--admin)" />
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">Ward Distribution</span></div>
          {["Cardiology","Orthopedics","Oncology","Maternity","Neurology"].map((w,i)=>{
            const v=[60,25,15,45,30][i];
            return <div key={w} style={{ marginBottom:9 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}><span style={{ fontSize:11 }}>{w}</span><span style={{ fontSize:11,fontWeight:600,color:"var(--admin)" }}>{v}%</span></div>
              <ProgBar v={v} color="var(--admin)" />
            </div>;
          })}
        </div>
      </div>
      <div className="g2">
        <div className="card">
          <div className="card-hd"><span className="card-title">Today's Appointments</span></div>
          {TODAY_APPTS.slice(0,4).map(a=>(
            <div className="appt-card" key={a.id}>
              <div className="appt-time"><div className="appt-t" style={{ color:"var(--admin)" }}>{a.time}</div><div className="appt-am">{a.ampm}</div></div>
              <div style={{ flex:1 }}><div style={{ fontSize:13,fontWeight:600,marginBottom:2 }}>{a.patient}</div><div style={{ fontSize:11,color:"var(--t2)" }}>{a.type} · {a.reason}</div></div>
              {statusBadge(a.status)}
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">Critical Patients</span></div>
          {critical.length===0 && <div style={{ color:"var(--t3)",fontSize:12,padding:"10px 0" }}>No critical patients currently.</div>}
          {critical.map(p=>(
            <div key={p.id} style={{ display:"flex",alignItems:"center",gap:10,padding:"9px 0",borderBottom:"1px solid var(--bd)" }}>
              <div style={{ width:32,height:32,borderRadius:"50%",background:"rgba(255,90,90,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:"var(--danger)",flexShrink:0 }}>{p.name.charAt(0)}</div>
              <div style={{ flex:1 }}><div style={{ fontSize:12.5,fontWeight:600 }}>{p.name}</div><div style={{ fontSize:10.5,color:"var(--t3)" }}>{p.ward}</div></div>
              {sevBadge(p.severity)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   DOCTOR — SHARED STATE (lifted so DoctorDash & DoctorPatientMonitor share it)
═══════════════════════════════════════════════════════════════════════════ */

/* Per-patient doctor records: meds suggestions, comments, next appt */
const INIT_DOCTOR_RECORDS = {
  "PT-001": {
    comments: [
      { id:1, date:"2024-03-10", text:"BP trending high. Continue Amlodipine 5mg. Follow-up in 2 weeks.", author:"Dr. Rohan Mehta" },
      { id:2, date:"2024-02-15", text:"ECG shows mild LVH. No acute changes. Monitor closely.", author:"Dr. Rohan Mehta" },
    ],
    medications: [
      { name:"Amlodipine", dose:"5mg", route:"Oral", freq:"Once daily (morning)", duration:"Ongoing", indication:"Hypertension" },
      { name:"Bisoprolol", dose:"2.5mg", route:"Oral", freq:"Once daily (morning)", duration:"Ongoing", indication:"BP control" },
    ],
    nextAppt: { date:"2024-03-20", time:"10:00 AM", type:"Follow-up", notes:"Check BP response to current meds" },
    vitalsHistory: [
      { date:"Mar 10", bp:"140/90", pulse:82, temp:98.6, spo2:97 },
      { date:"Feb 15", bp:"145/92", pulse:84, temp:98.4, spo2:97 },
      { date:"Jan 20", bp:"148/94", pulse:86, temp:98.5, spo2:96 },
    ],
  },
  "PT-002": {
    comments: [
      { id:1, date:"2024-03-12", text:"X-ray confirms transverse femur fracture. Post-op recovery good. Physio 3x/week.", author:"Dr. Sunita Patel" },
    ],
    medications: [
      { name:"Tramadol", dose:"50mg", route:"Oral", freq:"Twice daily", duration:"2 weeks", indication:"Pain relief" },
      { name:"Calcium + D3", dose:"500mg", route:"Oral", freq:"Once daily (evening)", duration:"3 months", indication:"Bone healing" },
      { name:"Enoxaparin", dose:"40mg", route:"SC", freq:"Once daily", duration:"10 days", indication:"DVT prophylaxis" },
    ],
    nextAppt: { date:"2024-03-25", time:"11:00 AM", type:"Review X-ray", notes:"Repeat X-ray to assess fracture healing" },
    vitalsHistory: [
      { date:"Mar 12", bp:"120/80", pulse:76, temp:99.1, spo2:98 },
      { date:"Mar 08", bp:"118/78", pulse:80, temp:99.4, spo2:97 },
    ],
  },
  "PT-003": {
    comments: [
      { id:1, date:"2024-03-08", text:"32-week prenatal visit. Foetal growth on track. No anomalies. Next scan at 36 weeks.", author:"Dr. Kavitha Reddy" },
    ],
    medications: [
      { name:"Folic Acid", dose:"5mg", route:"Oral", freq:"Once daily", duration:"Till delivery", indication:"Neural tube prevention" },
      { name:"Iron + Vit C", dose:"150mg + 75mg", route:"Oral", freq:"Once daily (afternoon)", duration:"Till delivery", indication:"Anaemia prevention" },
      { name:"Calcium", dose:"500mg", route:"Oral", freq:"Twice daily", duration:"Till delivery", indication:"Bone development" },
    ],
    nextAppt: { date:"2024-04-01", time:"9:30 AM", type:"36-week scan", notes:"Growth scan + GBS test" },
    vitalsHistory: [
      { date:"Mar 08", bp:"110/70", pulse:88, temp:98.4, spo2:99 },
      { date:"Feb 20", bp:"108/68", pulse:86, temp:98.2, spo2:99 },
    ],
  },
  "PT-004": {
    comments: [
      { id:1, date:"2024-03-05", text:"Chemo cycle 3 administered. Patient tolerated Carboplatin + Paclitaxel. Grade 2 nausea — Ondansetron effective.", author:"Dr. Mohan Iyer" },
      { id:2, date:"2024-02-10", text:"PET scan shows disease progression in right hilar nodes. Cycle 3 planned.", author:"Dr. Mohan Iyer" },
    ],
    medications: [
      { name:"Carboplatin", dose:"450mg IV", route:"IV", freq:"Day 1 of cycle", duration:"6 cycles", indication:"Lung carcinoma" },
      { name:"Paclitaxel", dose:"175mg/m²", route:"IV", freq:"Day 1 of cycle", duration:"6 cycles", indication:"Lung carcinoma" },
      { name:"Ondansetron", dose:"8mg", route:"Oral", freq:"3 times daily", duration:"5 days post-chemo", indication:"Anti-emetic" },
      { name:"Dexamethasone", dose:"8mg", route:"IV", freq:"Pre-chemo", duration:"As needed", indication:"Nausea prevention" },
    ],
    nextAppt: { date:"2024-03-26", time:"10:00 AM", type:"Chemo Cycle 4", notes:"CBC before cycle. Check ECOG score. Consider dose reduction if G3 toxicity." },
    vitalsHistory: [
      { date:"Mar 05", bp:"160/100", pulse:94, temp:100.2, spo2:93 },
      { date:"Feb 10", bp:"155/98",  pulse:92, temp:99.8,  spo2:94 },
      { date:"Jan 15", bp:"150/95",  pulse:90, temp:99.4,  spo2:95 },
    ],
  },
  "PT-005": {
    comments: [
      { id:1, date:"2024-02-28", text:"Discharged post ischaemic stroke. Neurological deficit improving. NIHSS score 4. Physio 5x/week.", author:"Dr. Pradeep Kumar" },
    ],
    medications: [
      { name:"Aspirin", dose:"75mg", route:"Oral", freq:"Once daily", duration:"Long-term", indication:"Antiplatelet" },
      { name:"Atorvastatin", dose:"40mg", route:"Oral", freq:"Once at bedtime", duration:"Long-term", indication:"Dyslipidaemia" },
      { name:"Ramipril", dose:"5mg", route:"Oral", freq:"Once daily", duration:"Long-term", indication:"BP control post-stroke" },
    ],
    nextAppt: { date:"2024-03-28", time:"2:00 PM", type:"Neuro Follow-up", notes:"Repeat MRI. Assess NIHSS. Physiotherapy progress review." },
    vitalsHistory: [
      { date:"Feb 28", bp:"130/85", pulse:70, temp:98.8, spo2:96 },
      { date:"Feb 20", bp:"135/88", pulse:72, temp:98.6, spo2:95 },
    ],
  },
};

const MEDICINE_SUGGESTIONS = [
  "Amlodipine 5mg","Amlodipine 10mg","Metoprolol 25mg","Metoprolol 50mg","Atenolol 50mg",
  "Losartan 50mg","Telmisartan 40mg","Ramipril 5mg","Enalapril 10mg","Hydrochlorothiazide 12.5mg",
  "Aspirin 75mg","Aspirin 150mg","Clopidogrel 75mg","Warfarin 5mg","Rivaroxaban 20mg",
  "Atorvastatin 20mg","Atorvastatin 40mg","Rosuvastatin 10mg","Fenofibrate 145mg",
  "Metformin 500mg","Metformin 1000mg","Glimepiride 1mg","Sitagliptin 100mg","Insulin 10U",
  "Amoxicillin 500mg","Azithromycin 500mg","Ciprofloxacin 500mg","Doxycycline 100mg",
  "Pantoprazole 40mg","Ondansetron 4mg","Ondansetron 8mg","Domperidone 10mg",
  "Paracetamol 500mg","Paracetamol 1g","Ibuprofen 400mg","Tramadol 50mg","Diclofenac 50mg",
  "Prednisolone 5mg","Dexamethasone 4mg","Methylprednisolone 16mg",
  "Folic Acid 5mg","Iron Sulphate 200mg","Calcium + D3 500mg","Vitamin B12 500mcg",
];

/* ── Doctor Patient Monitor (My Patients tab) ── */
function DoctorPatientMonitor({ patients, appointments=[] }) {
  const [records, setRecords]     = useState(INIT_DOCTOR_RECORDS);
  const [selPt,   setSelPt]       = useState(patients[0] || null);
  const [tab,     setTab]         = useState("overview");
  const [search,  setSearch]      = useState("");
  const [toast,   setToast]       = useState(null);
  const toastRef = useRef();

  // Per-patient parameter readings (keyed by ptId+paramId)
  const [patientParams, setPatientParams] = useState(() => {
    // Seed with the global INIT_DAILY data for PT-001 (Arundhati - Hypertension, Medium)
    const seed = {};
    Object.entries(INIT_DAILY).forEach(([paramId, entries]) => {
      seed[`PT-001_${paramId}`] = entries;
    });

    // Helper: generate daily readings for date range
    function mkDaily(start, days, base, amp, trend=0, min=null, max=null, dec=0) {
      const out = [];
      for (let i=0; i<days; i++) {
        const d = new Date(start); d.setDate(d.getDate()+i);
        let v = base + trend*(i/days) + amp*(Math.random()-0.5)*2 + Math.sin(i*0.4)*amp*0.4;
        if (min!==null) v = Math.max(min, v);
        if (max!==null) v = Math.min(max, v);
        out.push({ date:d.toISOString().slice(0,10), v:parseFloat(v.toFixed(dec)) });
      }
      return out;
    }
    function mkWeekly(start, weeks, base, amp, trend=0, dec=0) {
      const out = [];
      for (let i=0; i<weeks; i++) {
        const d = new Date(start); d.setDate(d.getDate()+i*7+Math.floor(Math.random()*4));
        let v = base + trend*(i/weeks) + (Math.random()-0.5)*amp*2;
        out.push({ date:d.toISOString().slice(0,10), v:parseFloat(v.toFixed(dec)) });
      }
      return out;
    }

    // ── PT-002: Vikram Nair – Orthopedics fracture (High severity), Post-op recovery
    // HR elevated post-injury, improving. Temp spiked post-op, normalising.
    seed["PT-002_heart_rate"]   = [...mkDaily("2023-04-01",90,78,4,+8,60,95),  ...mkDaily("2023-07-01",92,82,4,-2,70,90), ...mkDaily("2023-10-01",92,79,3,0,65,88),  ...mkDaily("2024-01-01",74,76,3,-4,60,82)];
    seed["PT-002_temperature"]  = [...mkDaily("2023-04-01",90,98.3,0.3,0,97,99.5,1), ...mkDaily("2023-07-01",10,98.4,0.2,+0.8,98,100.5,1), ...mkDaily("2023-07-11",82,99.2,0.5,-0.8,98,101.5,1), ...mkDaily("2023-10-01",92,98.6,0.2,0,98,99.2,1), ...mkDaily("2024-01-01",74,98.5,0.2,0,98,99,1)];
    seed["PT-002_bp_systolic"]  = [...mkDaily("2023-04-01",90,118,5,0,105,130), ...mkDaily("2023-07-01",92,120,6,+4,108,135), ...mkDaily("2023-10-01",92,119,4,0,108,130), ...mkDaily("2024-01-01",74,117,4,-2,105,128)];
    seed["PT-002_bp_diastolic"] = [...mkDaily("2023-04-01",90,76,4,0,65,85),   ...mkDaily("2023-07-01",92,78,4,+2,68,88),   ...mkDaily("2023-10-01",92,77,3,0,68,85),  ...mkDaily("2024-01-01",74,76,3,-1,65,83)];
    seed["PT-002_spo2"]         = [...mkDaily("2023-04-01",90,98,1,0,96,100,0), ...mkDaily("2023-07-01",92,97,1,0,95,100,0), ...mkDaily("2023-10-01",92,98,1,0,96,100,0), ...mkDaily("2024-01-01",74,98,1,0,97,100,0)];
    seed["PT-002_hemoglobin"]   = mkWeekly("2023-04-08",52,13.2,0.6,-0.5,1);
    seed["PT-002_blood_sugar"]  = mkWeekly("2023-04-08",52,95,8,+3,0);
    seed["PT-002_wbc"]          = [...mkWeekly("2023-04-01",26,7.0,0.8,0,1),...mkWeekly("2023-07-01",4,10.2,1.2,-2,1),...mkWeekly("2023-08-01",22,7.8,0.6,-0.4,1),...mkWeekly("2024-01-01",11,7.2,0.5,0,1)];
    seed["PT-002_platelets"]    = mkWeekly("2023-04-08",52,210,20,0,0);

    // ── PT-003: Priya Menon – Maternity (Low severity), Normal pregnancy
    // All vitals normal, slight upward trend (natural in pregnancy)
    seed["PT-003_heart_rate"]   = mkDaily("2023-04-01",348,80,4,+10,70,98);
    seed["PT-003_temperature"]  = mkDaily("2023-04-01",348,98.3,0.25,0,97.5,99,1);
    seed["PT-003_bp_systolic"]  = mkDaily("2023-04-01",348,108,4,+4,95,122);
    seed["PT-003_bp_diastolic"] = mkDaily("2023-04-01",348,68,3,+3,58,78);
    seed["PT-003_spo2"]         = mkDaily("2023-04-01",348,99,0.5,0,97,100,0);
    seed["PT-003_hemoglobin"]   = [...mkWeekly("2023-04-01",20,12.8,0.4,-1.2,1),...mkWeekly("2023-09-01",10,11.6,0.3,-0.5,1),...mkWeekly("2023-11-15",13,11.2,0.3,+0.8,1)];
    seed["PT-003_blood_sugar"]  = mkWeekly("2023-04-01",48,88,6,+5,0);
    seed["PT-003_wbc"]          = mkWeekly("2023-04-01",48,8.2,1.2,+1.4,1);
    seed["PT-003_vitamin_d"]    = mkWeekly("2023-04-01",48,22,3,+12,0);

    // ── PT-004: Rajan Gupta – Oncology / Lung Carcinoma Stage III (Critical)
    // Severely elevated BP, low SpO2, low haemoglobin, elevated WBC. Chemo cycles visible as spikes.
    seed["PT-004_heart_rate"]   = [...mkDaily("2023-04-01",90,92,6,+4,75,110),...mkDaily("2023-07-01",92,96,7,0,78,115),...mkDaily("2023-10-01",92,94,6,0,75,112),...mkDaily("2024-01-01",74,93,6,-2,72,108)];
    seed["PT-004_temperature"]  = [...mkDaily("2023-04-01",90,99.0,0.6,+0.5,97.5,101,1),...mkDaily("2023-07-01",92,99.5,0.7,0,98,102,1),...mkDaily("2023-10-01",92,99.8,0.8,-0.3,98,102,1),...mkDaily("2024-01-01",74,100.0,0.7,0.2,98,103,1)];
    seed["PT-004_bp_systolic"]  = [...mkDaily("2023-04-01",90,148,8,+12,130,175),...mkDaily("2023-07-01",92,158,8,+2,138,182),...mkDaily("2023-10-01",92,160,8,0,140,180),...mkDaily("2024-01-01",74,158,8,-4,136,176)];
    seed["PT-004_bp_diastolic"] = [...mkDaily("2023-04-01",90,96,5,+6,82,110),...mkDaily("2023-07-01",92,100,5,+1,85,112),...mkDaily("2023-10-01",92,100,6,0,84,112),...mkDaily("2024-01-01",74,99,5,-2,84,110)];
    seed["PT-004_spo2"]         = [...mkDaily("2023-04-01",90,95,1.5,-1,90,98,0),...mkDaily("2023-07-01",92,94,1.5,-1,88,97,0),...mkDaily("2023-10-01",92,93,1.5,0,87,96,0),...mkDaily("2024-01-01",74,93,1.5,0,87,96,0)];
    seed["PT-004_hemoglobin"]   = [...mkWeekly("2023-04-01",14,11.2,0.5,-1.2,1),...mkWeekly("2023-07-01",14,10.2,0.6,-0.8,1),...mkWeekly("2023-10-01",14,9.6,0.5,0,1),...mkWeekly("2024-01-01",11,9.8,0.5,+0.2,1)];
    seed["PT-004_wbc"]          = [...mkWeekly("2023-04-01",14,12,2,+3,1),...mkWeekly("2023-07-01",14,14.5,2.5,0,1),...mkWeekly("2023-10-01",14,13.8,2.2,0,1),...mkWeekly("2024-01-01",11,13.2,2,+0.5,1)];
    seed["PT-004_platelets"]    = [...mkWeekly("2023-04-01",52,145,20,-18,0)];
    seed["PT-004_blood_sugar"]  = [...mkWeekly("2023-04-01",52,108,10,+8,0)];
    seed["PT-004_creatinine"]   = mkWeekly("2023-04-01",52,0.95,0.1,+0.3,2);

    // ── PT-005: Sunita Devi – Neurology Ischemic Stroke (High severity), now Discharged
    // Post-stroke: elevated BP gradually improving, HR stable. Data ends at discharge (Feb 28).
    seed["PT-005_heart_rate"]   = mkDaily("2023-04-01",334,74,4,0,62,86);
    seed["PT-005_temperature"]  = [...mkDaily("2023-04-01",294,98.4,0.25,0,97.5,99,1),...mkDaily("2024-02-01",20,98.6,0.3,+0.4,98,100.5,1),...mkDaily("2024-02-21",7,98.8,0.2,0,98.5,99.2,1)];
    seed["PT-005_bp_systolic"]  = [...mkDaily("2023-04-01",90,152,7,-8,132,170),...mkDaily("2023-07-01",92,146,6,-6,128,162),...mkDaily("2023-10-01",92,140,6,-4,124,156),...mkDaily("2024-01-01",58,135,5,-5,122,148)];
    seed["PT-005_bp_diastolic"] = [...mkDaily("2023-04-01",90,98,5,-5,82,108),...mkDaily("2023-07-01",92,94,4,-4,80,104),...mkDaily("2023-10-01",92,90,4,-3,76,100),...mkDaily("2024-01-01",58,87,4,-3,74,96)];
    seed["PT-005_spo2"]         = [...mkDaily("2023-04-01",90,93,1.5,+1,89,97,0),...mkDaily("2023-07-01",92,94,1,+1,90,97,0),...mkDaily("2023-10-01",92,95,1,0,92,98,0),...mkDaily("2024-01-01",58,96,1,0,93,99,0)];
    seed["PT-005_hemoglobin"]   = mkWeekly("2023-04-01",46,12.0,0.5,-0.8,1);
    seed["PT-005_blood_sugar"]  = mkWeekly("2023-04-01",46,122,12,-8,0);
    seed["PT-005_cholesterol"]  = mkWeekly("2023-04-01",46,238,14,-22,0);
    seed["PT-005_wbc"]          = mkWeekly("2023-04-01",46,7.8,1.2,0,1);
    seed["PT-005_vitamin_d"]    = mkWeekly("2023-04-01",46,14,2.5,+6,0);

    return seed;
  });

  // Vitals-form state
  const [showVitalsForm,  setShowVitalsForm]  = useState(false);
  const [vitalsParamId,   setVitalsParamId]   = useState("heart_rate");
  const [vitalsDate,      setVitalsDate]      = useState(new Date().toISOString().slice(0,10));
  const [vitalsValue,     setVitalsValue]     = useState("");
  const [vitalsSelParam,  setVitalsSelParam]  = useState(null);
  const [vitalsTimeRange, setVitalsTimeRange] = useState("12m");

  function getPatientEntries(ptId, paramId) {
    const key = `${ptId}_${paramId}`;
    return [...(patientParams[key] || [])].sort((a,b)=>a.date.localeCompare(b.date));
  }

  function saveVitalsEntry() {
    if (!vitalsValue || isNaN(parseFloat(vitalsValue))) return;
    const p   = HEALTH_PARAMS.find(x=>x.id===vitalsParamId);
    const v   = parseFloat(parseFloat(vitalsValue).toFixed(p.step<1?2:0));
    const key = `${selPt.id}_${vitalsParamId}`;
    setPatientParams(pp=>{
      const existing = (pp[key]||[]).filter(e=>e.date!==vitalsDate);
      return { ...pp, [key]:[...existing,{date:vitalsDate,v}] };
    });
    setVitalsValue("");
    setShowVitalsForm(false);
    setVitalsSelParam(vitalsParamId);
    showMsg(`${p.label} reading saved for ${vitalsDate}`);
  }

  // Medicine suggestion state
  const [medInput,   setMedInput]   = useState("");
  const [medDose,    setMedDose]    = useState("");
  const [medFreq,    setMedFreq]    = useState("Once daily");
  const [medRoute,   setMedRoute]   = useState("Oral");
  const [medDur,     setMedDur]     = useState("");
  const [medInd,     setMedInd]     = useState("");
  const [medSuggest, setMedSuggest] = useState([]);
  const [showMedForm,setShowMedForm]= useState(false);

  // Schedule appointment state
  const [showSchedModal, setShowSchedModal] = useState(false);
  const [schedDate,  setSchedDate]  = useState("");
  const [schedTime,  setSchedTime]  = useState("");
  const [schedType,  setSchedType]  = useState("Follow-up");
  const [schedNotes, setSchedNotes] = useState("");

  function showMsg(msg, c="var(--doc)") {
    clearTimeout(toastRef.current);
    setToast({msg,c});
    toastRef.current = setTimeout(()=>setToast(null),3000);
  }

  const rec = selPt ? (records[selPt.id] || { comments:[], medications:[], nextAppt:null, vitalsHistory:[] }) : null;

  function getRec(id) { return records[id] || { comments:[], medications:[], nextAppt:null, vitalsHistory:[] }; }

  // Comment state
  const [newComment, setNewComment] = useState("");

  function addComment() {
    if (!newComment.trim()) return;
    const entry = { id:Date.now(), date:new Date().toISOString().slice(0,10), text:newComment.trim(), author:"Dr. Rohan Mehta" };
    setRecords(r=>({ ...r, [selPt.id]:{ ...getRec(selPt.id), comments:[entry,...getRec(selPt.id).comments] } }));
    setNewComment("");
    showMsg("Clinical note saved");
  }

  function addMedication() {
    if (!medInput.trim()) return;
    const med = { name:medInput, dose:medDose||"As prescribed", route:medRoute, freq:medFreq, duration:medDur||"As directed", indication:medInd||"" };
    setRecords(r=>({ ...r, [selPt.id]:{ ...getRec(selPt.id), medications:[...getRec(selPt.id).medications, med] } }));
    setMedInput(""); setMedDose(""); setMedFreq("Once daily"); setMedRoute("Oral"); setMedDur(""); setMedInd(""); setShowMedForm(false);
    showMsg(`${med.name} added to prescription`);
  }

  function removeMedication(idx) {
    setRecords(r=>({ ...r, [selPt.id]:{ ...getRec(selPt.id), medications:getRec(selPt.id).medications.filter((_,i)=>i!==idx) } }));
    showMsg("Medication removed","var(--danger)");
  }

  function scheduleAppt() {
    if (!schedDate||!schedTime) { showMsg("Date and time required","var(--danger)"); return; }
    const appt = { date:schedDate, time:schedTime, type:schedType, notes:schedNotes };
    setRecords(r=>({ ...r, [selPt.id]:{ ...getRec(selPt.id), nextAppt:appt } }));
    setShowSchedModal(false); setSchedDate(""); setSchedTime(""); setSchedNotes("");
    showMsg(`Next appointment scheduled for ${schedDate} at ${schedTime}`);
  }

  function handleMedInput(val) {
    setMedInput(val);
    if (val.length>=2) setMedSuggest(MEDICINE_SUGGESTIONS.filter(m=>m.toLowerCase().includes(val.toLowerCase())).slice(0,6));
    else setMedSuggest([]);
  }

  const filteredPts = patients.filter(p=>{
    const q=search.toLowerCase();
    return !q || p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.diagnosis.toLowerCase().includes(q);
  });

  const TABS = ["overview","vitals","medications","comments","next-appt"];
  const TAB_LABELS = { overview:"Overview", vitals:"Vitals & Trends", medications:"Medications", comments:"Clinical Notes", "next-appt":"Next Appointment" };

  return (
    <div style={{ display:"grid", gridTemplateColumns:"240px 1fr", gap:16, height:"calc(100vh - 110px)", overflow:"hidden" }}>

      {/* ── Left: patient list ── */}
      <div style={{ display:"flex",flexDirection:"column",overflow:"hidden" }}>
        <div style={{ background:"var(--s1)",border:"1px solid var(--bd)",borderRadius:"var(--r)",padding:12,marginBottom:12 }}>
          <div style={{ display:"flex",alignItems:"center",gap:7,background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:"var(--rs)",padding:"7px 10px" }}>
            <span style={{ fontSize:13,color:"var(--t3)" }}>🔍</span>
            <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search patients…"
              style={{ background:"none",border:"none",outline:"none",color:"var(--tx)",fontSize:12,fontFamily:"var(--ff)",width:"100%" }}/>
          </div>
        </div>
        <div style={{ flex:1,overflowY:"auto",display:"flex",flexDirection:"column",gap:6 }}>
          {filteredPts.map(p=>{
            const r = getRec(p.id);
            const isSelected = selPt?.id===p.id;
            const hasAlert = p.severity==="Critical"||p.severity==="High";
            return (
              <div key={p.id} onClick={()=>{ setSelPt(p); setTab("overview"); }}
                style={{ background:isSelected?"var(--ddim)":"var(--s1)", border:`1.5px solid ${isSelected?"rgba(0,212,168,.4)":"var(--bd)"}`, borderRadius:"var(--r)", padding:"12px 13px", cursor:"pointer", transition:"all .15s" }}>
                <div style={{ display:"flex",alignItems:"center",gap:9,marginBottom:6 }}>
                  <div style={{ width:34,height:34,borderRadius:"50%",background:isSelected?"rgba(0,212,168,.2)":"var(--s3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:isSelected?"var(--doc)":"var(--t2)",flexShrink:0,position:"relative" }}>
                    {p.name.charAt(0)}
                    {hasAlert && <div style={{ position:"absolute",top:-2,right:-2,width:8,height:8,borderRadius:"50%",background:p.severity==="Critical"?"var(--danger)":"var(--warn)",border:"1.5px solid var(--bg)" }}/>}
                  </div>
                  <div style={{ flex:1,overflow:"hidden" }}>
                    <div style={{ fontSize:12.5,fontWeight:700,color:"var(--tx)",whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis" }}>{p.name}</div>
                    <div style={{ fontSize:10,color:"var(--t3)" }}>{p.id} · {p.age}y · {p.gender.charAt(0)}</div>
                  </div>
                </div>
                <div style={{ display:"flex",gap:5,flexWrap:"wrap" }}>
                  {sevBadge(p.severity)}
                  {statusBadge(p.status)}
                </div>
                <div style={{ fontSize:10,color:"var(--t2)",marginTop:5,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis" }}>{p.diagnosis}</div>
                <div style={{ display:"flex",gap:10,marginTop:6,fontSize:10,color:"var(--t3)" }}>
                  <span>💊 {r.medications?.length||0} meds</span>
                  <span>📝 {r.comments?.length||0} notes</span>
                  {appointments.filter(a=>a.ptId===p.id&&a.status==="Scheduled").length>0 &&
                    <span style={{ color:"var(--pat)" }}>📅 {appointments.filter(a=>a.ptId===p.id&&a.status==="Scheduled").length} appt{appointments.filter(a=>a.ptId===p.id&&a.status==="Scheduled").length>1?"s":""}</span>
                  }
                  {r.nextAppt&&!appointments.some(a=>a.ptId===p.id&&a.status==="Scheduled")&&<span style={{ color:"var(--doc)" }}>📅 {r.nextAppt.date}</span>}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Right: patient detail ── */}
      {selPt && rec ? (
        <div style={{ overflowY:"auto",paddingRight:2 }}>
          {/* Patient header */}
          <div style={{ background:"linear-gradient(135deg,rgba(0,212,168,.08),rgba(0,212,168,.02))",border:"1px solid rgba(0,212,168,.18)",borderRadius:"var(--r)",padding:"16px 20px",marginBottom:14,display:"flex",gap:14,alignItems:"center" }}>
            <div style={{ width:52,height:52,borderRadius:"50%",background:"var(--ddim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,fontWeight:700,color:"var(--doc)",flexShrink:0 }}>{selPt.name.charAt(0)}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontSize:18,fontWeight:700,marginBottom:3 }}>{selPt.name}</div>
              <div style={{ display:"flex",gap:7,flexWrap:"wrap",marginBottom:5 }}>{statusBadge(selPt.status)} {sevBadge(selPt.severity)}</div>
              <div style={{ display:"flex",gap:14,flexWrap:"wrap",fontSize:11,color:"var(--t2)" }}>
                <span>🆔 {selPt.id}</span><span>🎂 {selPt.age}y · {selPt.gender}</span><span>🩸 {selPt.blood}</span>
                <span>🏥 {selPt.ward}</span><span>📞 {selPt.phone}</span>
              </div>
            </div>
            <div style={{ display:"flex",gap:7,flexShrink:0 }}>
              <button className="btn btn-doc btn-sm" onClick={()=>setShowSchedModal(true)}>📅 Schedule Appt</button>
              <button className="btn btn-outline btn-sm" onClick={()=>setTab("medications")}>💊 Add Med</button>
            </div>
          </div>

          {/* Tabs */}
          <div className="tabs" style={{ marginBottom:16 }}>
            {TABS.map(t=>(
              <div key={t} className={`tab ${tab===t?"active":""}`}
                style={tab===t?{color:"var(--doc)",borderBottomColor:"var(--doc)"}:{}}
                onClick={()=>setTab(t)}>{TAB_LABELS[t]}</div>
            ))}
          </div>

          {/* ── Overview ── */}
          {tab==="overview" && (
            <div>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr 1fr",gap:12,marginBottom:16 }}>
                {[{ic:"🫀",l:"Blood Pressure",v:selPt.vitals?.bp,u:"mmHg",c:"var(--danger)"},
                  {ic:"💓",l:"Heart Rate",v:selPt.vitals?.pulse,u:"bpm",c:"var(--admin)"},
                  {ic:"🌡️",l:"Temperature",v:selPt.vitals?.temp,u:"°F",c:"var(--warn)"},
                  {ic:"🫁",l:"SpO2",v:selPt.vitals?.spo2,u:"%",c:"var(--doc)"}
                ].map((v,i)=>(
                  <div key={i} style={{ background:"var(--s1)",border:"1px solid var(--bd)",borderRadius:"var(--r)",padding:"14px 12px" }}>
                    <div style={{ fontSize:18,marginBottom:4 }}>{v.ic}</div>
                    <div style={{ fontSize:9,color:"var(--t3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:2 }}>{v.l}</div>
                    <div style={{ fontSize:20,fontWeight:800,color:v.c,lineHeight:1 }}>{v.v}<span style={{ fontSize:10,color:"var(--t3)",marginLeft:3 }}>{v.u}</span></div>
                  </div>
                ))}
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14 }}>
                <div className="card">
                  <div style={{ fontSize:12,fontWeight:700,marginBottom:10 }}>Patient Info</div>
                  {[["Diagnosis",selPt.diagnosis],["Ward",selPt.ward],["Blood Group",selPt.blood],["Allergies",selPt.allergies||"None"],["Emergency",selPt.emergency||"—"]].map(([k,v])=>(
                    <div key={k} style={{ display:"flex",justifyContent:"space-between",padding:"6px 0",borderBottom:"1px solid var(--bd)",fontSize:12 }}>
                      <span style={{ color:"var(--t3)" }}>{k}</span><span style={{ fontWeight:600,color:"var(--tx)",maxWidth:180,textAlign:"right" }}>{v}</span>
                    </div>
                  ))}
                </div>
                <div className="card">
                  <div style={{ fontSize:12,fontWeight:700,marginBottom:10 }}>Quick Summary</div>
                  <div style={{ display:"flex",gap:10,marginBottom:12 }}>
                    {[{l:"Medications",v:rec.medications?.length||0,c:"var(--doc)"},{l:"Clinical Notes",v:rec.comments?.length||0,c:"var(--admin)"},{l:"Vitals Records",v:rec.vitalsHistory?.length||0,c:"var(--warn)"}].map((s,i)=>(
                      <div key={i} style={{ flex:1,background:"var(--s2)",borderRadius:"var(--rs)",padding:"10px 8px",textAlign:"center",border:"1px solid var(--bd)" }}>
                        <div style={{ fontSize:22,fontWeight:800,color:s.c }}>{s.v}</div>
                        <div style={{ fontSize:9,color:"var(--t3)",marginTop:2 }}>{s.l}</div>
                      </div>
                    ))}
                  </div>
                  {rec.nextAppt && (
                    <div style={{ background:"var(--ddim)",border:"1px solid rgba(0,212,168,.25)",borderRadius:"var(--rs)",padding:"10px 12px" }}>
                      <div style={{ fontSize:10,color:"var(--t3)",marginBottom:3 }}>Next Scheduled (doctor record)</div>
                      <div style={{ fontSize:13,fontWeight:700,color:"var(--doc)" }}>{rec.nextAppt.date} · {rec.nextAppt.time}</div>
                      <div style={{ fontSize:11,color:"var(--t2)",marginTop:2 }}>{rec.nextAppt.type}</div>
                    </div>
                  )}
                  {/* Shared appointments booked by patient */}
                  {appointments.filter(a=>a.ptId===selPt.id&&a.status==="Scheduled").slice(0,2).map((a,i)=>(
                    <div key={i} style={{ background:"var(--pdim)",border:"1px solid rgba(255,112,67,.2)",borderRadius:"var(--rs)",padding:"9px 12px",marginTop:8 }}>
                      <div style={{ fontSize:10,color:"var(--t3)",marginBottom:3 }}>Booked by patient</div>
                      <div style={{ fontSize:12,fontWeight:700,color:"var(--pat)" }}>{a.date} · {a.time}</div>
                      <div style={{ fontSize:11,color:"var(--t2)" }}>{a.type} · {a.reason}</div>
                      <div style={{ fontSize:10,color:"var(--t3)",marginTop:2 }}>Ref: {a.ref||a.id}{a.reqNo&&<span style={{ color:"var(--danger)",marginLeft:8 }}>🚨 {a.reqNo}</span>}</div>
                    </div>
                  ))}
                  {!rec.nextAppt && !appointments.some(a=>a.ptId===selPt.id&&a.status==="Scheduled") && (
                    <button className="btn btn-outline btn-sm" style={{ width:"100%",justifyContent:"center" }} onClick={()=>setShowSchedModal(true)}>📅 Schedule Appointment</button>
                  )}
                </div>
              </div>
              {rec.comments?.length>0 && (
                <div className="card">
                  <div style={{ fontSize:12,fontWeight:700,marginBottom:10 }}>Latest Clinical Note</div>
                  <div style={{ background:"var(--s2)",borderRadius:"var(--rs)",padding:"12px 14px",border:"1px solid var(--bd)" }}>
                    <div style={{ fontSize:10,color:"var(--t3)",marginBottom:5 }}>{rec.comments[0].date} · {rec.comments[0].author}</div>
                    <div style={{ fontSize:12.5,color:"var(--tx)",lineHeight:1.6 }}>{rec.comments[0].text}</div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* ── Vitals & Trends ── */}
          {tab==="vitals" && (
            <div>
              {/* Current vitals strip */}
              <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:16 }}>
                {[
                  {ic:"🫀",l:"Blood Pressure",v:selPt.vitals?.bp,  u:"mmHg",c:"var(--danger)"},
                  {ic:"💗",l:"Heart Rate",    v:selPt.vitals?.pulse,u:"bpm", c:"#f87171"},
                  {ic:"🌡️",l:"Temperature",  v:selPt.vitals?.temp, u:"°F",  c:"var(--warn)"},
                  {ic:"🫁",l:"SpO₂",         v:selPt.vitals?.spo2, u:"%",   c:"var(--doc)"}
                ].map((v,i)=>(
                  <div key={i} className="card">
                    <div style={{ fontSize:18,marginBottom:4 }}>{v.ic}</div>
                    <div style={{ fontSize:9,color:"var(--t3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:3 }}>{v.l}</div>
                    <div style={{ fontSize:22,fontWeight:800,color:v.c,lineHeight:1 }}>{v.v}<span style={{ fontSize:10,color:"var(--t3)",marginLeft:3 }}>{v.u}</span></div>
                  </div>
                ))}
              </div>

              {/* All 12 health parameters with sparklines */}
              <div className="card" style={{ marginBottom:16 }}>
                <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14 }}>
                  <div style={{ fontSize:13,fontWeight:700 }}>All Health Parameters — {selPt.name}</div>
                  <button className="btn btn-doc btn-sm" onClick={()=>setShowVitalsForm(v=>!v)}>
                    {showVitalsForm?"✕ Cancel":"+ Log Reading"}
                  </button>
                </div>

                {/* Add reading form */}
                {showVitalsForm && (
                  <div style={{ background:"var(--s2)",border:"1px solid rgba(0,212,168,.3)",borderRadius:"var(--rs)",padding:"14px 16px",marginBottom:14 }}>
                    <div style={{ fontSize:11,fontWeight:700,color:"var(--doc)",marginBottom:12 }}>📝 Log New Parameter Reading</div>
                    <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr auto",gap:10,alignItems:"flex-end" }}>
                      <div>
                        <label style={{ display:"block",fontSize:9.5,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:5 }}>Parameter</label>
                        <select className="fi" value={vitalsParamId} onChange={e=>{ setVitalsParamId(e.target.value); setVitalsValue(""); }}>
                          {HEALTH_PARAMS.map(p=><option key={p.id} value={p.id}>{p.icon} {p.label}</option>)}
                        </select>
                      </div>
                      <div>
                        <label style={{ display:"block",fontSize:9.5,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:5 }}>Date</label>
                        <input className="fi" type="date" value={vitalsDate} onChange={e=>setVitalsDate(e.target.value)} max={new Date().toISOString().slice(0,10)}/>
                      </div>
                      <div>
                        <label style={{ display:"block",fontSize:9.5,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:5 }}>
                          Value ({HEALTH_PARAMS.find(p=>p.id===vitalsParamId)?.unit})
                        </label>
                        <input className="fi" type="number"
                          step={HEALTH_PARAMS.find(p=>p.id===vitalsParamId)?.step||1}
                          min={HEALTH_PARAMS.find(p=>p.id===vitalsParamId)?.min}
                          max={HEALTH_PARAMS.find(p=>p.id===vitalsParamId)?.max}
                          value={vitalsValue} onChange={e=>setVitalsValue(e.target.value)}
                          placeholder={`Ref: ${HEALTH_PARAMS.find(p=>p.id===vitalsParamId)?.ref}`}
                          onKeyDown={e=>{ if(e.key==="Enter") saveVitalsEntry(); }}/>
                      </div>
                      <button className="btn btn-doc btn-sm" onClick={saveVitalsEntry} disabled={!vitalsValue.trim()}>Save ✓</button>
                    </div>
                    {(() => { const p=HEALTH_PARAMS.find(x=>x.id===vitalsParamId); return p ? <div style={{ fontSize:10,color:"var(--t3)",marginTop:7 }}>Normal range: {p.ref} · Range: {p.min}–{p.max} {p.unit}</div> : null; })()}
                  </div>
                )}

                {/* Parameters grid */}
                <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14 }}>
                  {HEALTH_PARAMS.map(p=>{
                    const entries = getPatientEntries(selPt.id, p.id);
                    const latest  = entries.length ? entries[entries.length-1].v : p.current;
                    const prev    = entries.length>1 ? entries[entries.length-2].v : latest;
                    const delta   = latest - prev;
                    const isHigh  = latest > p.normal[1];
                    const isLow   = latest < p.normal[0];
                    const st      = isHigh&&latest>p.warnHigh?"High":isLow&&latest<p.warnLow?"Low":isHigh?"Borderline":isLow?"Borderline":"Normal";
                    const isSelected = vitalsSelParam===p.id;
                    return (
                      <div key={p.id} onClick={()=>setVitalsSelParam(isSelected?null:p.id)}
                        style={{ background:isSelected?p.colorDim:"var(--s2)",border:`1.5px solid ${isSelected?p.color:"var(--bd)"}`,borderRadius:"var(--r)",padding:"11px 12px",cursor:"pointer",transition:"all .15s" }}>
                        <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4 }}>
                          <span style={{ fontSize:17 }}>{p.icon}</span>
                          <span className={`badge ${st==="Normal"?"b-green":st==="Low"||st==="High"?"b-red":"b-yellow"}`} style={{ fontSize:9 }}>{st}</span>
                        </div>
                        <div style={{ fontSize:9.5,color:"var(--t3)",marginBottom:2 }}>{p.label}</div>
                        <div style={{ fontSize:19,fontWeight:800,color:p.color,lineHeight:1 }}>{typeof latest==="number"?latest.toFixed(p.step<1?1:0):latest}</div>
                        <div style={{ fontSize:9,color:"var(--t3)",marginBottom:5 }}>{p.unit}</div>
                        <Sparkline values={entries.length>1?entries.map(e=>e.v):p.values} color={p.color} width={90} height={22}/>
                        <div style={{ fontSize:9,color:delta>=0?"var(--green)":"var(--danger)",marginTop:3 }}>
                          {delta>=0?"▲":"▼"} {Math.abs(delta).toFixed(p.step<1?2:1)} vs prev · {entries.length} records
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Selected parameter detail chart */}
                {vitalsSelParam && (() => {
                  const p    = HEALTH_PARAMS.find(x=>x.id===vitalsSelParam);
                  const entries = getPatientEntries(selPt.id, p.id);
                  const chartData = entries.length>=2 ? entries : p.values.map((v,i)=>({date:MONTHS_SHORT[i],v}));
                  return (
                    <div style={{ background:"var(--s3)",border:`1px solid ${p.color}44`,borderRadius:"var(--r)",padding:16 }}>
                      <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12 }}>
                        <div>
                          <div style={{ fontSize:13,fontWeight:700 }}>{p.icon} {p.label} — Trend</div>
                          <div style={{ fontSize:10,color:"var(--t3)",marginTop:2 }}>{entries.length} recorded entries · Ref: {p.ref}</div>
                        </div>
                        <div style={{ display:"flex",gap:8,alignItems:"center" }}>
                          <div style={{ display:"flex",background:"var(--s2)",borderRadius:"var(--rs)",border:"1px solid var(--bd)",overflow:"hidden" }}>
                            {[["1m","1M"],["3m","3M"],["6m","6M"],["12m","1Y"]].map(([val,lbl])=>(
                              <div key={val} onClick={()=>setVitalsTimeRange(val)}
                                style={{ padding:"4px 9px",fontSize:11,fontWeight:700,cursor:"pointer",
                                  background:vitalsTimeRange===val?"var(--doc)":"transparent",
                                  color:vitalsTimeRange===val?"#030810":"var(--t2)",transition:"all .15s" }}>
                                {lbl}
                              </div>
                            ))}
                          </div>
                          <button className="btn btn-outline btn-xs" onClick={()=>{setVitalsParamId(p.id);setShowVitalsForm(true);}}>+ Log Reading</button>
                        </div>
                      </div>
                      <TrendChart entries={chartData} color={p.color} normal={p.normal} warnHigh={p.warnHigh} warnLow={p.warnLow} height={130} width={560} timeRange={vitalsTimeRange}/>
                      {entries.length>0 && (() => {
                        const now2=new Date("2024-03-14"); const co2=new Date(now2);
                        if(vitalsTimeRange==="1m") co2.setMonth(co2.getMonth()-1);
                        else if(vitalsTimeRange==="3m") co2.setMonth(co2.getMonth()-3);
                        else if(vitalsTimeRange==="6m") co2.setMonth(co2.getMonth()-6);
                        else co2.setFullYear(co2.getFullYear()-1);
                        const re2 = entries.filter(e=>(e.date||"")>=co2.toISOString().slice(0,10));
                        const de  = re2.length ? re2 : entries;
                        return (
                          <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginTop:12 }}>
                            {[
                              ["Latest", entries[entries.length-1].v.toFixed(p.step<1?1:0)+` ${p.unit}`],
                              ["Min ("+vitalsTimeRange+")", Math.min(...de.map(e=>e.v)).toFixed(p.step<1?1:0)+` ${p.unit}`],
                              ["Max ("+vitalsTimeRange+")", Math.max(...de.map(e=>e.v)).toFixed(p.step<1?1:0)+` ${p.unit}`],
                              ["Avg ("+vitalsTimeRange+")", (de.reduce((a,b)=>a+b.v,0)/de.length).toFixed(p.step<1?1:0)+` ${p.unit}`],
                            ].map(([k,v])=>(
                              <div key={k} style={{ background:"var(--s2)",borderRadius:"var(--rs)",padding:"8px 10px",textAlign:"center",border:"1px solid var(--bd)" }}>
                                <div style={{ fontSize:9,color:"var(--t3)",marginBottom:3,textTransform:"uppercase" }}>{k}</div>
                                <div style={{ fontSize:13,fontWeight:700,color:p.color }}>{v}</div>
                              </div>
                            ))}
                          </div>
                        );
                      })()}
                    </div>
                  );
                })()}
              </div>

              {/* Vitals history table */}
              <div className="card">
                <div style={{ fontSize:12,fontWeight:700,marginBottom:14 }}>Vitals History (Checkups)</div>
                <div style={{ overflowX:"auto" }}>
                  <table>
                    <thead><tr><th>Date</th><th>Blood Pressure</th><th>Heart Rate</th><th>Temperature</th><th>SpO₂</th></tr></thead>
                    <tbody>
                      {(rec.vitalsHistory||[]).map((v,i)=>(
                        <tr key={i}>
                          <td className="mono" style={{ fontSize:11 }}>{v.date}</td>
                          <td style={{ fontWeight:600 }}>{v.bp} mmHg</td>
                          <td>{v.pulse} bpm</td>
                          <td>{v.temp} °F</td>
                          <td style={{ color:"var(--doc)",fontWeight:600 }}>{v.spo2}%</td>
                        </tr>
                      ))}
                      {(rec.vitalsHistory||[]).length===0&&<tr><td colSpan={5}><div className="empty-state" style={{ padding:"20px 0" }}>No checkup records yet</div></td></tr>}
                    </tbody>
                  </table>
                </div>
                {(rec.vitalsHistory||[]).length>0 && (
                  <div style={{ marginTop:16 }}>
                    <div style={{ fontSize:11,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:8 }}>Heart Rate Trend</div>
                    <MiniBar data={(rec.vitalsHistory||[]).map(v=>v.pulse).reverse().concat([selPt.vitals?.pulse||80])} color="var(--doc)" />
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── Medications ── */}
          {tab==="medications" && (
            <div>
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14 }}>
                <div style={{ fontSize:13,fontWeight:700 }}>Prescribed Medications ({rec.medications?.length||0})</div>
                <button className="btn btn-doc btn-sm" onClick={()=>setShowMedForm(v=>!v)}>
                  {showMedForm?"✕ Cancel":"+ Suggest Medicine"}
                </button>
              </div>

              {showMedForm && (
                <div className="card" style={{ marginBottom:16,borderColor:"rgba(0,212,168,.3)" }}>
                  <div style={{ fontSize:12,fontWeight:700,color:"var(--doc)",marginBottom:14 }}>💊 Prescribe New Medication</div>
                  <div style={{ position:"relative",marginBottom:14 }}>
                    <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>Medicine Name *</label>
                    <input className="fi" value={medInput} onChange={e=>handleMedInput(e.target.value)}
                      placeholder="Start typing medicine name…" style={{ width:"100%" }}/>
                    {medSuggest.length>0 && (
                      <div style={{ position:"absolute",top:"100%",left:0,right:0,zIndex:50,background:"var(--s2)",border:"1px solid var(--bd2)",borderRadius:"var(--rs)",boxShadow:"var(--shadow)",maxHeight:180,overflowY:"auto" }}>
                        {medSuggest.map((s,i)=>(
                          <div key={i} onClick={()=>{ setMedInput(s); setMedSuggest([]); }}
                            style={{ padding:"9px 12px",cursor:"pointer",fontSize:13,borderBottom:"1px solid var(--bd)",transition:"background .1s" }}
                            onMouseEnter={e=>e.currentTarget.style.background="var(--s3)"}
                            onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                            💊 {s}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:12,marginBottom:12 }}>
                    {[["Dose",medDose,v=>setMedDose(v),"e.g. 5mg"],["Duration",medDur,v=>setMedDur(v),"e.g. 30 days"],["Indication",medInd,v=>setMedInd(v),"e.g. Hypertension"]].map(([lbl,val,setter,ph])=>(
                      <div key={lbl}>
                        <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>{lbl}</label>
                        <input className="fi" value={val} onChange={e=>setter(e.target.value)} placeholder={ph}/>
                      </div>
                    ))}
                  </div>
                  <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:16 }}>
                    <div>
                      <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>Route</label>
                      <select className="fi" value={medRoute} onChange={e=>setMedRoute(e.target.value)}>
                        {["Oral","IV","SC","IM","Topical","Inhaled","Sublingual"].map(r=><option key={r}>{r}</option>)}
                      </select>
                    </div>
                    <div>
                      <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>Frequency</label>
                      <select className="fi" value={medFreq} onChange={e=>setMedFreq(e.target.value)}>
                        {["Once daily","Twice daily","Three times daily","Four times daily","Every 6 hours","Every 8 hours","Every 12 hours","Once weekly","As needed","Pre-chemo","Bedtime"].map(f=><option key={f}>{f}</option>)}
                      </select>
                    </div>
                  </div>
                  <div style={{ display:"flex",gap:8,justifyContent:"flex-end" }}>
                    <button className="btn btn-outline btn-sm" onClick={()=>{ setShowMedForm(false); setMedSuggest([]); }}>Cancel</button>
                    <button className="btn btn-doc btn-sm" onClick={addMedication} disabled={!medInput.trim()} style={!medInput.trim()?{opacity:.4}:{}}>Add to Prescription ✓</button>
                  </div>
                </div>
              )}

              {(rec.medications||[]).map((m,i)=>(
                <div key={i} className="med-card" style={{ flexDirection:"column",alignItems:"stretch",gap:8 }}>
                  <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                    <span style={{ fontSize:18 }}>💊</span>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13,fontWeight:700 }}>{m.name} <span style={{ fontSize:11,color:"var(--t3)" }}>— {m.dose}</span></div>
                      <div style={{ fontSize:11,color:"var(--t2)" }}>{m.route} · {m.freq} · {m.duration}</div>
                    </div>
                    {m.indication && <span style={{ fontSize:10,background:"var(--ddim)",color:"var(--doc)",borderRadius:4,padding:"2px 7px",border:"1px solid rgba(0,212,168,.2)" }}>{m.indication}</span>}
                    <button className="btn btn-outline btn-xs" style={{ color:"var(--danger)",borderColor:"rgba(255,90,90,.2)" }} onClick={()=>removeMedication(i)}>✕</button>
                  </div>
                </div>
              ))}
              {(rec.medications||[]).length===0&&!showMedForm&&<div className="empty-state"><div className="empty-icon">💊</div><div>No medications prescribed yet</div></div>}
            </div>
          )}

          {/* ── Clinical Notes ── */}
          {tab==="comments" && (
            <div>
              <div className="card" style={{ marginBottom:16 }}>
                <div style={{ fontSize:12,fontWeight:700,color:"var(--doc)",marginBottom:12 }}>📝 Add Clinical Note</div>
                <textarea className="fi" value={newComment} onChange={e=>setNewComment(e.target.value)}
                  placeholder="Enter clinical observation, treatment response, patient complaint, plan change…"
                  style={{ minHeight:90,width:"100%",marginBottom:10,borderColor:"rgba(0,212,168,.25)" }}/>
                <div style={{ display:"flex",justifyContent:"flex-end",gap:8 }}>
                  <button className="btn btn-outline btn-sm" onClick={()=>setNewComment("")}>Clear</button>
                  <button className="btn btn-doc btn-sm" disabled={!newComment.trim()} style={!newComment.trim()?{opacity:.4}:{}} onClick={addComment}>Save Note ✓</button>
                </div>
              </div>
              <div style={{ fontSize:12,fontWeight:700,marginBottom:12 }}>Previous Notes ({rec.comments?.length||0})</div>
              {(rec.comments||[]).map((c,i)=>(
                <div key={c.id||i} style={{ background:"var(--s1)",border:"1px solid var(--bd)",borderRadius:"var(--r)",padding:"14px 16px",marginBottom:10,borderLeft:"3px solid var(--doc)" }}>
                  <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:8 }}>
                    <div style={{ width:28,height:28,borderRadius:"50%",background:"var(--ddim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"var(--doc)",flexShrink:0 }}>R</div>
                    <div>
                      <div style={{ fontSize:12,fontWeight:600 }}>{c.author}</div>
                      <div style={{ fontSize:10,color:"var(--t3)" }}>{c.date}</div>
                    </div>
                  </div>
                  <div style={{ fontSize:12.5,color:"var(--tx)",lineHeight:1.7 }}>{c.text}</div>
                </div>
              ))}
              {(rec.comments||[]).length===0&&<div className="empty-state"><div className="empty-icon">📝</div><div>No clinical notes yet. Add the first note above.</div></div>}
            </div>
          )}

          {/* ── Next Appointment ── */}
          {tab==="next-appt" && (
            <div>
              {rec.nextAppt ? (
                <div>
                  <div style={{ background:"linear-gradient(135deg,rgba(0,212,168,.1),rgba(0,212,168,.03))",border:"1px solid rgba(0,212,168,.25)",borderRadius:"var(--r)",padding:"20px 22px",marginBottom:16 }}>
                    <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start" }}>
                      <div>
                        <div style={{ fontSize:11,color:"var(--t3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>Scheduled Appointment</div>
                        <div style={{ fontSize:26,fontWeight:800,color:"var(--doc)",marginBottom:4 }}>{rec.nextAppt.date}</div>
                        <div style={{ fontSize:18,fontWeight:600,marginBottom:8 }}>{rec.nextAppt.time}</div>
                        <span className="badge b-green">{rec.nextAppt.type}</span>
                      </div>
                      <button className="btn btn-outline btn-sm" onClick={()=>setShowSchedModal(true)}>✏️ Reschedule</button>
                    </div>
                    {rec.nextAppt.notes && (
                      <div style={{ marginTop:14,padding:"10px 14px",background:"rgba(0,0,0,.15)",borderRadius:"var(--rs)" }}>
                        <div style={{ fontSize:10,color:"var(--t3)",marginBottom:4,textTransform:"uppercase",letterSpacing:".07em" }}>Pre-appointment Notes</div>
                        <div style={{ fontSize:12.5,color:"var(--t2)",lineHeight:1.6 }}>{rec.nextAppt.notes}</div>
                      </div>
                    )}
                  </div>
                  <div className="card">
                    <div style={{ fontSize:12,fontWeight:700,marginBottom:12 }}>Appointment Checklist</div>
                    {[["Review latest vitals and lab results","✓"],["Update medication list if required","✓"],["Discuss symptom changes with patient","○"],["Order follow-up investigations if needed","○"],["Update clinical notes post-consultation","○"]].map(([item,st],i)=>(
                      <div key={i} style={{ display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:"1px solid var(--bd)",fontSize:12 }}>
                        <span style={{ fontSize:14,color:st==="✓"?"var(--doc)":"var(--t3)" }}>{st}</span>
                        <span style={{ color:st==="✓"?"var(--tx)":"var(--t2)" }}>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="card" style={{ textAlign:"center",padding:"40px 20px" }}>
                  <div style={{ fontSize:36,marginBottom:12,opacity:.5 }}>📅</div>
                  <div style={{ fontSize:14,fontWeight:600,marginBottom:6 }}>No appointment scheduled</div>
                  <div style={{ fontSize:12,color:"var(--t2)",marginBottom:20 }}>Schedule the next appointment for {selPt.name}</div>
                  <button className="btn btn-doc" onClick={()=>setShowSchedModal(true)}>📅 Schedule Appointment</button>
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="card" style={{ display:"flex",alignItems:"center",justifyContent:"center" }}>
          <div className="empty-state"><div className="empty-icon">👥</div><div>Select a patient from the list</div></div>
        </div>
      )}

      {/* ── Schedule Modal ── */}
      {showSchedModal && (
        <div className="overlay" onClick={e=>e.target===e.currentTarget&&setShowSchedModal(false)}>
          <div className="modal modal-sm">
            <div className="modal-head">
              <div className="modal-title">📅 Schedule Appointment</div>
              <button className="btn btn-outline btn-xs" style={{ fontSize:16,padding:"4px 10px",lineHeight:1 }} onClick={()=>setShowSchedModal(false)}>✕</button>
            </div>
            <div style={{ background:"var(--ddim)",border:"1px solid rgba(0,212,168,.2)",borderRadius:"var(--rs)",padding:"10px 12px",marginBottom:16,fontSize:12 }}>
              Patient: <strong>{selPt?.name}</strong> · {selPt?.id}
            </div>
            {[["Date *",schedDate,setSchedDate,"date",""],["Time *",schedTime,setSchedTime,"time",""]].map(([lbl,val,setter,type,ph])=>(
              <div key={lbl} style={{ marginBottom:12 }}>
                <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>{lbl}</label>
                <input className="fi" type={type} value={val} onChange={e=>setter(e.target.value)} placeholder={ph}/>
              </div>
            ))}
            <div style={{ marginBottom:12 }}>
              <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>Appointment Type</label>
              <select className="fi" value={schedType} onChange={e=>setSchedType(e.target.value)}>
                {["Follow-up","Review","Consultation","Procedure","Lab Review","Chemo Cycle","Post-op","Emergency"].map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
            <div style={{ marginBottom:14 }}>
              <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>Pre-appointment Notes</label>
              <textarea className="fi" value={schedNotes} onChange={e=>setSchedNotes(e.target.value)} placeholder="Instructions, tests to order, things to review…" style={{ minHeight:70 }}/>
            </div>
            <div className="modal-footer">
              <button className="btn btn-outline btn-sm" onClick={()=>setShowSchedModal(false)}>Cancel</button>
              <button className="btn btn-doc btn-sm" onClick={scheduleAppt}>Confirm Schedule ✓</button>
            </div>
          </div>
        </div>
      )}

      {/* Toast */}
      {toast && <div className="toast" style={{ borderLeftColor:toast.c }}><span>✅</span><span>{toast.msg}</span></div>}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   DOCTOR DASHBOARD
═══════════════════════════════════════════════════════════════════════════ */
function DoctorDash({ patients, appointments=[], setAppointments }) {
  const [selAppt, setSelAppt] = useState(null);
  // Filter appointments for Dr. Rohan Mehta's patients, upcoming
  const myAppts = appointments.filter(a => a.doctor==="Dr. Rohan Mehta" || a.spec==="Cardiology").slice(0,8);
  const remaining = myAppts.filter(a=>a.status==="Scheduled").length;

  return (
    <div>
      <div style={{ background:"linear-gradient(135deg,rgba(0,212,168,.08),rgba(0,212,168,.02))",border:"1px solid rgba(0,212,168,.18)",borderRadius:"var(--r)",padding:18,marginBottom:20,display:"flex",gap:14,alignItems:"center" }}>
        <div style={{ width:50,height:50,borderRadius:"50%",background:"var(--ddim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,fontWeight:700,color:"var(--doc)",flexShrink:0 }}>R</div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:18,fontWeight:700,marginBottom:3 }}>Good morning, Dr. Mehta 👋</div>
          <div style={{ fontSize:12,color:"var(--t2)" }}>You have <strong style={{ color:"var(--doc)" }}>{remaining} appointments</strong> scheduled · {myAppts.filter(a=>a.urgency==="critical").length} critical</div>
        </div>
        <div style={{ textAlign:"right",flexShrink:0 }}>
          <div style={{ fontSize:10,color:"var(--t3)",marginBottom:2 }}>Doctor ID</div>
          <div className="mono" style={{ fontWeight:700,color:"var(--doc)",fontSize:13 }}>DOC-01</div>
        </div>
      </div>
      <div className="stat-grid sg4">
        <StatCard icon="📅" val={myAppts.length}   label="Total Appointments" delta={`${remaining} remaining`} deltaClass="delta-nt" bg="var(--ddim)" vc="var(--doc)" />
        <StatCard icon="👥" val={patients.length}   label="My Patients"       delta="↑ 2 this week"           deltaClass="delta-up" bg="var(--ddim)" vc="var(--doc)" />
        <StatCard icon="✅" val={myAppts.filter(a=>a.status==="Completed").length} label="Completed" delta="On track" deltaClass="delta-up" bg="var(--ddim)" vc="var(--doc)" />
        <StatCard icon="🚨" val={myAppts.filter(a=>a.urgency==="critical").length} label="Critical/Emergency" delta="Priority cases" deltaClass="delta-dn" bg="var(--ddim)" vc="var(--doc)" />
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
        <div className="card">
          <div className="card-hd"><span className="card-title">My Schedule</span><span style={{ fontSize:11,color:"var(--doc)" }}>{myAppts.length} appointments</span></div>
          {myAppts.length===0 && <div className="empty-state" style={{ padding:"20px 0" }}><div className="empty-icon">📅</div><div>No appointments yet</div></div>}
          {myAppts.map((a,i)=>(
            <div className="appt-card" key={a.id||i} style={selAppt?.id===a.id?{background:"var(--ddim)",borderColor:"rgba(0,212,168,.3)"}:{}} onClick={()=>setSelAppt(selAppt?.id===a.id?null:a)}>
              <div className="appt-time">
                <div className="appt-t" style={{ color:a.urgency==="critical"?"var(--danger)":"var(--doc)" }}>{a.time?.split(" ")[0]}</div>
                <div className="appt-am">{a.time?.split(" ")[1]||""}</div>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13,fontWeight:600,marginBottom:2 }}>{a.patient}</div>
                <div style={{ fontSize:11,color:"var(--t2)" }}>{a.type} · {a.reason}</div>
                <div style={{ fontSize:10,color:"var(--t3)",marginTop:2 }}>{a.date} · Room {a.room}</div>
              </div>
              <div style={{ display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end" }}>
                {statusBadge(a.status)}
                {a.urgency==="critical" && <span className="badge b-red" style={{ fontSize:9 }}>🚨 Emergency</span>}
                {a.urgency==="medium"   && <span className="badge b-yellow" style={{ fontSize:9 }}>⚡ Urgent</span>}
              </div>
            </div>
          ))}
        </div>
        <div style={{ display:"flex",flexDirection:"column",gap:14 }}>
          {selAppt ? (
            <div className="card">
              <div className="card-hd"><span className="card-title">Appointment Detail</span>{statusBadge(selAppt.status)}</div>
              <div style={{ fontSize:18,fontWeight:700,marginBottom:3 }}>{selAppt.patient}</div>
              <div style={{ fontSize:12,color:"var(--t2)",marginBottom:10 }}>{selAppt.type} · {selAppt.reason}</div>
              <div className="sep"/>
              {[["Date",selAppt.date],["Time",selAppt.time],["Room",selAppt.room||"—"],["Booked on",selAppt.bookedAt||"—"],["Ref",selAppt.ref||selAppt.id]].map(([k,v])=>(
                <div key={k} style={{ display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid var(--bd)",fontSize:12 }}>
                  <span style={{ color:"var(--t3)" }}>{k}</span>
                  <span style={{ fontWeight:600 }}>{v}</span>
                </div>
              ))}
              {selAppt.reqNo && (
                <div style={{ marginTop:10,padding:"8px 12px",background:"rgba(255,90,90,.08)",borderRadius:"var(--rs)",border:"1px solid rgba(255,90,90,.2)" }}>
                  <div style={{ fontSize:10,color:"var(--t3)",marginBottom:3 }}>Emergency Request No.</div>
                  <div className="mono" style={{ fontWeight:700,color:"var(--danger)" }}>{selAppt.reqNo}</div>
                </div>
              )}
              <div style={{ display:"flex",gap:8,marginTop:14 }}>
                <button className="btn btn-doc btn-sm" onClick={()=>{
                  if(setAppointments) setAppointments(prev=>prev.map(a=>a.id===selAppt.id?{...a,status:"Completed"}:a));
                  setSelAppt(prev=>({...prev,status:"Completed"}));
                }}>Mark Complete ✓</button>
                <button className="btn btn-outline btn-sm">Add Notes</button>
              </div>
            </div>
          ) : (
            <div className="card">
              <div className="card-hd"><span className="card-title">Weekly Performance</span></div>
              <MiniBar data={[5,8,6,9,7,10,myAppts.length||5]} color="var(--doc)"/>
              <div className="sep"/>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:10 }}>
                {[["Avg Consult","18 min"],["Patient Rating","4.9 ⭐"]].map(([l,v])=>(
                  <div key={l} style={{ background:"var(--s2)",borderRadius:"var(--rs)",padding:"10px 12px",border:"1px solid var(--bd)" }}>
                    <div style={{ fontSize:11,color:"var(--t3)",marginBottom:3 }}>{l}</div>
                    <div style={{ fontSize:18,fontWeight:700,color:"var(--doc)" }}>{v}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
          <div className="card">
            <div className="card-hd"><span className="card-title">Critical Patients</span></div>
            {patients.filter(p=>p.severity==="Critical"||p.severity==="High").slice(0,3).map(p=>(
              <div key={p.id} style={{ display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:"1px solid var(--bd)",fontSize:12 }}>
                <div style={{ width:30,height:30,borderRadius:"50%",background:p.severity==="Critical"?"rgba(255,90,90,.15)":"rgba(255,179,71,.15)",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,color:p.severity==="Critical"?"var(--danger)":"var(--warn)",flexShrink:0 }}>{p.name.charAt(0)}</div>
                <div style={{ flex:1 }}><div style={{ fontWeight:600 }}>{p.name}</div><div style={{ fontSize:10.5,color:"var(--t3)" }}>{p.diagnosis}</div></div>
                {sevBadge(p.severity)}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function DoctorAnalytics() {
  return (
    <div>
      <div className="section-heading">My Analytics</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Personal performance metrics — March 2024</div>
      <div className="stat-grid sg4">
        <StatCard icon="👥" val={28} label="Patients This Month" delta="↑ 8 vs last month" deltaClass="delta-up" bg="var(--ddim)" vc="var(--doc)" />
        <StatCard icon="✅" val={94} label="Appointments Done"   delta="96% completion"    deltaClass="delta-up" bg="var(--ddim)" vc="var(--doc)" />
        <StatCard icon="⏱" val="18m" label="Avg Consult Time"   delta="↓ 2m optimised"    deltaClass="delta-up" bg="var(--ddim)" vc="var(--doc)" />
        <StatCard icon="⭐" val="4.9" label="Patient Rating"     delta="Top performing"    deltaClass="delta-up" bg="var(--ddim)" vc="var(--doc)" />
      </div>
      <div className="g2">
        <div className="card"><div className="card-hd"><span className="card-title">Appointments This Week</span></div><MiniBar data={[5,8,6,9,7,10,5]} color="var(--doc)" /></div>
        <div className="card">
          <div className="card-hd"><span className="card-title">Patient Outcomes</span></div>
          {[["Recovered","68%",68,"var(--doc)"],["Ongoing","22%",22,"var(--admin)"],["Referred","7%",7,"var(--warn)"],["Critical","3%",3,"var(--danger)"]].map(([l,p,v,c])=>(
            <div key={l} style={{ marginBottom:10 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}><span style={{ fontSize:11 }}>{l}</span><span style={{ fontSize:11,fontWeight:600,color:c }}>{p}</span></div>
              <ProgBar v={v} color={c} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PATIENT PORTAL VIEWS
═══════════════════════════════════════════════════════════════════════════ */
function PatientHome({ meds, setMeds, appointments=[] }) {
  const taken = meds.filter(m=>m.taken).length;
  const myAppts = appointments
    .filter(a=>a.ptId==="PT-001" && a.status==="Scheduled")
    .sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
  const nextAppt = myAppts[0];
  return (
    <div>
      <div style={{ background:"linear-gradient(135deg,rgba(255,112,67,.1),rgba(255,112,67,.02))",border:"1px solid rgba(255,112,67,.2)",borderRadius:"var(--r)",padding:18,marginBottom:20,display:"flex",gap:14,alignItems:"center" }}>
        <div style={{ width:52,height:52,borderRadius:"50%",background:"var(--pdim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:22,fontWeight:700,color:"var(--pat)",flexShrink:0 }}>A</div>
        <div style={{ flex:1 }}>
          <div style={{ fontSize:18,fontWeight:700,marginBottom:3 }}>Good morning, Arundhati! 👋</div>
          {nextAppt
            ? <div style={{ fontSize:12,color:"var(--t2)" }}>Next appointment: <strong style={{ color:"var(--pat)" }}>{nextAppt.doctor}</strong> · {nextAppt.date} at {nextAppt.time}</div>
            : <div style={{ fontSize:12,color:"var(--t2)" }}>No upcoming appointments — <span style={{ color:"var(--pat)" }}>book one now</span></div>
          }
        </div>
        <div style={{ textAlign:"right",flexShrink:0 }}>
          <div style={{ fontSize:10,color:"var(--t3)",marginBottom:3 }}>Patient ID</div>
          <div className="mono" style={{ fontWeight:700,color:"var(--pat)",fontSize:13 }}>PT-001</div>
        </div>
      </div>
      <div className="stat-grid sg4">
        <StatCard icon="💊" val={`${taken}/${meds.length}`} label="Medicines Today" delta={`${taken} taken · ${meds.length-taken} pending`} deltaClass="delta-nt" bg="var(--pdim)" vc="var(--pat)" />
        <StatCard icon="📋" val={MY_REPORTS.length} label="My Reports" delta="1 needs review" deltaClass="delta-dn" bg="var(--pdim)" vc="var(--pat)" />
        <StatCard icon="📅" val={myAppts.length} label="Upcoming Appts" delta={nextAppt?`Next: ${nextAppt.date}`:"None scheduled"} deltaClass={myAppts.length?"delta-up":"delta-nt"} bg="var(--pdim)" vc="var(--pat)" />
        <StatCard icon="❤️" val="140/90" label="Last BP Reading" delta="Slightly elevated" deltaClass="delta-dn" bg="var(--pdim)" vc="var(--pat)" />
      </div>
      <div className="g2">
        <div className="card">
          <div className="card-hd"><span className="card-title">Today's Medicines</span><span style={{ fontSize:11,color:"var(--pat)",cursor:"pointer" }}>All →</span></div>
          {meds.slice(0,3).map((m,i)=>(
            <div className="med-card" key={i} style={{ opacity:m.taken?.65:1,cursor:"pointer" }} onClick={()=>setMeds(ms=>ms.map((x,j)=>j===i?{...x,taken:!x.taken}:x))}>
              <span style={{ fontSize:17 }}>{m.icon}</span>
              <div style={{ flex:1 }}><div style={{ fontSize:12.5,fontWeight:600 }}>{m.name} <span style={{ fontSize:10.5,color:"var(--t3)" }}>· {m.dose}</span></div><div style={{ fontSize:11,color:"var(--t2)" }}>{m.freq}</div></div>
              <span className={`badge ${m.taken?"b-green":"b-yellow"}`}>{m.taken?"✓ Taken":"Pending"}</span>
            </div>
          ))}
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">My Appointments</span><span style={{ fontSize:11,color:"var(--pat)" }}>{myAppts.length} upcoming</span></div>
          {myAppts.length===0 && <div className="empty-state" style={{ padding:"20px 0" }}><div className="empty-icon">📅</div><div>No appointments booked yet</div></div>}
          {myAppts.slice(0,4).map((a,i)=>(
            <div key={i} style={{ display:"flex",gap:12,padding:"10px 0",borderBottom:"1px solid var(--bd)",alignItems:"center" }}>
              <div style={{ width:44,height:44,borderRadius:"var(--rs)",background:"var(--pdim)",display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",flexShrink:0 }}>
                <div style={{ fontSize:10,fontWeight:700,color:"var(--pat)",lineHeight:1 }}>{a.date?.slice(5)}</div>
                <div style={{ fontSize:9,color:"var(--t3)",marginTop:2 }}>{a.time?.split(" ")[1]||""}</div>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12.5,fontWeight:600,marginBottom:2 }}>{a.doctor}</div>
                <div style={{ fontSize:11,color:"var(--t2)" }}>{a.reason}</div>
                <div style={{ fontSize:10,color:"var(--t3)",marginTop:2 }}>
                  Ref: <span className="mono">{a.ref||a.id}</span>
                  {a.urgency==="critical" && <span style={{ color:"var(--danger)",marginLeft:8 }}>🚨 Emergency</span>}
                </div>
              </div>
              {statusBadge(a.status)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   MEDICINE DETAILS DATA
═══════════════════════════════════════════════════════════════════════════ */
const MED_DETAILS = {
  "Amlodipine": {
    genericName:  "Amlodipine Besylate",
    class:        "Calcium Channel Blocker",
    constituents: ["Amlodipine Besylate 6.93 mg (equiv. 5 mg Amlodipine)", "Microcrystalline Cellulose", "Calcium Hydrogen Phosphate", "Sodium Starch Glycolate", "Magnesium Stearate"],
    howItWorks:   "Blocks calcium channels in blood vessel walls, causing them to relax and widen, reducing blood pressure.",
    sideEffects:  ["Ankle swelling", "Flushing", "Headache", "Dizziness", "Fatigue"],
    storage:      "Store below 30°C in a dry place. Keep away from children.",
    substitutes:  ["Felodipine 5mg", "Lercanidipine 10mg", "Nifedipine 10mg (LA)"],
    brands:       ["Amlip 5", "Amlopres 5", "Stamlo 5", "Norvasc"],
    avgPrice:     "₹35–60 / 10 tabs",
    shops: [
      { name:"MedPlus Pharmacy",      dist:"0.4 km", open:"Open · 8AM–10PM", ph:"98765 00001", stock:"In Stock" },
      { name:"Apollo Pharmacy",       dist:"0.7 km", open:"Open · 24 hrs",   ph:"98765 00002", stock:"In Stock" },
      { name:"Netmeds Store",         dist:"1.2 km", open:"Open · 9AM–9PM",  ph:"98765 00003", stock:"In Stock" },
      { name:"Jan Aushadhi Kendra",   dist:"1.5 km", open:"Open · 9AM–6PM",  ph:"98765 00004", stock:"In Stock" },
    ]
  },
  "Bisoprolol": {
    genericName:  "Bisoprolol Fumarate",
    class:        "Beta-Blocker (Cardioselective)",
    constituents: ["Bisoprolol Fumarate 2.5 mg", "Anhydrous Calcium Hydrogen Phosphate", "Maize Starch", "Microcrystalline Cellulose", "Colloidal Silicon Dioxide", "Magnesium Stearate"],
    howItWorks:   "Selectively blocks beta-1 receptors in the heart, slowing heart rate and reducing the force of contraction, lowering blood pressure.",
    sideEffects:  ["Fatigue", "Cold hands/feet", "Dizziness", "Nausea", "Bradycardia (slow heart rate)"],
    storage:      "Store below 25°C. Protect from light and moisture.",
    substitutes:  ["Metoprolol Succinate 25mg", "Atenolol 25mg", "Nebivolol 2.5mg"],
    brands:       ["Biselect 2.5", "Concor 2.5", "Bisocor 2.5"],
    avgPrice:     "₹40–75 / 10 tabs",
    shops: [
      { name:"Apollo Pharmacy",       dist:"0.7 km", open:"Open · 24 hrs",   ph:"98765 00002", stock:"In Stock" },
      { name:"Wellness Forever",      dist:"0.9 km", open:"Open · 8AM–11PM", ph:"98765 00005", stock:"Low Stock" },
      { name:"MedPlus Pharmacy",      dist:"0.4 km", open:"Open · 8AM–10PM", ph:"98765 00001", stock:"Out of Stock" },
      { name:"Jan Aushadhi Kendra",   dist:"1.5 km", open:"Open · 9AM–6PM",  ph:"98765 00004", stock:"In Stock" },
    ]
  },
  "Aspirin": {
    genericName:  "Acetylsalicylic Acid",
    class:        "Antiplatelet / NSAID",
    constituents: ["Acetylsalicylic Acid 75 mg", "Maize Starch", "Microcrystalline Cellulose", "Enteric Coating (HPMC)"],
    howItWorks:   "Irreversibly inhibits COX-1 and COX-2 enzymes, preventing formation of thromboxane A2 which would cause platelets to clump together.",
    sideEffects:  ["Stomach irritation", "GI bleeding (rare)", "Ringing in ears (high dose)", "Increased bleeding tendency"],
    storage:      "Store in a cool, dry place below 25°C. Keep dry — moisture degrades the tablet.",
    substitutes:  ["Clopidogrel 75mg", "Ticagrelor 60mg (prescription required)", "Dipyridamole 25mg"],
    brands:       ["Ecosprin 75", "Aspirin Cardio 100", "Delasprin 75"],
    avgPrice:     "₹10–25 / 10 tabs",
    shops: [
      { name:"MedPlus Pharmacy",      dist:"0.4 km", open:"Open · 8AM–10PM", ph:"98765 00001", stock:"In Stock" },
      { name:"Apollo Pharmacy",       dist:"0.7 km", open:"Open · 24 hrs",   ph:"98765 00002", stock:"In Stock" },
      { name:"General Medical Store", dist:"0.3 km", open:"Open · 7AM–10PM", ph:"98765 00006", stock:"In Stock" },
      { name:"Netmeds Store",         dist:"1.2 km", open:"Open · 9AM–9PM",  ph:"98765 00003", stock:"In Stock" },
    ]
  },
  "Telmisartan": {
    genericName:  "Telmisartan",
    class:        "Angiotensin II Receptor Blocker (ARB)",
    constituents: ["Telmisartan 40 mg", "Hydroxypropylmethylcellulose", "Meglumine", "Povidone", "Sodium Hydroxide", "Magnesium Stearate"],
    howItWorks:   "Blocks the angiotensin II receptor, preventing vasoconstriction and aldosterone secretion, resulting in vasodilation and reduced blood pressure.",
    sideEffects:  ["Dizziness", "Back pain", "Sinus congestion", "Diarrhoea", "Elevated potassium (rare)"],
    storage:      "Store below 30°C away from moisture and heat.",
    substitutes:  ["Losartan 50mg", "Valsartan 80mg", "Olmesartan 20mg"],
    brands:       ["Telma 40", "Telmikind 40", "Telmivas 40"],
    avgPrice:     "₹55–90 / 10 tabs",
    shops: [
      { name:"Apollo Pharmacy",       dist:"0.7 km", open:"Open · 24 hrs",   ph:"98765 00002", stock:"In Stock" },
      { name:"Jan Aushadhi Kendra",   dist:"1.5 km", open:"Open · 9AM–6PM",  ph:"98765 00004", stock:"In Stock" },
      { name:"MedPlus Pharmacy",      dist:"0.4 km", open:"Open · 8AM–10PM", ph:"98765 00001", stock:"Low Stock" },
      { name:"Wellness Forever",      dist:"0.9 km", open:"Open · 8AM–11PM", ph:"98765 00005", stock:"In Stock" },
    ]
  },
};

/* Fallback details for any medicine not in MED_DETAILS */
function getMedDetails(name) {
  const base = name.split(" ")[0];
  return MED_DETAILS[base] || MED_DETAILS[name] || {
    genericName:  name,
    class:        "Prescription Medicine",
    constituents: [name + " (active ingredient)", "Standard excipients"],
    howItWorks:   "Consult your doctor or pharmacist for detailed information about how this medicine works.",
    sideEffects:  ["Consult package insert for side effects"],
    storage:      "Store as directed on packaging.",
    substitutes:  ["Ask your doctor for alternative medicines"],
    brands:       [name],
    avgPrice:     "Ask pharmacist",
    shops: [
      { name:"Apollo Pharmacy",       dist:"0.7 km", open:"Open · 24 hrs",   ph:"98765 00002", stock:"Check availability" },
      { name:"MedPlus Pharmacy",      dist:"0.4 km", open:"Open · 8AM–10PM", ph:"98765 00001", stock:"Check availability" },
      { name:"Jan Aushadhi Kendra",   dist:"1.5 km", open:"Open · 9AM–6PM",  ph:"98765 00004", stock:"Check availability" },
    ]
  };
}

function PatientMedicines({ meds, setMeds }) {
  const taken = meds.filter(m=>m.taken).length;
  const [selMed,      setSelMed]      = useState(null);
  const [activeTab,   setActiveTab]   = useState("info");   // info | shops | substitute
  const [notifSent,   setNotifSent]   = useState({});        // medName → bool
  const [notifMsg,    setNotifMsg]    = useState("");
  const [subNote,     setSubNote]     = useState("");
  const toastRef = useRef();
  const [toast, setToast] = useState(null);

  function showToast(msg, color="var(--pat)") {
    clearTimeout(toastRef.current);
    setToast({ msg, color });
    toastRef.current = setTimeout(()=>setToast(null), 3000);
  }

  function sendSubstituteRequest(medName) {
    setNotifSent(prev=>({...prev,[medName]:true}));
    showToast(`Substitute request sent to Dr. Rohan Mehta for ${medName}`, "var(--doc)");
    setSubNote("");
  }

  const det = selMed ? getMedDetails(selMed.name) : null;

  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>My Medicines</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>
        Tap a medicine to view constituents, nearby availability and request substitutes
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"320px 1fr",gap:16,minHeight:"60vh" }}>

        {/* ── Left: medicine list ── */}
        <div>
          {/* Progress */}
          <div className="card" style={{ marginBottom:12,padding:"14px 16px" }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8 }}>
              <span style={{ fontSize:12,fontWeight:600 }}>Today's Schedule</span>
              <span style={{ fontSize:11,color:"var(--t2)" }}>{taken}/{meds.length} taken</span>
            </div>
            <div className="pb" style={{ height:7,marginBottom:0 }}>
              <div className="pf" style={{ width:`${Math.round(taken/meds.length*100)}%`,background:"var(--pat)" }}/>
            </div>
          </div>

          {meds.map((m,i)=>{
            const isSel   = selMed?.name===m.name;
            const d       = getMedDetails(m.name);
            const outOfStock = d.shops.every(s=>s.stock==="Out of Stock");
            const notified   = notifSent[m.name];
            return (
              <div key={i} onClick={()=>{ setSelMed(m); setActiveTab("info"); }}
                style={{ background:isSel?"var(--pdim)":"var(--s1)", border:`1.5px solid ${isSel?"var(--pat)":"var(--bd)"}`, borderRadius:"var(--r)", padding:"13px 14px", cursor:"pointer", transition:"all .15s", marginBottom:8 }}>
                <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                  <div style={{ width:38,height:38,borderRadius:10,background:isSel?"rgba(255,112,67,.2)":"var(--s3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0 }}>{m.icon}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:13,fontWeight:700,marginBottom:1 }}>{m.name} <span style={{ fontSize:10.5,color:"var(--t3)" }}>· {m.dose}</span></div>
                    <div style={{ fontSize:11,color:"var(--t2)" }}>{m.freq} · {m.time}</div>
                  </div>
                  <div style={{ display:"flex",flexDirection:"column",gap:4,alignItems:"flex-end" }}>
                    <span className={`badge ${m.taken?"b-green":"b-orange"}`} style={{ fontSize:9 }} onClick={e=>{e.stopPropagation();setMeds(ms=>ms.map((x,j)=>j===i?{...x,taken:!x.taken}:x))}}>
                      {m.taken?"✓ Taken":"Mark Done"}
                    </span>
                    {outOfStock && <span className="badge b-red" style={{ fontSize:9 }}>Out of Stock</span>}
                    {notified   && <span className="badge b-blue" style={{ fontSize:9 }}>Notified Dr.</span>}
                  </div>
                </div>
              </div>
            );
          })}

          {/* Prescription info */}
          <div className="card" style={{ marginTop:4 }}>
            <div style={{ fontSize:11,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:10 }}>Prescribed By</div>
            <div style={{ display:"flex",alignItems:"center",gap:10,marginBottom:10 }}>
              <div style={{ width:36,height:36,borderRadius:"50%",background:"var(--ddim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:"var(--doc)",flexShrink:0 }}>R</div>
              <div>
                <div style={{ fontWeight:600 }}>Dr. Rohan Mehta</div>
                <div style={{ fontSize:11,color:"var(--t2)" }}>Cardiology · MedPulse Hospital</div>
              </div>
            </div>
            <div style={{ fontSize:11,color:"var(--t2)",lineHeight:1.6,marginBottom:10 }}>⚠ Do not skip doses. Take with water after meals. Report side effects immediately.</div>
            <button className="btn btn-outline btn-sm" style={{ width:"100%",justifyContent:"center" }}>📥 Download Prescription</button>
          </div>
        </div>

        {/* ── Right: detail panel ── */}
        {selMed && det ? (
          <div>
            {/* Medicine header */}
            <div style={{ background:"linear-gradient(135deg,rgba(255,112,67,.1),rgba(255,112,67,.02))",border:"1px solid rgba(255,112,67,.2)",borderRadius:"var(--r)",padding:"16px 20px",marginBottom:14 }}>
              <div style={{ display:"flex",alignItems:"center",gap:14 }}>
                <div style={{ width:52,height:52,borderRadius:12,background:"var(--pdim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:24,flexShrink:0 }}>{selMed.icon}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:18,fontWeight:700,marginBottom:2 }}>{selMed.name}</div>
                  <div style={{ fontSize:12,color:"var(--t2)",marginBottom:4 }}>{det.genericName} · {det.class}</div>
                  <div style={{ display:"flex",gap:7,flexWrap:"wrap" }}>
                    <span className="badge b-orange">{selMed.dose}</span>
                    <span className="badge b-gray">{selMed.freq}</span>
                    <span className="badge b-gray">{selMed.time}</span>
                    <span style={{ fontSize:11,color:"var(--t3)" }}>Avg: {det.avgPrice}</span>
                  </div>
                </div>
                {notifSent[selMed.name]
                  ? <span className="badge b-green" style={{ flexShrink:0 }}>✓ Doctor Notified</span>
                  : det.shops.every(s=>s.stock==="Out of Stock")
                  ? <span className="badge b-red" style={{ flexShrink:0 }}>Unavailable</span>
                  : null}
              </div>
            </div>

            {/* Tabs */}
            <div className="tabs" style={{ marginBottom:16 }}>
              {[["info","💊 Constituents & Info"],["shops","📍 Nearby Shops"],["substitute","🔄 Request Substitute"]].map(([k,lbl])=>(
                <div key={k} className={`tab ${activeTab===k?"active":""}`}
                  style={activeTab===k?{color:"var(--pat)",borderBottomColor:"var(--pat)"}:{}}
                  onClick={()=>setActiveTab(k)}>{lbl}</div>
              ))}
            </div>

            {/* ── Tab: Info ── */}
            {activeTab==="info" && (
              <div>
                {/* Constituents */}
                <div className="card" style={{ marginBottom:14 }}>
                  <div style={{ fontSize:12,fontWeight:700,marginBottom:12,color:"var(--pat)" }}>🧪 Constituents / Composition</div>
                  {det.constituents.map((c,i)=>(
                    <div key={i} style={{ display:"flex",alignItems:"flex-start",gap:9,padding:"7px 0",borderBottom:"1px solid var(--bd)" }}>
                      <div style={{ width:6,height:6,borderRadius:"50%",background:"var(--pat)",marginTop:5,flexShrink:0 }}/>
                      <span style={{ fontSize:12,color:"var(--tx)" }}>{c}</span>
                    </div>
                  ))}
                </div>

                {/* How it works */}
                <div className="card" style={{ marginBottom:14 }}>
                  <div style={{ fontSize:12,fontWeight:700,marginBottom:8,color:"var(--pat)" }}>⚙️ How It Works</div>
                  <div style={{ fontSize:12.5,color:"var(--t2)",lineHeight:1.7 }}>{det.howItWorks}</div>
                </div>

                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:14,marginBottom:14 }}>
                  {/* Side effects */}
                  <div className="card">
                    <div style={{ fontSize:12,fontWeight:700,marginBottom:10,color:"var(--warn)" }}>⚠️ Side Effects</div>
                    {det.sideEffects.map((s,i)=>(
                      <div key={i} style={{ display:"flex",alignItems:"center",gap:8,padding:"5px 0",borderBottom:"1px solid var(--bd)",fontSize:12 }}>
                        <div style={{ width:5,height:5,borderRadius:"50%",background:"var(--warn)",flexShrink:0 }}/>
                        {s}
                      </div>
                    ))}
                  </div>
                  {/* Storage & brands */}
                  <div className="card">
                    <div style={{ fontSize:12,fontWeight:700,marginBottom:10,color:"var(--admin)" }}>📦 Storage</div>
                    <div style={{ fontSize:12,color:"var(--t2)",lineHeight:1.6,marginBottom:14 }}>{det.storage}</div>
                    <div style={{ fontSize:12,fontWeight:700,marginBottom:8,color:"var(--admin)" }}>🏷️ Available Brands</div>
                    <div style={{ display:"flex",gap:6,flexWrap:"wrap" }}>
                      {det.brands.map(b=><span key={b} style={{ background:"var(--adim)",color:"var(--admin)",borderRadius:4,padding:"2px 8px",fontSize:11,border:"1px solid rgba(79,142,255,.2)" }}>{b}</span>)}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ── Tab: Nearby Shops ── */}
            {activeTab==="shops" && (
              <div>
                <div style={{ background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:"var(--rs)",padding:"10px 14px",marginBottom:14,fontSize:12,color:"var(--t2)",display:"flex",alignItems:"center",gap:8 }}>
                  <span style={{ fontSize:16 }}>📍</span>
                  Showing pharmacies near <strong style={{ color:"var(--tx)" }}>12 MG Road, Jaipur</strong> (PT-001's address)
                </div>
                {det.shops.map((s,i)=>{
                  const oos = s.stock==="Out of Stock";
                  const low = s.stock==="Low Stock";
                  return (
                    <div key={i} style={{ background:"var(--s1)",border:`1px solid ${oos?"rgba(255,90,90,.2)":"var(--bd)"}`,borderRadius:"var(--r)",padding:"14px 16px",marginBottom:10 }}>
                      <div style={{ display:"flex",alignItems:"flex-start",gap:12 }}>
                        <div style={{ width:40,height:40,borderRadius:10,background:oos?"rgba(255,90,90,.12)":low?"rgba(255,179,71,.12)":"var(--ddim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0 }}>
                          {oos?"❌":low?"⚠️":"💊"}
                        </div>
                        <div style={{ flex:1 }}>
                          <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:4 }}>
                            <div style={{ fontSize:13,fontWeight:700 }}>{s.name}</div>
                            <span className={`badge ${oos?"b-red":low?"b-yellow":"b-green"}`}>{s.stock}</span>
                          </div>
                          <div style={{ display:"flex",gap:14,fontSize:11,color:"var(--t2)",marginBottom:8,flexWrap:"wrap" }}>
                            <span>📍 {s.dist}</span>
                            <span>🕐 {s.open}</span>
                            <span>📞 {s.ph}</span>
                          </div>
                          <div style={{ display:"flex",gap:7 }}>
                            <button className="btn btn-outline btn-xs" onClick={()=>showToast(`Getting directions to ${s.name}…`)}>📍 Directions</button>
                            {!oos && <button className="btn btn-outline btn-xs" onClick={()=>showToast(`Calling ${s.name}…`)}>📞 Call</button>}
                            {oos && (
                              <span style={{ fontSize:11,color:"var(--danger)" }}>Not available at this store</span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
                {/* Order online suggestion */}
                <div className="card" style={{ marginTop:6,borderColor:"rgba(79,142,255,.25)" }}>
                  <div style={{ fontSize:12,fontWeight:600,marginBottom:10,color:"var(--admin)" }}>🛒 Order Online</div>
                  <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
                    {["Netmeds","1mg","PharmEasy","Apollo 24|7"].map(site=>(
                      <button key={site} className="btn btn-outline btn-xs" style={{ color:"var(--admin)",borderColor:"rgba(79,142,255,.2)" }}
                        onClick={()=>showToast(`Opening ${site}…`)}>
                        {site} →
                      </button>
                    ))}
                  </div>
                  <div style={{ fontSize:10,color:"var(--t3)",marginTop:8 }}>⚠ Show prescription when ordering. Prices may vary.</div>
                </div>
              </div>
            )}

            {/* ── Tab: Request Substitute ── */}
            {activeTab==="substitute" && (
              <div>
                {/* Why substitute? */}
                <div style={{ background:"rgba(255,90,90,.07)",border:"1px solid rgba(255,90,90,.2)",borderRadius:"var(--rs)",padding:"12px 16px",marginBottom:16,fontSize:12,color:"var(--t2)",lineHeight:1.6 }}>
                  <strong style={{ color:"var(--danger)" }}>When to request a substitute?</strong> If your prescribed medicine is
                  unavailable at nearby pharmacies, unaffordable, or causing side effects — you can notify
                  your doctor to suggest an equivalent alternative. Your doctor will review and update your prescription.
                </div>

                {/* Known substitutes */}
                <div className="card" style={{ marginBottom:14 }}>
                  <div style={{ fontSize:12,fontWeight:700,marginBottom:12,color:"var(--doc)" }}>🔄 Known Substitutes for {selMed.name}</div>
                  {det.substitutes.map((s,i)=>(
                    <div key={i} style={{ display:"flex",alignItems:"center",gap:10,padding:"8px 0",borderBottom:"1px solid var(--bd)" }}>
                      <span style={{ width:22,height:22,borderRadius:"50%",background:"var(--ddim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,color:"var(--doc)",flexShrink:0 }}>{i+1}</span>
                      <span style={{ flex:1,fontSize:12 }}>{s}</span>
                      <span style={{ fontSize:10,color:"var(--t3)" }}>Ask doctor</span>
                    </div>
                  ))}
                  <div style={{ fontSize:10,color:"var(--t3)",marginTop:10 }}>⚠ Do not switch medicines without doctor approval.</div>
                </div>

                {/* Notify doctor */}
                {notifSent[selMed.name] ? (
                  <div style={{ background:"var(--ddim)",border:"1px solid rgba(0,212,168,.25)",borderRadius:"var(--r)",padding:"20px 24px",textAlign:"center" }}>
                    <div style={{ fontSize:28,marginBottom:10 }}>✅</div>
                    <div style={{ fontSize:14,fontWeight:700,color:"var(--doc)",marginBottom:6 }}>Request Sent to Dr. Rohan Mehta</div>
                    <div style={{ fontSize:12,color:"var(--t2)",lineHeight:1.6 }}>
                      Your doctor has been notified that <strong>{selMed.name}</strong> is unavailable or needs to be substituted.
                      You will receive an update at your next appointment or via the messages section.
                    </div>
                    <div style={{ marginTop:14,padding:"8px 12px",background:"var(--s3)",borderRadius:"var(--rs)",fontSize:11,color:"var(--t3)",display:"inline-block" }}>
                      Request ID: <span className="mono" style={{ color:"var(--doc)" }}>SUB-{selMed.name.slice(0,3).toUpperCase()}-{Date.now().toString().slice(-5)}</span>
                    </div>
                  </div>
                ) : (
                  <div className="card" style={{ borderColor:"rgba(0,212,168,.25)" }}>
                    <div style={{ fontSize:12,fontWeight:700,color:"var(--doc)",marginBottom:12 }}>📨 Notify Doctor for Substitute</div>

                    {/* Reason quick-select */}
                    <div style={{ fontSize:10.5,color:"var(--t2)",marginBottom:8 }}>Reason (select one or more):</div>
                    <div style={{ display:"flex",gap:8,flexWrap:"wrap",marginBottom:14 }}>
                      {["Medicine unavailable","Too expensive","Side effects","Doctor advised change","Prefer generic"].map(r=>{
                        const isActive = notifMsg.includes(r);
                        return (
                          <span key={r} onClick={()=>setNotifMsg(prev=>prev.includes(r)?prev.replace(r,"").trim():prev?prev+", "+r:r)}
                            style={{ padding:"4px 10px",borderRadius:"var(--rs)",border:`1px solid ${isActive?"var(--doc)":"var(--bd)"}`,background:isActive?"var(--ddim)":"var(--s2)",cursor:"pointer",fontSize:11,color:isActive?"var(--doc)":"var(--t2)",transition:"all .15s" }}>
                            {r}
                          </span>
                        );
                      })}
                    </div>

                    <div style={{ marginBottom:14 }}>
                      <label style={{ display:"block",fontSize:9.5,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>Additional Notes (optional)</label>
                      <textarea className="fi" value={subNote} onChange={e=>setSubNote(e.target.value)}
                        placeholder={`e.g. "${selMed.name} is not available at nearby pharmacies. Please suggest a generic alternative…"`}
                        style={{ minHeight:70,borderColor:"rgba(0,212,168,.2)" }}/>
                    </div>

                    <div style={{ background:"var(--s2)",borderRadius:"var(--rs)",padding:"10px 14px",marginBottom:14,border:"1px solid var(--bd)",fontSize:12 }}>
                      <div style={{ fontWeight:600,marginBottom:3 }}>This request will be sent to:</div>
                      <div style={{ color:"var(--t2)" }}>Dr. Rohan Mehta · Cardiology · MedPulse Hospital</div>
                      <div style={{ color:"var(--t3)",fontSize:11,marginTop:3 }}>For: {selMed.name} {selMed.dose} · Patient: Arundhati Sharma (PT-001)</div>
                    </div>

                    <button className="btn btn-doc btn-sm"
                      disabled={!notifMsg && !(subNote||"").trim()}
                      style={{ width:"100%",justifyContent:"center",opacity:(!notifMsg&&!(subNote||"").trim())?0.4:1 }}
                      onClick={()=>sendSubstituteRequest(selMed.name)}>
                      📨 Send Request to Doctor
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="card" style={{ display:"flex",alignItems:"center",justifyContent:"center",minHeight:300 }}>
            <div className="empty-state">
              <div className="empty-icon">💊</div>
              <div style={{ marginBottom:8 }}>Select a medicine from the list</div>
              <div style={{ fontSize:11,color:"var(--t3)" }}>View constituents, find nearby shops, or request a substitute</div>
            </div>
          </div>
        )}
      </div>

      {toast && <div className="toast" style={{ borderLeftColor:toast.color }}><span>{toast.color==="var(--doc)"?"✅":"📍"}</span><span>{toast.msg}</span></div>}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   HEALTH PARAMETER DATA  — full 12-month daily entries (Apr 2023 → Mar 2024)
   PT-001 Arundhati: Hypertension (medium) — BP elevated, improving slowly
═══════════════════════════════════════════════════════════════════════════ */
const MONTHS_SHORT = ["Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec","Jan","Feb","Mar"];

/* Helper: generate realistic daily readings for a full year */
function genDaily(paramId, baseVal, variance, trend, startDate="2023-04-01", days=366, step=1) {
  const entries = [];
  let val = baseVal;
  for (let d = 0; d < days; d++) {
    const date = new Date(startDate);
    date.setDate(date.getDate() + d);
    const iso = date.toISOString().slice(0,10);
    // Skip some days for lab tests (only every ~3–7 days), daily for vitals
    const isLabTest = ["hemoglobin","blood_sugar","cholesterol","creatinine","wbc","platelets","thyroid","vitamin_d"].includes(paramId);
    if (isLabTest && d % Math.floor(3 + Math.random()*5) !== 0) continue;
    // Random walk with trend
    val = val + trend/days + (Math.random()-0.5)*variance*2;
    // Clamp to realistic bounds
    val = Math.round(val * Math.pow(10, step<1?2:0)) / Math.pow(10, step<1?2:0);
    entries.push({ date:iso, v:parseFloat(val.toFixed(step<1?2:0)) });
  }
  return entries;
}

const INIT_DAILY = {
  // Heart Rate: normal range 60-100. Arundhati: slightly elevated, trending down with treatment
  heart_rate: [
    // Apr–Jun 2023: elevated 85-95
    ...Array.from({length:90},(_,i)=>{ const d=new Date("2023-04-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.round(88+Math.sin(i*0.3)*4+(Math.random()-0.5)*5-i*0.03)}; }),
    // Jul–Sep 2023: improving, 80-90
    ...Array.from({length:92},(_,i)=>{ const d=new Date("2023-07-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.round(85+Math.sin(i*0.25)*3+(Math.random()-0.5)*4-i*0.02)}; }),
    // Oct–Dec 2023: stable 78-88
    ...Array.from({length:92},(_,i)=>{ const d=new Date("2023-10-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.round(83+Math.sin(i*0.28)*3+(Math.random()-0.5)*4)}; }),
    // Jan–Mar 2024: well-controlled 78-86
    ...Array.from({length:74},(_,i)=>{ const d=new Date("2024-01-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.round(82+Math.sin(i*0.3)*2+(Math.random()-0.5)*3)}; }),
  ],
  // Temperature: mostly normal, spikes in Jul-Aug (summer/illness)
  temperature: [
    ...Array.from({length:90},(_,i)=>{ const d=new Date("2023-04-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:parseFloat((98.4+Math.sin(i*0.15)*0.3+(Math.random()-0.5)*0.4).toFixed(1))}; }),
    ...Array.from({length:92},(_,i)=>{ const d=new Date("2023-07-01");d.setDate(d.getDate()+i); const spike=i>20&&i<35?1.2:0; return {date:d.toISOString().slice(0,10),v:parseFloat((98.7+spike+Math.sin(i*0.2)*0.4+(Math.random()-0.5)*0.5).toFixed(1))}; }),
    ...Array.from({length:92},(_,i)=>{ const d=new Date("2023-10-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:parseFloat((98.5+Math.sin(i*0.18)*0.2+(Math.random()-0.5)*0.3).toFixed(1))}; }),
    ...Array.from({length:74},(_,i)=>{ const d=new Date("2024-01-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:parseFloat((98.5+Math.sin(i*0.2)*0.15+(Math.random()-0.5)*0.25).toFixed(1))}; }),
  ],
  // Systolic BP: hypertension, high 145-165 early, slowly coming down to 138-148
  bp_systolic: [
    ...Array.from({length:90},(_,i)=>{ const d=new Date("2023-04-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.round(158+Math.sin(i*0.2)*6+(Math.random()-0.5)*8-i*0.08)}; }),
    ...Array.from({length:92},(_,i)=>{ const d=new Date("2023-07-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.round(152+Math.sin(i*0.22)*5+(Math.random()-0.5)*7-i*0.06)}; }),
    ...Array.from({length:92},(_,i)=>{ const d=new Date("2023-10-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.round(147+Math.sin(i*0.25)*4+(Math.random()-0.5)*6-i*0.04)}; }),
    ...Array.from({length:74},(_,i)=>{ const d=new Date("2024-01-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.round(143+Math.sin(i*0.3)*3+(Math.random()-0.5)*5-i*0.04)}; }),
  ],
  // Diastolic BP: elevated 92-102, improving to 88-94
  bp_diastolic: [
    ...Array.from({length:90},(_,i)=>{ const d=new Date("2023-04-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.round(99+Math.sin(i*0.22)*4+(Math.random()-0.5)*5-i*0.04)}; }),
    ...Array.from({length:92},(_,i)=>{ const d=new Date("2023-07-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.round(96+Math.sin(i*0.2)*3+(Math.random()-0.5)*4-i*0.03)}; }),
    ...Array.from({length:92},(_,i)=>{ const d=new Date("2023-10-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.round(93+Math.sin(i*0.25)*3+(Math.random()-0.5)*4-i*0.02)}; }),
    ...Array.from({length:74},(_,i)=>{ const d=new Date("2024-01-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.round(91+Math.sin(i*0.3)*2+(Math.random()-0.5)*3-i*0.02)}; }),
  ],
  // SpO2: slightly below normal (hypertension effect), improving
  spo2: [
    ...Array.from({length:90},(_,i)=>{ const d=new Date("2023-04-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.min(100,Math.max(93,Math.round(95+(Math.random()-0.5)*2)))}; }),
    ...Array.from({length:92},(_,i)=>{ const d=new Date("2023-07-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.min(100,Math.max(94,Math.round(96+(Math.random()-0.5)*2)))}; }),
    ...Array.from({length:92},(_,i)=>{ const d=new Date("2023-10-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.min(100,Math.max(95,Math.round(97+(Math.random()-0.4)*1.5)))}; }),
    ...Array.from({length:74},(_,i)=>{ const d=new Date("2024-01-01");d.setDate(d.getDate()+i); return {date:d.toISOString().slice(0,10),v:Math.min(100,Math.max(96,Math.round(97+(Math.random()-0.4)*1.5)))}; }),
  ],
  // Haemoglobin: borderline low, slowly improving with iron supplements
  hemoglobin: [
    {date:"2023-04-08",v:11.0},{date:"2023-04-22",v:11.2},{date:"2023-05-07",v:11.1},
    {date:"2023-05-21",v:11.4},{date:"2023-06-04",v:11.3},{date:"2023-06-18",v:11.6},
    {date:"2023-07-02",v:11.5},{date:"2023-07-16",v:11.7},{date:"2023-07-30",v:11.8},
    {date:"2023-08-13",v:11.9},{date:"2023-08-27",v:12.0},{date:"2023-09-10",v:12.1},
    {date:"2023-09-24",v:12.0},{date:"2023-10-08",v:12.2},{date:"2023-10-22",v:12.3},
    {date:"2023-11-05",v:12.1},{date:"2023-11-19",v:12.4},{date:"2023-12-03",v:12.5},
    {date:"2023-12-17",v:12.3},{date:"2024-01-07",v:12.4},{date:"2024-01-21",v:12.6},
    {date:"2024-02-04",v:12.5},{date:"2024-02-18",v:12.7},{date:"2024-03-03",v:12.6},
    {date:"2024-03-14",v:12.8},
  ],
  // Blood Sugar: borderline (pre-diabetes), fluctuating with diet
  blood_sugar: [
    {date:"2023-04-05",v:118},{date:"2023-04-19",v:122},{date:"2023-05-03",v:115},
    {date:"2023-05-17",v:120},{date:"2023-06-01",v:126},{date:"2023-06-15",v:119},
    {date:"2023-07-01",v:124},{date:"2023-07-15",v:121},{date:"2023-08-01",v:116},
    {date:"2023-08-15",v:118},{date:"2023-09-01",v:113},{date:"2023-09-15",v:115},
    {date:"2023-10-01",v:112},{date:"2023-10-15",v:116},{date:"2023-11-01",v:110},
    {date:"2023-11-15",v:113},{date:"2023-12-01",v:118},{date:"2023-12-15",v:112},
    {date:"2024-01-05",v:109},{date:"2024-01-20",v:111},{date:"2024-02-05",v:108},
    {date:"2024-02-20",v:106},{date:"2024-03-05",v:104},{date:"2024-03-14",v:104},
  ],
  // Cholesterol: borderline high, slow improvement
  cholesterol: [
    {date:"2023-04-10",v:226},{date:"2023-05-08",v:222},{date:"2023-06-05",v:224},
    {date:"2023-07-03",v:220},{date:"2023-08-07",v:218},{date:"2023-09-04",v:216},
    {date:"2023-10-02",v:218},{date:"2023-11-06",v:214},{date:"2023-12-04",v:212},
    {date:"2024-01-08",v:210},{date:"2024-02-05",v:207},{date:"2024-03-05",v:204},
  ],
  // Creatinine: normal, stable
  creatinine: [
    {date:"2023-04-10",v:0.92},{date:"2023-05-08",v:0.90},{date:"2023-06-05",v:0.93},
    {date:"2023-07-03",v:0.89},{date:"2023-08-07",v:0.91},{date:"2023-09-04",v:0.88},
    {date:"2023-10-02",v:0.90},{date:"2023-11-06",v:0.87},{date:"2023-12-04",v:0.89},
    {date:"2024-01-08",v:0.88},{date:"2024-02-05",v:0.87},{date:"2024-03-05",v:0.85},
  ],
  // WBC: normal, slight elevation in Jul-Aug (summer infection)
  wbc: [
    {date:"2023-04-08",v:7.2},{date:"2023-05-06",v:7.0},{date:"2023-06-03",v:7.4},
    {date:"2023-07-01",v:7.6},{date:"2023-07-20",v:9.2},{date:"2023-08-05",v:8.8},
    {date:"2023-08-20",v:8.1},{date:"2023-09-05",v:7.6},{date:"2023-10-01",v:7.3},
    {date:"2023-11-05",v:7.5},{date:"2023-12-03",v:7.2},{date:"2024-01-07",v:7.4},
    {date:"2024-02-04",v:7.6},{date:"2024-03-04",v:7.4},{date:"2024-03-14",v:7.4},
  ],
  // Platelets: normal and stable
  platelets: [
    {date:"2023-04-08",v:192},{date:"2023-05-06",v:188},{date:"2023-06-03",v:195},
    {date:"2023-07-01",v:187},{date:"2023-08-05",v:183},{date:"2023-09-03",v:190},
    {date:"2023-10-01",v:196},{date:"2023-11-05",v:200},{date:"2023-12-03",v:198},
    {date:"2024-01-07",v:194},{date:"2024-02-04",v:198},{date:"2024-03-14",v:205},
  ],
  // Thyroid (TSH): normal range
  thyroid: [
    {date:"2023-04-15",v:2.8},{date:"2023-06-15",v:3.1},{date:"2023-08-15",v:2.9},
    {date:"2023-10-15",v:3.0},{date:"2023-12-15",v:2.7},{date:"2024-02-15",v:3.2},
    {date:"2024-03-14",v:3.2},
  ],
  // Vitamin D: deficient, supplementation started Aug 2023
  vitamin_d: [
    {date:"2023-04-15",v:15},{date:"2023-05-15",v:16},{date:"2023-06-15",v:17},
    {date:"2023-07-15",v:16},{date:"2023-08-15",v:18},{date:"2023-09-15",v:21},
    {date:"2023-10-15",v:23},{date:"2023-11-15",v:25},{date:"2023-12-15",v:24},
    {date:"2024-01-15",v:26},{date:"2024-02-15",v:27},{date:"2024-03-14",v:28},
  ],
};

const HEALTH_PARAMS = [
  {
    id:"heart_rate", label:"Heart Rate", icon:"💗", unit:"bpm",
    normal:[60,100], warnLow:50, warnHigh:110,
    values:[74,78,76,80,82,84],
    current:84, status:"Normal",
    color:"#f87171", colorDim:"rgba(248,113,113,.15)",
    desc:"Heart rate is the number of times the heart beats per minute. Normal resting rate is 60–100 bpm.",
    ref:"60–100 bpm", step:1, min:30, max:200
  },
  {
    id:"temperature", label:"Body Temperature", icon:"🌡️", unit:"°F",
    normal:[97,99], warnLow:96, warnHigh:103,
    values:[98.3,98.5,98.6,98.7,98.6,98.6],
    current:98.6, status:"Normal",
    color:"#fb923c", colorDim:"rgba(251,146,60,.15)",
    desc:"Normal body temperature ranges from 97°F to 99°F. Fever is typically above 100.4°F.",
    ref:"97–99°F (Normal)", step:0.1, min:90, max:110
  },
  {
    id:"bp_systolic", label:"Systolic BP", icon:"🫀", unit:"mmHg",
    normal:[90,120], warnLow:85, warnHigh:140,
    values:[148,145,142,138,141,140],
    current:140, status:"High",
    color:"#ff5a5a", colorDim:"rgba(255,90,90,.15)",
    desc:"Systolic pressure is the force when the heart beats. Elevated levels indicate hypertension.",
    ref:"90–120 mmHg", step:1, min:60, max:200
  },
  {
    id:"bp_diastolic", label:"Diastolic BP", icon:"💓", unit:"mmHg",
    normal:[60,80], warnLow:55, warnHigh:90,
    values:[96,94,91,89,90,90],
    current:90, status:"High",
    color:"#818cf8", colorDim:"rgba(129,140,248,.15)",
    desc:"Diastolic pressure is measured between heartbeats.",
    ref:"60–80 mmHg", step:1, min:40, max:140
  },
  {
    id:"spo2", label:"SpO₂ (Oxygen)", icon:"🫁", unit:"%",
    normal:[95,100], warnLow:90, warnHigh:100,
    values:[97,97,98,97,97,97],
    current:97, status:"Normal",
    color:"#00d4a8", colorDim:"rgba(0,212,168,.15)",
    desc:"Oxygen saturation measures the percentage of haemoglobin carrying oxygen.",
    ref:"95–100%", step:0.1, min:80, max:100
  },
  {
    id:"hemoglobin", label:"Haemoglobin", icon:"🩸", unit:"g/dL",
    normal:[12,16], warnLow:11, warnHigh:17,
    values:[11.2,11.8,12.1,11.6,12.4,12.8],
    current:12.8, status:"Normal",
    color:"#e05c5c", colorDim:"rgba(224,92,92,.15)",
    desc:"Haemoglobin carries oxygen in red blood cells. Low levels indicate anaemia.",
    ref:"12–16 g/dL (Female)", step:0.1, min:5, max:20
  },
  {
    id:"blood_sugar", label:"Blood Glucose (Fasting)", icon:"🍬", unit:"mg/dL",
    normal:[70,100], warnLow:60, warnHigh:126,
    values:[118,112,124,109,116,104],
    current:104, status:"Normal",
    color:"#f59e0b", colorDim:"rgba(245,158,11,.15)",
    desc:"Fasting blood glucose measures sugar levels after 8 hours of fasting.",
    ref:"70–100 mg/dL", step:1, min:40, max:400
  },
  {
    id:"cholesterol", label:"Total Cholesterol", icon:"🧪", unit:"mg/dL",
    normal:[0,200], warnLow:0, warnHigh:240,
    values:[214,208,220,216,210,204],
    current:204, status:"Borderline",
    color:"#fb923c", colorDim:"rgba(251,146,60,.15)",
    desc:"Total cholesterol includes LDL, HDL, and VLDL. High levels increase heart disease risk.",
    ref:"<200 mg/dL", step:1, min:50, max:500
  },
  {
    id:"wbc", label:"WBC Count", icon:"🔬", unit:"×10³/µL",
    normal:[4,11], warnLow:3.5, warnHigh:12,
    values:[7.2,6.8,7.5,8.1,7.9,7.4],
    current:7.4, status:"Normal",
    color:"#4f8eff", colorDim:"rgba(79,142,255,.15)",
    desc:"White blood cells fight infection. Abnormal counts may indicate infection or immune issues.",
    ref:"4–11 ×10³/µL", step:0.1, min:1, max:30
  },
  {
    id:"platelets", label:"Platelet Count", icon:"⚗️", unit:"×10³/µL",
    normal:[150,400], warnLow:100, warnHigh:450,
    values:[188,195,202,178,191,205],
    current:205, status:"Normal",
    color:"#34d399", colorDim:"rgba(52,211,153,.15)",
    desc:"Platelets help in blood clotting. Low counts cause bleeding risk; high counts may cause clots.",
    ref:"150–400 ×10³/µL", step:1, min:10, max:1000
  },
  {
    id:"thyroid", label:"TSH (Thyroid)", icon:"🦋", unit:"mIU/L",
    normal:[0.4,4.0], warnLow:0.1, warnHigh:5.0,
    values:[2.8,3.1,2.6,3.4,2.9,3.2],
    current:3.2, status:"Normal",
    color:"#a78bfa", colorDim:"rgba(167,139,250,.15)",
    desc:"TSH regulates thyroid function. Abnormal levels indicate hyperthyroidism or hypothyroidism.",
    ref:"0.4–4.0 mIU/L", step:0.01, min:0, max:20
  },
  {
    id:"vitamin_d", label:"Vitamin D", icon:"☀️", unit:"ng/mL",
    normal:[30,100], warnLow:20, warnHigh:150,
    values:[18,21,24,26,29,28],
    current:28, status:"Low",
    color:"#fbbf24", colorDim:"rgba(251,191,36,.15)",
    desc:"Vitamin D is essential for bone health and immune function. Deficiency is common in India.",
    ref:"30–100 ng/mL", step:0.1, min:0, max:200
  },
];

/* ── Inline SVG line chart — works for both monthly summaries & daily entries ── */
function TrendChart({ entries, color, normal, warnHigh, warnLow, height=120, width=420, timeRange="12m" }) {
  const now     = new Date("2024-03-14");
  const cutoff  = new Date(now);
  if      (timeRange==="1m") cutoff.setMonth(cutoff.getMonth()-1);
  else if (timeRange==="3m") cutoff.setMonth(cutoff.getMonth()-3);
  else if (timeRange==="6m") cutoff.setMonth(cutoff.getMonth()-6);
  else                       cutoff.setFullYear(cutoff.getFullYear()-1);
  const cutoffStr = cutoff.toISOString().slice(0,10);

  const filtered = (entries||[]).filter(e => (e.date||"") >= cutoffStr);
  const data     = filtered.length >= 2 ? filtered : (entries||[]).slice(-Math.max(2, filtered.length));

  if (!data || data.length < 2) return (
    <div style={{ height, display:"flex",alignItems:"center",justifyContent:"center",color:"var(--t3)",fontSize:12 }}>
      Not enough data for this time range
    </div>
  );

  const pad  = { t:14, r:12, b:28, l:40 };
  const W    = width - pad.l - pad.r;
  const H    = height - pad.t - pad.b;
  const vals = data.map(e => e.v !== undefined ? e.v : e);
  const allV = [...vals, normal[0], normal[1]];
  const minV = Math.min(...allV) * 0.93;
  const maxV = Math.max(...allV) * 1.07;
  const toY  = v => pad.t + H - ((v - minV) / (maxV - minV || 1)) * H;
  const toX  = i => pad.l + (i / (data.length - 1)) * W;

  const linePath = vals.map((v,i)=>`${i===0?"M":"L"}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");
  const areaPath = linePath + ` L${toX(vals.length-1).toFixed(1)},${(pad.t+H).toFixed(1)} L${pad.l},${(pad.t+H).toFixed(1)} Z`;
  const yNLow    = toY(normal[0]);
  const yNHigh   = toY(normal[1]);
  const gId      = "gr" + color.replace(/[^a-z0-9]/gi,"") + data.length;
  const dotR     = data.length > 60 ? 1.5 : data.length > 30 ? 2 : 3;

  const maxL  = Math.min(8, data.length);
  const lblIx = data.length <= maxL
    ? data.map((_,i)=>i)
    : Array.from({length:maxL},(_,i)=>Math.round(i*(data.length-1)/(maxL-1)));

  return (
    <svg width="100%" viewBox={`0 0 ${width} ${height}`} style={{ overflow:"visible", display:"block" }}>
      <defs>
        <linearGradient id={gId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.28"/>
          <stop offset="100%" stopColor={color} stopOpacity="0"/>
        </linearGradient>
      </defs>
      <rect x={pad.l} y={yNHigh} width={W} height={Math.abs(yNLow-yNHigh)} fill={color} opacity="0.07"/>
      <line x1={pad.l} x2={pad.l+W} y1={yNHigh} y2={yNHigh} stroke={color} strokeWidth="0.8" strokeDasharray="4,3" opacity="0.5"/>
      <line x1={pad.l} x2={pad.l+W} y1={yNLow}  y2={yNLow}  stroke={color} strokeWidth="0.8" strokeDasharray="4,3" opacity="0.5"/>
      <path d={areaPath} fill={`url(#${gId})`}/>
      <path d={linePath} fill="none" stroke={color} strokeWidth="2.2" strokeLinejoin="round" strokeLinecap="round"/>
      {vals.map((v,i)=>(
        <circle key={i} cx={toX(i)} cy={toY(v)} r={dotR} fill={color} stroke="#0c1628" strokeWidth="1.2"/>
      ))}
      {[minV,(minV+maxV)/2,maxV].map((v,i)=>(
        <text key={i} x={pad.l-5} y={toY(v)+4} textAnchor="end" fontSize="8" fill="#3d5470">{v.toFixed(v<10?1:0)}</text>
      ))}
      {lblIx.map(i=>{
        const lbl = data[i]?.date ? data[i].date.slice(5) : String(i);
        return <text key={i} x={toX(i)} y={height-6} textAnchor="middle" fontSize="7.5" fill="#3d5470">{lbl}</text>;
      })}
    </svg>
  );
}

/* ── Mini sparkline (for summary cards) ── */
function Sparkline({ values, color, width=80, height=28 }) {
  const mn = Math.min(...values); const mx = Math.max(...values);
  const toX = i => (i/(values.length-1))*width;
  const toY = v => height - ((v-mn)/(mx-mn||1))*(height-4) - 2;
  const d = values.map((v,i)=>`${i===0?"M":"L"}${toX(i).toFixed(1)},${toY(v).toFixed(1)}`).join(" ");
  return (
    <svg width={width} height={height} style={{ display:"block" }}>
      <path d={d} fill="none" stroke={color} strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" opacity="0.8"/>
      <circle cx={toX(values.length-1)} cy={toY(values[values.length-1])} r="2.5" fill={color}/>
    </svg>
  );
}

/* ── Gauge (semi-circle) ── */
function Gauge({ value, min, max, color, size=80 }) {
  const pct = Math.min(Math.max((value-min)/(max-min),0),1);
  const r = 30; const cx = size/2; const cy = size/2+8;
  const startAngle = Math.PI; const endAngle = 2*Math.PI;
  const angle = startAngle + pct*(endAngle-startAngle);
  const bgX1 = cx + r*Math.cos(startAngle); const bgY1 = cy + r*Math.sin(startAngle);
  const bgX2 = cx + r*Math.cos(endAngle);   const bgY2 = cy + r*Math.sin(endAngle);
  const fgX2 = cx + r*Math.cos(angle);      const fgY2 = cy + r*Math.sin(angle);
  const large = pct > 0.5 ? 1 : 0;
  return (
    <svg width={size} height={size*0.65} style={{ display:"block" }}>
      <path d={`M${bgX1},${bgY1} A${r},${r} 0 1 1 ${bgX2},${bgY2}`} fill="none" stroke="#172540" strokeWidth="7" strokeLinecap="round"/>
      <path d={`M${bgX1},${bgY1} A${r},${r} 0 ${large} 1 ${fgX2},${fgY2}`} fill="none" stroke={color} strokeWidth="7" strokeLinecap="round"/>
    </svg>
  );
}

/* ── Print helpers ── */
function printParam(param) {
  const w = window.open("","_blank","width=800,height=600");
  const trend = param.values.map((v,i)=>`<td style="padding:6px 10px;border:1px solid #ddd;text-align:center">${MONTHS_SHORT[i]}: <b>${v}</b></td>`).join("");
  const statusColor = param.status==="Normal"?"#059669":param.status==="Low"||param.status==="High"?"#dc2626":"#d97706";
  w.document.write(`<!DOCTYPE html><html><head><title>${param.label} Report — Arundhati Sharma</title>
  <style>body{font-family:Arial,sans-serif;padding:32px;color:#111;max-width:700px;margin:auto}h1{font-size:22px;margin-bottom:4px}h2{font-size:14px;color:#666;font-weight:400;margin-bottom:20px}.meta{display:grid;grid-template-columns:1fr 1fr;gap:10px;background:#f9f9f9;padding:16px;border-radius:8px;margin-bottom:20px}.meta-item label{font-size:10px;text-transform:uppercase;color:#888;display:block;margin-bottom:3px}.meta-item span{font-size:14px;font-weight:600}table{width:100%;border-collapse:collapse;margin-top:12px}th{background:#f3f4f6;padding:8px 10px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.05em;border:1px solid #ddd}.alert{padding:12px;border-radius:6px;margin-top:16px;font-size:13px}.footer{margin-top:40px;padding-top:16px;border-top:1px solid #ddd;font-size:11px;color:#999}@media print{button{display:none}}</style></head><body>
  <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px"><div><h1>${param.icon} ${param.label}</h1><h2>Patient: Arundhati Sharma · ID: PT-001 · MedPulse Hospital</h2></div><div style="text-align:right;font-size:11px;color:#666">Printed: ${new Date().toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}</div></div>
  <div class="meta"><div class="meta-item"><label>Current Value</label><span>${param.current} ${param.unit}</span></div><div class="meta-item"><label>Status</label><span style="color:${statusColor}">${param.status}</span></div><div class="meta-item"><label>Reference Range</label><span>${param.ref}</span></div><div class="meta-item"><label>Attending Doctor</label><span>Dr. Rohan Mehta</span></div></div>
  <h3 style="font-size:13px;margin-bottom:8px">6-Month Trend</h3><table><tr>${trend}</tr></table>
  ${param.status!=="Normal"?`<div class="alert" style="background:${statusColor}18;border:1px solid ${statusColor}44;color:${statusColor}">⚠ Value outside normal range (${param.ref}). Consult your doctor.</div>`:""}
  <p style="margin-top:16px;font-size:12px;color:#555">${param.desc}</p>
  <div class="footer">MedPulse Healthcare · Confidential Medical Record · Doctor: Dr. Rohan Mehta · Cardiology</div>
  <br><button onclick="window.print()" style="padding:10px 20px;background:#4f8eff;color:white;border:none;border-radius:6px;cursor:pointer;font-size:13px">🖨 Print Report</button>
  </body></html>`);
  w.document.close();
  setTimeout(()=>w.print(),400);
}

function printAllReports() {
  const w = window.open("","_blank","width=900,height=700");
  const rows = HEALTH_PARAMS.map(p=>{
    const statusColor = p.status==="Normal"?"#059669":p.status==="Low"||p.status==="High"?"#dc2626":"#d97706";
    const trend = p.values.map((v,i)=>`${MONTHS_SHORT[i]}: ${v}`).join(" | ");
    return `<tr><td style="padding:10px;border:1px solid #ddd;font-weight:600">${p.icon} ${p.label}</td><td style="padding:10px;border:1px solid #ddd;text-align:center;font-weight:700;color:${statusColor}">${p.current} ${p.unit}</td><td style="padding:10px;border:1px solid #ddd;color:${statusColor};font-weight:600">${p.status}</td><td style="padding:10px;border:1px solid #ddd;font-size:11px;color:#666">${p.ref}</td><td style="padding:10px;border:1px solid #ddd;font-size:11px;color:#555">${trend}</td></tr>`;
  }).join("");
  w.document.write(`<!DOCTYPE html><html><head><title>Complete Health Report — Arundhati Sharma</title>
  <style>body{font-family:Arial,sans-serif;padding:32px;color:#111;max-width:900px;margin:auto}h1{font-size:22px}h2{font-size:14px;color:#555;font-weight:400;margin-bottom:24px}table{width:100%;border-collapse:collapse}th{background:#111827;color:#fff;padding:10px;text-align:left;font-size:11px;text-transform:uppercase;letter-spacing:.05em;border:1px solid #222}.footer{margin-top:40px;padding-top:16px;border-top:1px solid #ddd;font-size:11px;color:#999}@media print{button{display:none}}</style></head><body>
  <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:4px"><div><h1>📋 Complete Health Report</h1><h2>Patient: Arundhati Sharma · ID: PT-001 · MedPulse Hospital · Dr. Rohan Mehta</h2></div><div style="text-align:right;font-size:11px;color:#666">Generated: ${new Date().toLocaleDateString("en-IN",{day:"numeric",month:"long",year:"numeric"})}</div></div>
  <table><thead><tr><th>Parameter</th><th>Current Value</th><th>Status</th><th>Reference</th><th>6-Month Trend (Oct–Mar)</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="footer">MedPulse Healthcare Management System · This is a confidential medical document · For medical use only</div>
  <br><button onclick="window.print()" style="padding:10px 20px;background:#4f8eff;color:white;border:none;border-radius:6px;cursor:pointer;font-size:13px">🖨 Print All Reports</button>
  </body></html>`);
  w.document.close();
  setTimeout(()=>w.print(),400);
}

function PatientReports() {
  const [dailyData,    setDailyData]    = useState(INIT_DAILY);
  const [selParam,     setSelParam]     = useState(HEALTH_PARAMS[0]);
  const [activeTab,    setActiveTab]    = useState("trends");
  const [filterStatus, setFilterStatus] = useState("All");
  const [viewMode,     setViewMode]     = useState("daily");
  const [showAddForm,  setShowAddForm]  = useState(false);
  const [addDate,      setAddDate]      = useState("2024-03-14");
  const [addValue,     setAddValue]     = useState("");
  const [addParamId,   setAddParamId]   = useState(HEALTH_PARAMS[0].id);
  const [addToast,     setAddToast]     = useState(null);
  const [timeRange,    setTimeRange]    = useState("12m");
  const [logTimeRange, setLogTimeRange] = useState("12m");
  const toastRef2 = useRef();

  function showMsg(msg) {
    clearTimeout(toastRef2.current);
    setAddToast(msg);
    toastRef2.current = setTimeout(()=>setAddToast(null),2800);
  }

  /* Get entries for a given param id */
  function getEntries(id) {
    const d = dailyData[id] || [];
    return [...d].sort((a,b)=>a.date.localeCompare(b.date));
  }

  /* Compute live status from latest daily entry */
  function computeStatus(param, entries) {
    if (!entries.length) return param.status;
    const latest = entries[entries.length-1].v;
    if (latest < param.warnLow || latest > param.warnHigh) return "High";
    if (latest < param.normal[0]) return "Low";
    if (latest > param.normal[1]) return latest > param.warnHigh * 0.95 ? "Borderline" : "High";
    return "Normal";
  }

  /* Enrich params with live data */
  const enriched = HEALTH_PARAMS.map(p => {
    const entries = getEntries(p.id);
    const status = computeStatus(p, entries);
    const current = entries.length ? entries[entries.length-1].v : p.current;
    return { ...p, entries, status, current };
  });

  const SP = enriched.find(p=>p.id===selParam?.id) || enriched[0];
  const abnormal = enriched.filter(p=>p.status!=="Normal");
  const filtered = filterStatus==="All" ? enriched : enriched.filter(p=>p.status===filterStatus);

  function handleAddEntry() {
    if (!addValue || isNaN(parseFloat(addValue))) { showMsg("Enter a valid numeric value"); return; }
    const p = HEALTH_PARAMS.find(x=>x.id===addParamId);
    const v = parseFloat(parseFloat(addValue).toFixed(p.step < 1 ? 2 : 0));
    // Check for duplicate date
    const existing = dailyData[addParamId] || [];
    const deduped = existing.filter(e=>e.date!==addDate);
    setDailyData(d=>({ ...d, [addParamId]:[...deduped,{date:addDate,v}] }));
    showMsg(`✅ ${p.label} — ${v} ${p.unit} logged for ${addDate}`);
    setAddValue("");
    if (selParam?.id !== addParamId) setSelParam(HEALTH_PARAMS.find(x=>x.id===addParamId));
  }

  function deleteEntry(paramId, date) {
    setDailyData(d=>({ ...d, [paramId]:(d[paramId]||[]).filter(e=>e.date!==date) }));
    showMsg("Entry deleted");
  }

  /* Monthly aggregates from daily data */
  function getMonthlyEntries(id) {
    const raw = getEntries(id);
    const buckets = {};
    raw.forEach(e => {
      const m = e.date.slice(0,7); // YYYY-MM
      if (!buckets[m]) buckets[m] = [];
      buckets[m].push(e.v);
    });
    return Object.entries(buckets).map(([m,vals])=>({
      date: m,
      v: parseFloat((vals.reduce((a,b)=>a+b,0)/vals.length).toFixed(2)),
    }));
  }

  const chartEntries = viewMode==="daily" ? SP.entries : getMonthlyEntries(SP.id);

  return (
    <div>
      {/* Header */}
      <div style={{ display:"flex",alignItems:"flex-start",justifyContent:"space-between",marginBottom:18 }}>
        <div>
          <div className="section-heading" style={{ marginBottom:2 }}>Medical Reports & Health Analytics</div>
          <div style={{ fontSize:11,color:"var(--t3)" }}>
            {enriched.length} parameters · {abnormal.length} outside range · Last entry: {new Date().toLocaleDateString("en-IN")}
          </div>
        </div>
        <div style={{ display:"flex",gap:8 }}>
          <button className="btn btn-pat btn-sm" onClick={()=>setShowAddForm(v=>!v)}>
            {showAddForm?"✕ Cancel":"+ Log Today's Reading"}
          </button>
          <button className="btn btn-outline btn-sm" onClick={printAllReports}>🖨 Print All</button>
        </div>
      </div>

      {/* ── Add Entry Form ── */}
      {showAddForm && (
        <div className="card" style={{ marginBottom:18,borderColor:"rgba(255,112,67,.3)" }}>
          <div style={{ fontSize:13,fontWeight:700,color:"var(--pat)",marginBottom:14 }}>📝 Log a Daily Health Reading</div>
          <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr auto",gap:12,alignItems:"flex-end" }}>
            <div>
              <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>Parameter</label>
              <select className="fi" value={addParamId} onChange={e=>{ setAddParamId(e.target.value); setAddValue(""); }}>
                {HEALTH_PARAMS.map(p=><option key={p.id} value={p.id}>{p.icon} {p.label}</option>)}
              </select>
            </div>
            <div>
              <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>Date</label>
              <input className="fi" type="date" value={addDate} onChange={e=>setAddDate(e.target.value)} max={new Date().toISOString().slice(0,10)}/>
            </div>
            <div>
              <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>
                Value ({HEALTH_PARAMS.find(p=>p.id===addParamId)?.unit})
              </label>
              <input className="fi" type="number"
                step={HEALTH_PARAMS.find(p=>p.id===addParamId)?.step||1}
                min={HEALTH_PARAMS.find(p=>p.id===addParamId)?.min}
                max={HEALTH_PARAMS.find(p=>p.id===addParamId)?.max}
                value={addValue} onChange={e=>setAddValue(e.target.value)}
                placeholder={`e.g. ${HEALTH_PARAMS.find(p=>p.id===addParamId)?.current}`}/>
            </div>
            <button className="btn btn-pat btn-sm" style={{ marginBottom:1 }} onClick={handleAddEntry}>Log Entry ✓</button>
          </div>
          {(() => {
            const p = HEALTH_PARAMS.find(x=>x.id===addParamId);
            return <div style={{ fontSize:10.5,color:"var(--t3)",marginTop:10 }}>Normal range: {p?.ref} · Min: {p?.min} · Max: {p?.max}</div>;
          })()}
        </div>
      )}

      {/* Alert banner */}
      {abnormal.length>0 && (
        <div style={{ background:"rgba(255,90,90,.07)",border:"1px solid rgba(255,90,90,.2)",borderRadius:"var(--rs)",padding:"10px 16px",marginBottom:16,display:"flex",alignItems:"center",gap:10,fontSize:12 }}>
          <span style={{ fontSize:16 }}>⚠️</span>
          <span style={{ color:"var(--danger)",fontWeight:600 }}>{abnormal.length} parameter{abnormal.length>1?"s":""} need attention:</span>
          <span style={{ color:"var(--t2)" }}>{abnormal.map(p=>`${p.icon} ${p.label}`).join(" · ")}</span>
        </div>
      )}

      {/* Tabs */}
      <div className="tabs" style={{ marginBottom:18 }}>
        {[["trends","📊 Trends & Charts"],["log","📅 Daily Log"],["files","📋 Reports"]].map(([k,lbl])=>(
          <div key={k} className={`tab ${activeTab===k?"active":""}`}
            style={activeTab===k?{color:"var(--pat)",borderBottomColor:"var(--pat)"}:{}}
            onClick={()=>setActiveTab(k)}>{lbl}</div>
        ))}
      </div>

      {/* ════════════ TRENDS TAB ════════════ */}
      {activeTab==="trends" && (
        <div>
          {/* Summary cards — 4 per row */}
          <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:20 }}>
            {enriched.map(p=>{
              const entries = p.entries;
              const latest = entries.length ? entries[entries.length-1].v : p.current;
              const prev   = entries.length>1 ? entries[entries.length-2].v : latest;
              const delta  = latest - prev;
              const isSel  = SP.id===p.id;
              return (
                <div key={p.id} onClick={()=>setSelParam(p)}
                  style={{ background:isSel?p.colorDim:"var(--s1)", border:`1.5px solid ${isSel?p.color:"var(--bd)"}`, borderRadius:"var(--r)", padding:"11px 12px", cursor:"pointer", transition:"all .2s" }}>
                  <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:5 }}>
                    <span style={{ fontSize:17 }}>{p.icon}</span>
                    <span className={`badge ${p.status==="Normal"?"b-green":p.status==="Low"||p.status==="High"?"b-red":"b-yellow"}`} style={{ fontSize:9 }}>{p.status}</span>
                  </div>
                  <div style={{ fontSize:9.5,color:"var(--t3)",marginBottom:2 }}>{p.label}</div>
                  <div style={{ fontSize:20,fontWeight:800,color:p.color,lineHeight:1 }}>{latest.toFixed(p.step<1?1:0)}</div>
                  <div style={{ fontSize:9,color:"var(--t3)",marginBottom:5 }}>{p.unit}</div>
                  <Sparkline values={entries.length>1?entries.map(e=>e.v):p.values} color={p.color} />
                  <div style={{ fontSize:9,color:delta>=0?"var(--green)":"var(--danger)",marginTop:3 }}>
                    {delta>=0?"▲":"▼"} {Math.abs(delta).toFixed(p.step<1?2:1)} vs prev
                  </div>
                </div>
              );
            })}
          </div>

          {/* Detail panel */}
          <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr",gap:16,marginBottom:18 }}>
            <div className="card">
              <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14 }}>
                <div>
                  <div style={{ fontSize:14,fontWeight:700 }}>{SP.icon} {SP.label}</div>
                  <div style={{ fontSize:10,color:"var(--t3)",marginTop:2 }}>
                    {SP.entries.length} data points · Latest: {SP.entries.length?SP.entries[SP.entries.length-1].date:"—"}
                  </div>
                </div>
                <div style={{ display:"flex",gap:7,alignItems:"center",flexWrap:"wrap" }}>
                  {/* Time range selector */}
                  <div style={{ display:"flex",background:"var(--s2)",borderRadius:"var(--rs)",border:"1px solid var(--bd)",overflow:"hidden" }}>
                    {[["1m","1M"],["3m","3M"],["6m","6M"],["12m","1Y"]].map(([val,lbl])=>(
                      <div key={val} onClick={()=>setTimeRange(val)}
                        style={{ padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer",
                          background:timeRange===val?"var(--pat)":"transparent",
                          color:timeRange===val?"#1a0500":"var(--t2)",transition:"all .15s" }}>
                        {lbl}
                      </div>
                    ))}
                  </div>
                  <div style={{ display:"flex",background:"var(--s2)",borderRadius:"var(--rs)",border:"1px solid var(--bd)",overflow:"hidden" }}>
                    {["daily","monthly"].map(m=>(
                      <div key={m} onClick={()=>setViewMode(m)}
                        style={{ padding:"4px 10px",fontSize:10.5,fontWeight:600,cursor:"pointer",background:viewMode===m?"var(--s4)":"transparent",color:viewMode===m?"var(--tx)":"var(--t2)",textTransform:"capitalize",transition:"all .15s" }}>
                        {m}
                      </div>
                    ))}
                  </div>
                  <span className={`badge ${SP.status==="Normal"?"b-green":SP.status==="Low"||SP.status==="High"?"b-red":"b-yellow"}`}>{SP.status}</span>
                  <button className="btn btn-outline btn-xs" onClick={()=>printParam(SP)}>🖨</button>
                </div>
              </div>

              <TrendChart entries={chartEntries.length>=2?chartEntries:SP.entries}
                color={SP.color} normal={SP.normal} warnHigh={SP.warnHigh} warnLow={SP.warnLow}
                height={150} width={460} timeRange={timeRange}/>

              <div style={{ display:"flex",gap:14,marginTop:10,fontSize:10,color:"var(--t3)" }}>
                <span style={{ display:"flex",alignItems:"center",gap:4 }}><span style={{ width:16,height:2,background:SP.color,borderRadius:1,display:"inline-block" }}/> Measured</span>
                <span style={{ display:"flex",alignItems:"center",gap:4 }}><span style={{ width:16,height:1,background:SP.color,opacity:.5,borderBottom:"1px dashed",display:"inline-block" }}/> Normal range</span>
                <span style={{ color:"var(--t3)" }}>Shaded = normal zone</span>
              </div>

              {SP.status!=="Normal" && (
                <div style={{ background:`${SP.color}18`,border:`1px solid ${SP.color}44`,borderRadius:"var(--rs)",padding:"8px 12px",marginTop:12,fontSize:11,color:SP.color }}>
                  ⚠ Current {SP.current} {SP.unit} is {SP.status.toLowerCase()} · Normal: {SP.ref}
                </div>
              )}
            </div>

            <div className="card">
              <div style={{ textAlign:"center",marginBottom:14 }}>
                <Gauge value={SP.current} min={SP.warnLow} max={SP.warnHigh} color={SP.color} size={110}/>
                <div style={{ fontSize:26,fontWeight:800,color:SP.color,marginTop:-6,lineHeight:1 }}>{SP.current}</div>
                <div style={{ fontSize:11,color:"var(--t3)",marginTop:2 }}>{SP.unit}</div>
              </div>
              {/* Time-range stats */}
              {(() => {
                const now = new Date("2024-03-14");
                const cutoff = new Date(now);
                if      (timeRange==="1m") cutoff.setMonth(cutoff.getMonth()-1);
                else if (timeRange==="3m") cutoff.setMonth(cutoff.getMonth()-3);
                else if (timeRange==="6m") cutoff.setMonth(cutoff.getMonth()-6);
                else                      cutoff.setFullYear(cutoff.getFullYear()-1);
                const rangeEntries = SP.entries.filter(e=>(e.date||"")>=cutoff.toISOString().slice(0,10));
                const rLen = rangeEntries.length;
                return (
                  <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginBottom:12 }}>
                    {[
                      ["Min ("+timeRange+")",  rLen ? Math.min(...rangeEntries.map(e=>e.v)).toFixed(SP.step<1?1:0) : "—"],
                      ["Max ("+timeRange+")",  rLen ? Math.max(...rangeEntries.map(e=>e.v)).toFixed(SP.step<1?1:0) : "—"],
                      ["Avg ("+timeRange+")",  rLen ? (rangeEntries.reduce((a,b)=>a+b.v,0)/rLen).toFixed(SP.step<1?1:0) : "—"],
                      ["Ref",                  SP.ref],
                    ].map(([k,v])=>(
                      <div key={k} style={{ background:"var(--s2)",borderRadius:"var(--rs)",padding:"8px 10px" }}>
                        <div style={{ fontSize:9,color:"var(--t3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:2 }}>{k}</div>
                        <div style={{ fontSize:11.5,fontWeight:700 }}>{v}</div>
                      </div>
                    ))}
                  </div>
                );
              })()}
              <div style={{ fontSize:11.5,color:"var(--t2)",lineHeight:1.6,marginBottom:12 }}>{SP.desc}</div>
              <div style={{ display:"flex",gap:7 }}>
                <button className="btn btn-outline btn-sm" style={{ flex:1,justifyContent:"center" }} onClick={()=>printParam(SP)}>🖨 Print</button>
                <button className="btn btn-pat btn-sm" style={{ flex:1,justifyContent:"center" }} onClick={()=>{ setAddParamId(SP.id); setShowAddForm(true); setActiveTab("trends"); }}>+ Log</button>
              </div>
            </div>
          </div>

          {/* Summary table */}
          <div className="card">
            <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14 }}>
              <span style={{ fontSize:13,fontWeight:600 }}>All Parameters Overview</span>
              <div style={{ display:"flex",gap:7 }}>
                {["All","Normal","High","Low","Borderline"].map(f=>(
                  <span key={f} className={`badge ${filterStatus===f?"b-blue":"b-gray"}`}
                    style={{ cursor:"pointer",padding:"3px 9px" }} onClick={()=>setFilterStatus(f)}>{f}</span>
                ))}
              </div>
            </div>
            <div style={{ overflowX:"auto" }}>
              <table>
                <thead><tr><th>Parameter</th><th>Latest</th><th>Reference</th><th>Status</th><th style={{ minWidth:120 }}>Trend</th><th>Entries</th><th>Δ Change</th><th style={{ textAlign:"center" }}>Actions</th></tr></thead>
                <tbody>
                  {filtered.map(p=>{
                    const ents = p.entries;
                    const latest = ents.length ? ents[ents.length-1].v : p.current;
                    const prev   = ents.length>1 ? ents[ents.length-2].v : latest;
                    const delta  = latest - prev;
                    const isSel  = SP.id===p.id;
                    return (
                      <tr key={p.id} style={{ background:isSel?"var(--s2)":"transparent",cursor:"pointer" }} onClick={()=>setSelParam(p)}>
                        <td><div style={{ display:"flex",alignItems:"center",gap:7 }}><span style={{ fontSize:15 }}>{p.icon}</span><span style={{ color:"var(--tx)",fontWeight:600,fontSize:12 }}>{p.label}</span></div></td>
                        <td><span style={{ fontWeight:800,color:p.color,fontSize:13 }}>{latest.toFixed(p.step<1?1:0)}</span><span style={{ fontSize:10,color:"var(--t3)",marginLeft:3 }}>{p.unit}</span></td>
                        <td style={{ fontSize:11,color:"var(--t3)" }}>{p.ref}</td>
                        <td><span className={`badge ${p.status==="Normal"?"b-green":p.status==="Low"||p.status==="High"?"b-red":"b-yellow"}`}>{p.status}</span></td>
                        <td><Sparkline values={ents.length>1?ents.map(e=>e.v):p.values} color={p.color} width={110} height={24}/></td>
                        <td style={{ fontSize:11,color:"var(--t3)" }}>{ents.length}</td>
                        <td><span style={{ fontSize:11,fontWeight:600,color:delta>=0?"var(--green)":"var(--danger)" }}>{delta>=0?"▲":"▼"} {Math.abs(delta).toFixed(p.step<1?2:1)}</span></td>
                        <td style={{ textAlign:"center" }}>
                          <div style={{ display:"flex",gap:5,justifyContent:"center" }}>
                            <button className="btn btn-outline btn-xs" onClick={e=>{e.stopPropagation();printParam(p);}}>🖨</button>
                            <button className="btn btn-outline btn-xs" style={{ color:"var(--pat)" }} onClick={e=>{e.stopPropagation();setAddParamId(p.id);setShowAddForm(true);setActiveTab("trends");}}>+ Log</button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* ════════════ DAILY LOG TAB ════════════ */}
      {activeTab==="log" && (
        <div>
          <div style={{ display:"grid",gridTemplateColumns:"200px 1fr",gap:16 }}>
            {/* Param selector */}
            <div>
              <div style={{ fontSize:11,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:10 }}>Select Parameter</div>
              {enriched.map(p=>(
                <div key={p.id} onClick={()=>setSelParam(p)}
                  style={{ display:"flex",alignItems:"center",gap:9,padding:"8px 10px",borderRadius:"var(--rs)",cursor:"pointer",border:`1px solid ${SP.id===p.id?p.color:"var(--bd)"}`,background:SP.id===p.id?p.colorDim:"var(--s1)",marginBottom:5,transition:"all .15s" }}>
                  <span style={{ fontSize:16 }}>{p.icon}</span>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:12,fontWeight:600,color:"var(--tx)" }}>{p.label}</div>
                    <div style={{ fontSize:10,color:"var(--t3)" }}>{p.entries.length} entries</div>
                  </div>
                  <span className={`badge ${p.status==="Normal"?"b-green":p.status==="Low"||p.status==="High"?"b-red":"b-yellow"}`} style={{ fontSize:9 }}>{p.status}</span>
                </div>
              ))}
            </div>

            {/* Log entries */}
            <div>
              <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14 }}>
                <div style={{ fontSize:14,fontWeight:700 }}>{SP.icon} {SP.label} — Daily Log</div>
                <button className="btn btn-pat btn-sm" onClick={()=>setShowAddForm(true)}>+ Add Entry</button>
              </div>

              {/* Quick add inline */}
              <div className="card" style={{ marginBottom:14,borderColor:"rgba(255,112,67,.25)" }}>
                <div style={{ fontSize:11,fontWeight:700,color:"var(--pat)",marginBottom:10 }}>Log New Reading</div>
                <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr auto",gap:10 }}>
                  <div>
                    <label style={{ display:"block",fontSize:9.5,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:5 }}>Date</label>
                    <input className="fi" type="date" value={addDate} onChange={e=>setAddDate(e.target.value)} max={new Date().toISOString().slice(0,10)}/>
                  </div>
                  <div>
                    <label style={{ display:"block",fontSize:9.5,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:5 }}>Value ({SP.unit})</label>
                    <input className="fi" type="number" step={SP.step} min={SP.min} max={SP.max}
                      value={addValue} onChange={e=>setAddValue(e.target.value)}
                      placeholder={`Normal: ${SP.normal[0]}–${SP.normal[1]}`}
                      onKeyDown={e=>{if(e.key==="Enter"){setAddParamId(SP.id);handleAddEntry();}}}/>
                  </div>
                  <button className="btn btn-pat btn-sm" style={{ alignSelf:"flex-end" }}
                    onClick={()=>{ setAddParamId(SP.id); handleAddEntry(); }}>Log ✓</button>
                </div>
                <div style={{ fontSize:10,color:"var(--t3)",marginTop:6 }}>Ref: {SP.ref} · Press Enter to save quickly</div>
              </div>

              {/* Chart of entries */}
              {SP.entries.length >= 2 && (
                <div className="card" style={{ marginBottom:14 }}>
                  <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12 }}>
                    <div style={{ fontSize:12,fontWeight:600 }}>Trend for {SP.icon} {SP.label}</div>
                    <div style={{ display:"flex",background:"var(--s2)",borderRadius:"var(--rs)",border:"1px solid var(--bd)",overflow:"hidden" }}>
                      {[["1m","1M"],["3m","3M"],["6m","6M"],["12m","1Y"]].map(([v,l])=>(
                        <div key={v} onClick={()=>setLogTimeRange(v)}
                          style={{ padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer",
                            background:logTimeRange===v?"var(--pat)":"transparent",
                            color:logTimeRange===v?"#1a0500":"var(--t2)",transition:"all .15s" }}>{l}</div>
                      ))}
                    </div>
                  </div>
                  <TrendChart entries={SP.entries} color={SP.color} normal={SP.normal} warnHigh={SP.warnHigh} warnLow={SP.warnLow} height={130} width={500} timeRange={logTimeRange}/>
                </div>
              )}

              {/* Entries table */}
              <div className="card">
                <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:12 }}>
                  <span style={{ fontSize:12,fontWeight:600 }}>All Entries ({SP.entries.length})</span>
                  <span style={{ fontSize:11,color:"var(--t3)" }}>Sorted by date ↓</span>
                </div>
                {SP.entries.length===0 ? (
                  <div className="empty-state" style={{ padding:"24px 0" }}><div className="empty-icon">📅</div><div>No entries yet. Log the first reading above.</div></div>
                ) : (
                  <div style={{ overflowX:"auto" }}>
                    <table>
                      <thead><tr><th>#</th><th>Date</th><th>Value</th><th>Status</th><th>vs Normal</th><th style={{ textAlign:"center" }}>Delete</th></tr></thead>
                      <tbody>
                        {[...SP.entries].reverse().map((e,i)=>{
                          const isHigh = e.v > SP.normal[1];
                          const isLow  = e.v < SP.normal[0];
                          const isDanger = e.v > SP.warnHigh || e.v < SP.warnLow;
                          const entrySt = isLow?"Low":isHigh?(isDanger?"High":"Borderline"):"Normal";
                          const diff = e.v - (SP.normal[0]+SP.normal[1])/2;
                          return (
                            <tr key={e.date}>
                              <td style={{ color:"var(--t3)",fontSize:10.5 }}>{SP.entries.length-i}</td>
                              <td className="mono" style={{ fontSize:12 }}>{e.date}</td>
                              <td><span style={{ fontWeight:800,color:SP.color,fontSize:13 }}>{e.v}</span><span style={{ fontSize:10,color:"var(--t3)",marginLeft:3 }}>{SP.unit}</span></td>
                              <td><span className={`badge ${entrySt==="Normal"?"b-green":entrySt==="Low"||entrySt==="High"?"b-red":"b-yellow"}`}>{entrySt}</span></td>
                              <td style={{ fontSize:11,color:diff>0?"var(--danger)":diff<0?"var(--admin)":"var(--green)" }}>
                                {diff>0?`+${diff.toFixed(SP.step<1?1:0)}`:diff.toFixed(SP.step<1?1:0)} {SP.unit}
                              </td>
                              <td style={{ textAlign:"center" }}>
                                <button className="btn btn-outline btn-xs" style={{ color:"var(--danger)",borderColor:"rgba(255,90,90,.2)" }}
                                  onClick={()=>deleteEntry(SP.id,e.date)}>✕</button>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ════════════ FILES TAB ════════════ */}
      {activeTab==="files" && (
        <div>
          <div style={{ display:"flex",gap:10,flexWrap:"wrap",marginBottom:16 }}>
            {["All","Normal","Review","Abnormal"].map(f=>(
              <span key={f} className={`badge ${filterStatus===f?"b-blue":"b-gray"}`}
                style={{ cursor:"pointer",padding:"4px 11px" }} onClick={()=>setFilterStatus(f)}>{f}</span>
            ))}
          </div>
          {MY_REPORTS.filter(r=>filterStatus==="All"||r.status===filterStatus).map((r,i)=>(
            <div className="rep-card" key={i} style={{ marginBottom:10 }}>
              <div className="rep-icon" style={{ background:"var(--pdim)" }}>{r.icon}</div>
              <div style={{ flex:1 }}><div style={{ fontSize:13,fontWeight:600,marginBottom:2 }}>{r.name}</div><div style={{ fontSize:11,color:"var(--t2)" }}>{r.date} · {r.doctor} · {r.type}</div></div>
              {statusBadge(r.status)}
              <div style={{ display:"flex",gap:6,marginLeft:8 }}>
                <button className="btn btn-outline btn-xs" onClick={()=>{ const p=enriched.find(hp=>r.name.toLowerCase().includes(hp.label.toLowerCase().split(" ")[0]))||enriched[0]; printParam({...p,label:r.name,status:r.status}); }}>🖨</button>
                <button className="btn btn-outline btn-xs">📥</button>
              </div>
            </div>
          ))}
          {MY_REPORTS.filter(r=>filterStatus==="All"||r.status===filterStatus).length===0 && (
            <div className="empty-state"><div className="empty-icon">📋</div><div>No reports match this filter</div></div>
          )}
        </div>
      )}

      {/* Toast */}
      {addToast && <div className="toast" style={{ borderLeftColor:"var(--pat)" }}><span>{addToast}</span></div>}
    </div>
  );
}


const URGENCY_CONFIG = {
  normal:   { label:"Normal",    icon:"🟢", desc:"Routine check-up or follow-up. Appointment within 3–7 days.", color:"var(--doc)",    dim:"var(--ddim)",   border:"rgba(0,212,168,.3)",   badgeCls:"b-green"  },
  medium:   { label:"Medium",    icon:"🟡", desc:"Non-urgent issue needing attention within 1–2 days.",         color:"var(--warn)",   dim:"rgba(255,179,71,.13)", border:"rgba(255,179,71,.3)", badgeCls:"b-yellow" },
  critical: { label:"Critical",  icon:"🔴", desc:"Urgent medical concern. Priority slot + Emergency Request No. issued.", color:"var(--danger)", dim:"rgba(255,90,90,.13)",  border:"rgba(255,90,90,.3)",  badgeCls:"b-red"    },
};

function genReqNo() {
  return "EMR-" + String(Math.floor(10000 + Math.random() * 90000));
}

function BookAppointment({ appointments=[], setAppointments, patientName="Arundhati Sharma", ptId="PT-001" }) {
  const [step,     setStep]     = useState(1);
  const [urgency,  setUrgency]  = useState(null);
  const [selDoc,   setSelDoc]   = useState(null);
  const [selDate,  setSelDate]  = useState(null);
  const [selSlot,  setSelSlot]  = useState(null);
  const [reason,   setReason]   = useState("");
  const [search,   setSearch]   = useState("");
  const [specFilt, setSpecFilt] = useState("All");
  const [done,     setDone]     = useState(false);
  const [bookedRef, setBookedRef] = useState(null);
  const [reqNo]                 = useState(genReqNo);

  function reset() { setDone(false); setStep(1); setUrgency(null); setSelDoc(null); setSelDate(null); setSelSlot(null); setReason(""); setSearch(""); setSpecFilt("All"); }

  function confirmBooking() {
    const ref = "APT-" + String(Date.now()).slice(-6);
    const newAppt = {
      id:      ref,
      ref,
      patient: patientName,
      ptId,
      doctor:  selDoc.doc,
      spec:    selDoc.spec,
      date:    selDate.date,
      time:    selSlot,
      type:    urgency==="critical"?"Emergency":urgency==="medium"?"Urgent":"Follow-up",
      urgency,
      reason:  reason.trim(),
      room:    selDoc.spec + "-" + Math.floor(Math.random()*5+1),
      status:  "Scheduled",
      reqNo:   urgency==="critical" ? reqNo : undefined,
      bookedAt: new Date().toISOString().slice(0,10),
    };
    if (setAppointments) setAppointments(prev => [...prev, newAppt]);
    setBookedRef(ref);
    setDone(true);
  }

  const specs = ["All", ...new Set(AVAIL_SLOTS.map(d => d.spec))];
  const filteredDocs = AVAIL_SLOTS.filter(d => {
    const q = search.toLowerCase();
    return (specFilt === "All" || d.spec === specFilt) && (!q || d.doc.toLowerCase().includes(q) || d.spec.toLowerCase().includes(q));
  });

  const UC = urgency ? URGENCY_CONFIG[urgency] : null;
  const STEPS = ["Urgency","Choose Doctor","Pick Date & Time","Details & Confirm"];

  if (done) {
    const isCrit = urgency === "critical";
    return (
      <div style={{ textAlign:"center", padding:"48px 20px" }}>
        <div style={{ fontSize:60, marginBottom:16 }}>{isCrit ? "🚨" : "🎉"}</div>
        <div style={{ fontSize:24, fontWeight:700, marginBottom:8 }}>
          {isCrit ? "Emergency Request Submitted!" : "Appointment Confirmed!"}
        </div>
        <div style={{ fontSize:13, color:"var(--t2)", marginBottom:20 }}>
          Booked with <strong style={{ color:"var(--pat)" }}>{selDoc?.doc}</strong> ({selDoc?.spec})<br />
          on <strong>{selDate?.date}</strong> at <strong>{selSlot}</strong>
        </div>

        <div style={{ display:"flex", gap:14, justifyContent:"center", flexWrap:"wrap", marginBottom:28 }}>
          <div style={{ background:"var(--pdim)", border:"1px solid rgba(255,112,67,.25)", borderRadius:"var(--rs)", padding:"14px 22px", minWidth:160 }}>
            <div style={{ fontSize:10, color:"var(--t3)", marginBottom:4, textTransform:"uppercase", letterSpacing:".07em" }}>Booking Reference</div>
            <div className="mono" style={{ fontWeight:700, color:"var(--pat)", fontSize:17 }}>{bookedRef}</div>
          </div>

          {isCrit && (
            <div style={{ background:"rgba(255,90,90,.12)", border:"1px solid rgba(255,90,90,.3)", borderRadius:"var(--rs)", padding:"14px 22px", minWidth:160 }}>
              <div style={{ fontSize:10, color:"var(--t3)", marginBottom:4, textTransform:"uppercase", letterSpacing:".07em" }}>Emergency Request No.</div>
              <div className="mono" style={{ fontWeight:700, color:"var(--danger)", fontSize:17 }}>{reqNo}</div>
              <div style={{ fontSize:10, color:"var(--t3)", marginTop:4 }}>Show this at reception</div>
            </div>
          )}

          <div style={{ background:"var(--s2)", border:"1px solid var(--bd)", borderRadius:"var(--rs)", padding:"14px 22px", minWidth:160 }}>
            <div style={{ fontSize:10, color:"var(--t3)", marginBottom:4, textTransform:"uppercase", letterSpacing:".07em" }}>Priority Level</div>
            <div style={{ fontWeight:700, color:UC?.color, fontSize:15 }}>{UC?.icon} {UC?.label}</div>
          </div>
        </div>

        {isCrit && (
          <div style={{ background:"rgba(255,90,90,.07)", border:"1px solid rgba(255,90,90,.2)", borderRadius:"var(--rs)", padding:"12px 18px", marginBottom:22, fontSize:12, color:"var(--danger)", maxWidth:440, margin:"0 auto 22px", lineHeight:1.7 }}>
            ⚠ This is an emergency booking. Hospital staff have been alerted. Please arrive at least <strong>30 minutes early</strong> and show your Emergency Request No. <strong>{reqNo}</strong> at the Emergency desk.
          </div>
        )}

        <div style={{ display:"flex", gap:10, justifyContent:"center" }}>
          <button className="btn btn-pat" onClick={reset}>Book Another →</button>
          <button className="btn btn-outline" onClick={()=>{}}>📥 Save Confirmation</button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="section-heading" style={{ marginBottom:4 }}>Book Appointment</div>
      <div style={{ fontSize:11, color:"var(--t3)", marginBottom:22 }}>Step {step} of {STEPS.length} — {STEPS[step-1]}</div>

      {/* Step bar */}
      <div style={{ display:"flex", alignItems:"center", marginBottom:28 }}>
        {STEPS.map((lbl,i) => {
          const n=i+1; const isActive=n===step; const isDone=n<step;
          return (
            <div key={n} style={{ display:"flex", alignItems:"center", flex: i<STEPS.length-1 ? 1 : "none" }}>
              <div style={{ display:"flex", alignItems:"center", gap:7, flexShrink:0 }}>
                <div style={{ width:26,height:26,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:700,flexShrink:0, background:isDone?"var(--pat)":isActive?"var(--pdim)":"var(--s3)", color:isDone?"#1a0500":isActive?"var(--pat)":"var(--t3)", border:isActive?"2px solid var(--pat)":isDone?"none":"1px solid var(--bd)" }}>
                  {isDone ? "✓" : n}
                </div>
                <span style={{ fontSize:11, fontWeight:600, color:isActive?"var(--pat)":isDone?"var(--t2)":"var(--t3)", whiteSpace:"nowrap" }}>{lbl}</span>
              </div>
              {i<STEPS.length-1 && <div style={{ flex:1,height:1,background:isDone?"var(--pat)":"var(--bd)",margin:"0 8px",minWidth:12 }} />}
            </div>
          );
        })}
      </div>

      {/* ── Step 1: Urgency ── */}
      {step===1 && (
        <div>
          <div style={{ fontSize:13, color:"var(--t2)", marginBottom:18 }}>How urgent is your appointment need?</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:14, marginBottom:24 }}>
            {Object.entries(URGENCY_CONFIG).map(([key, cfg]) => (
              <div key={key} onClick={()=>setUrgency(key)}
                style={{ background:urgency===key ? cfg.dim : "var(--s1)", border:`1.5px solid ${urgency===key ? cfg.border : "var(--bd)"}`, borderRadius:"var(--r)", padding:"20px 16px", cursor:"pointer", transition:"all .2s", textAlign:"center" }}>
                <div style={{ fontSize:32, marginBottom:10 }}>{cfg.icon}</div>
                <div style={{ fontSize:14, fontWeight:700, color: urgency===key ? cfg.color : "var(--tx)", marginBottom:6 }}>{cfg.label}</div>
                <div style={{ fontSize:11, color:"var(--t2)", lineHeight:1.5 }}>{cfg.desc}</div>
                {urgency===key && <div style={{ marginTop:10 }}><span className={`badge ${cfg.badgeCls}`}>Selected</span></div>}
              </div>
            ))}
          </div>
          {urgency==="critical" && (
            <div style={{ background:"rgba(255,90,90,.07)", border:"1px solid rgba(255,90,90,.2)", borderRadius:"var(--rs)", padding:"12px 16px", marginBottom:18, fontSize:12, color:"var(--danger)", lineHeight:1.6 }}>
              🚨 <strong>Critical appointment</strong> — an Emergency Request Number will be generated and hospital staff will be notified immediately upon booking.
            </div>
          )}
          <div style={{ display:"flex", justifyContent:"flex-end" }}>
            <button className="btn btn-pat" disabled={!urgency} style={!urgency?{opacity:.4}:{}} onClick={()=>setStep(2)}>Choose Doctor →</button>
          </div>
        </div>
      )}

      {/* ── Step 2: Choose Doctor ── */}
      {step===2 && (
        <div>
          <div style={{ display:"flex", gap:10, marginBottom:16, flexWrap:"wrap", alignItems:"center" }}>
            <div style={{ flex:1,minWidth:180,display:"flex",alignItems:"center",gap:8,background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:"var(--rs)",padding:"7px 12px" }}>
              <span style={{ fontSize:14,color:"var(--t3)" }}>🔍</span>
              <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search doctor or specialty…"
                style={{ background:"none",border:"none",outline:"none",color:"var(--tx)",fontSize:12.5,fontFamily:"var(--ff)",width:"100%" }} />
              {search && <span onClick={()=>setSearch("")} style={{ cursor:"pointer",color:"var(--t3)",fontSize:14 }}>✕</span>}
            </div>
            <select value={specFilt} onChange={e=>setSpecFilt(e.target.value)}
              style={{ background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:"var(--rs)",padding:"7px 12px",color:"var(--tx)",fontSize:12.5,fontFamily:"var(--ff)",outline:"none",cursor:"pointer" }}>
              {specs.map(s=><option key={s}>{s}</option>)}
            </select>
            <div style={{ display:"flex",alignItems:"center",gap:6,flexShrink:0 }}>
              <span style={{ fontSize:10,color:"var(--t3)" }}>Priority:</span>
              <span className={`badge ${UC.badgeCls}`}>{UC.icon} {UC.label}</span>
            </div>
          </div>

          <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:12, marginBottom:18 }}>
            {filteredDocs.map((d,i) => {
              const totalSlots = d.dates.reduce((a,dt)=>a+dt.slots.length,0);
              const isSelected = selDoc?.doc===d.doc;
              return (
                <div key={i} onClick={()=>{ setSelDoc(d); setSelDate(null); setSelSlot(null); }}
                  style={{ background:isSelected?"var(--pdim)":"var(--s1)", border:`1.5px solid ${isSelected?"rgba(255,112,67,.4)":"var(--bd)"}`, borderRadius:"var(--r)", padding:16, cursor:"pointer", transition:"all .2s" }}>
                  <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12 }}>
                    <div style={{ width:44,height:44,borderRadius:"50%",background:isSelected?"rgba(255,112,67,.2)":"var(--s3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:isSelected?"var(--pat)":"var(--t2)",flexShrink:0 }}>{d.avatar}</div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13,fontWeight:700,marginBottom:2,color:isSelected?"var(--tx)":"var(--tx)" }}>{d.doc}</div>
                      <div style={{ fontSize:11,color:"var(--t2)" }}>{d.spec}</div>
                    </div>
                    {isSelected && <span style={{ fontSize:18 }}>✓</span>}
                  </div>
                  <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:6 }}>
                    {[["⭐",d.rating],["🕐",`${totalSlots} slots`],["💰",d.fee]].map(([ic,val])=>(
                      <div key={ic} style={{ background:"var(--s2)",borderRadius:5,padding:"5px 7px",textAlign:"center" }}>
                        <div style={{ fontSize:13 }}>{ic}</div>
                        <div style={{ fontSize:10.5,fontWeight:600,color:"var(--t2)",marginTop:1 }}>{val}</div>
                      </div>
                    ))}
                  </div>
                  <div style={{ marginTop:8,fontSize:10,color:"var(--t3)" }}>Exp: {d.exp} · {d.dates.length} available dates</div>
                </div>
              );
            })}
          </div>

          {filteredDocs.length===0 && <div className="empty-state"><div className="empty-icon">🔍</div><div>No doctors match your search</div></div>}

          <div style={{ display:"flex", justifyContent:"space-between" }}>
            <button className="btn btn-outline" onClick={()=>setStep(1)}>← Back</button>
            <button className="btn btn-pat" disabled={!selDoc} style={!selDoc?{opacity:.4}:{}} onClick={()=>setStep(3)}>Pick Date & Time →</button>
          </div>
        </div>
      )}

      {/* ── Step 3: Date & Time ── */}
      {step===3 && selDoc && (
        <div>
          <div style={{ display:"flex",alignItems:"center",gap:12,background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:"var(--r)",padding:14,marginBottom:18 }}>
            <div style={{ width:40,height:40,borderRadius:"50%",background:"var(--pdim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:"var(--pat)",flexShrink:0 }}>{selDoc.avatar}</div>
            <div>
              <div style={{ fontWeight:700 }}>{selDoc.doc}</div>
              <div style={{ fontSize:11,color:"var(--t2)" }}>{selDoc.spec} · {selDoc.fee} · ⭐ {selDoc.rating}</div>
            </div>
            <div style={{ marginLeft:"auto" }}><span className={`badge ${UC.badgeCls}`}>{UC.icon} {UC.label}</span></div>
          </div>

          <div style={{ marginBottom:18 }}>
            <div style={{ fontSize:11,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:10 }}>Select Date</div>
            <div style={{ display:"flex",gap:9,flexWrap:"wrap" }}>
              {selDoc.dates.map((d,i) => (
                <div key={i} onClick={()=>{ setSelDate(d); setSelSlot(null); }}
                  style={{ padding:"9px 16px",borderRadius:"var(--rs)",border:`1.5px solid ${selDate?.date===d.date?"var(--pat)":"var(--bd)"}`,background:selDate?.date===d.date?"var(--pdim)":"var(--s2)",cursor:"pointer",transition:"all .2s",textAlign:"center",minWidth:100 }}>
                  <div style={{ fontSize:12.5,fontWeight:600,color:selDate?.date===d.date?"var(--pat)":"var(--tx)" }}>{d.date.split(",")[0]}</div>
                  <div style={{ fontSize:9,color:"var(--t3)",marginTop:1 }}>{d.date.split(",")[1]?.trim()}</div>
                  <div style={{ fontSize:9,color:"var(--t3)",marginTop:3 }}>{d.slots.length} slots</div>
                </div>
              ))}
            </div>
          </div>

          {selDate && (
            <div style={{ marginBottom:18 }}>
              <div style={{ fontSize:11,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:10 }}>
                Available Times — {selDate.date}
              </div>
              <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
                {selDate.slots.map((sl,i) => {
                  const hr = parseInt(sl.split(":")[0]);
                  const isPM = sl.includes("PM");
                  const isEarly = hr <= 9 || (!isPM && hr >= 9);
                  const period = sl.includes("AM") ? (hr<=9?"🌅 Early morning":"🌤 Morning") : hr<3?"☀️ Afternoon":"🌆 Evening";
                  return (
                    <div key={i} onClick={()=>setSelSlot(sl)}
                      style={{ padding:"8px 14px",borderRadius:"var(--rs)",border:`1.5px solid ${selSlot===sl?"var(--pat)":"var(--bd)"}`,background:selSlot===sl?"var(--pdim)":"var(--s2)",cursor:"pointer",transition:"all .2s",textAlign:"center",minWidth:88 }}>
                      <div className="mono" style={{ fontSize:12.5,fontWeight:700,color:selSlot===sl?"var(--pat)":"var(--tx)" }}>{sl}</div>
                      <div style={{ fontSize:9,color:"var(--t3)",marginTop:2 }}>{period}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          <div style={{ display:"flex",justifyContent:"space-between" }}>
            <button className="btn btn-outline" onClick={()=>setStep(2)}>← Back</button>
            <button className="btn btn-pat" disabled={!selDate||!selSlot} style={(!selDate||!selSlot)?{opacity:.4}:{}} onClick={()=>setStep(4)}>Add Details →</button>
          </div>
        </div>
      )}

      {/* ── Step 4: Details & Confirm ── */}
      {step===4 && (
        <div>
          <div style={{ background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:"var(--r)",padding:16,marginBottom:18 }}>
            <div style={{ fontSize:11,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12 }}>Appointment Summary</div>
            {[["Doctor",selDoc?.doc],["Specialty",selDoc?.spec],["Consultation Fee",selDoc?.fee],["Date",selDate?.date],["Time",selSlot],["Priority",`${UC.icon} ${UC.label}`]].map(([k,v])=>(
              <div key={k} style={{ display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid var(--bd)" }}>
                <span style={{ fontSize:11,color:"var(--t3)" }}>{k}</span>
                <span style={{ fontSize:12,fontWeight:600,color:k==="Priority"?UC.color:"var(--tx)" }}>{v}</span>
              </div>
            ))}
          </div>

          <div className="card" style={{ marginBottom:14 }}>
            <div style={{ fontSize:12,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:12 }}>Reason for Visit <span style={{ color:"var(--danger)",marginLeft:2 }}>*</span></div>
            <textarea className="fi" value={reason} onChange={e=>setReason(e.target.value)}
              placeholder={urgency==="critical" ? "⚠ Describe your emergency symptoms in detail…" : "Describe your symptoms or reason for this visit…"}
              style={{ minHeight:90, borderColor: urgency==="critical"?"rgba(255,90,90,.3)":"var(--bd)" }} />
          </div>

          {urgency==="critical" && (
            <div style={{ background:"rgba(255,90,90,.08)",border:"1px solid rgba(255,90,90,.25)",borderRadius:"var(--rs)",padding:"12px 16px",marginBottom:18 }}>
              <div style={{ fontSize:12,fontWeight:700,color:"var(--danger)",marginBottom:6 }}>🚨 Emergency Request Number will be generated</div>
              <div style={{ fontSize:11.5,color:"var(--t2)",lineHeight:1.6 }}>
                Upon confirmation, your Emergency Request No. <strong style={{ color:"var(--danger)" }}>{reqNo}</strong> will be activated. Present this at the emergency reception for priority handling.
              </div>
            </div>
          )}

          <div style={{ display:"flex",justifyContent:"space-between" }}>
            <button className="btn btn-outline" onClick={()=>setStep(3)}>← Back</button>
            <button className="btn btn-pat" disabled={!reason.trim()} style={!reason.trim()?{opacity:.4}:{}} onClick={confirmBooking}>
              {urgency==="critical" ? "🚨 Submit Emergency Booking" : "Confirm Booking ✓"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   NEW SERVICE COMPONENTS
═══════════════════════════════════════════════════════════════════════════ */

/* ── Shared reusable InfoCard ── */
function InfoCard({ icon, title, value, sub, color, dim }) {
  return (
    <div style={{ background:"var(--s1)",border:"1px solid var(--bd)",borderRadius:"var(--r)",padding:"16px 18px",display:"flex",alignItems:"center",gap:14 }}>
      <div style={{ width:44,height:44,borderRadius:11,background:dim||"var(--adim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:20,flexShrink:0 }}>{icon}</div>
      <div>
        <div style={{ fontSize:10,color:"var(--t3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:3 }}>{title}</div>
        <div style={{ fontSize:20,fontWeight:800,color:color||"var(--admin)",lineHeight:1,marginBottom:2 }}>{value}</div>
        {sub && <div style={{ fontSize:11,color:"var(--t2)" }}>{sub}</div>}
      </div>
    </div>
  );
}

/* ═══════════════════ ADMIN NEW SERVICES ═══════════════════ */

const BILLING_DATA = [
  { id:"INV-2401", patient:"Arundhati Sharma", ptId:"PT-001", amount:4200, paid:4200, date:"2024-03-10", type:"Consultation + Meds", status:"Paid" },
  { id:"INV-2402", patient:"Vikram Nair",       ptId:"PT-002", amount:18500,paid:0,    date:"2024-03-12", type:"Surgery + Physio",   status:"Pending" },
  { id:"INV-2403", patient:"Priya Menon",        ptId:"PT-003", amount:6800, paid:6800, date:"2024-03-08", type:"Prenatal Package",   status:"Paid" },
  { id:"INV-2404", patient:"Rajan Gupta",        ptId:"PT-004", amount:42000,paid:20000,date:"2024-03-05", type:"Chemo Cycle 3",      status:"Partial" },
  { id:"INV-2405", patient:"Sunita Devi",        ptId:"PT-005", amount:9500, paid:9500, date:"2024-02-28", type:"Neuro + Physio",     status:"Paid" },
];
const LAB_TESTS = [
  { id:"LB-001", patient:"Arundhati Sharma", test:"CBC + Lipid Profile", ordered:"Dr. Rohan Mehta", date:"2024-03-11", status:"Completed", result:"Normal" },
  { id:"LB-002", patient:"Rajan Gupta",      test:"PET Scan",            ordered:"Dr. Mohan Iyer",  date:"2024-03-13", status:"Pending",   result:"—" },
  { id:"LB-003", patient:"Priya Menon",      test:"Anomaly Scan",        ordered:"Dr. Kavitha Reddy",date:"2024-03-09",status:"Completed", result:"Normal" },
  { id:"LB-004", patient:"Vikram Nair",      test:"X-Ray Left Femur",    ordered:"Dr. Sunita Patel",date:"2024-03-12", status:"Completed", result:"Abnormal" },
  { id:"LB-005", patient:"Sunita Devi",      test:"MRI Brain",           ordered:"Dr. Pradeep Kumar",date:"2024-03-01",status:"Completed", result:"Abnormal" },
  { id:"LB-006", patient:"Arundhati Sharma", test:"ECG",                 ordered:"Dr. Rohan Mehta", date:"2024-03-14", status:"In Progress",result:"—" },
];
const BED_DATA = [
  { ward:"Cardiology",   total:20, occupied:14, available:6  },
  { ward:"Orthopedics",  total:15, occupied:9,  available:6  },
  { ward:"Oncology",     total:12, occupied:11, available:1  },
  { ward:"Maternity",    total:18, occupied:12, available:6  },
  { ward:"Neurology",    total:14, occupied:8,  available:6  },
  { ward:"Emergency",    total:10, occupied:7,  available:3  },
  { ward:"ICU",          total:8,  occupied:6,  available:2  },
  { ward:"General",      total:30, occupied:18, available:12 },
];
const INVENTORY_DATA = [
  { item:"Paracetamol 500mg", category:"Medicine",   stock:2400, unit:"Tabs",   reorder:500,  status:"OK"  },
  { item:"Amlodipine 5mg",    category:"Medicine",   stock:380,  unit:"Tabs",   reorder:400,  status:"Low" },
  { item:"Insulin (Rapid)",   category:"Medicine",   stock:48,   unit:"Vials",  reorder:50,   status:"Low" },
  { item:"Surgical Gloves",   category:"Supplies",   stock:1200, unit:"Pairs",  reorder:300,  status:"OK"  },
  { item:"IV Cannula 18G",    category:"Supplies",   stock:95,   unit:"Pcs",    reorder:100,  status:"Low" },
  { item:"Syringe 5ml",       category:"Supplies",   stock:4500, unit:"Pcs",    reorder:500,  status:"OK"  },
  { item:"Oxygen Cylinder",   category:"Equipment",  stock:12,   unit:"Units",  reorder:5,    status:"OK"  },
  { item:"BP Monitor",        category:"Equipment",  stock:18,   unit:"Units",  reorder:5,    status:"OK"  },
  { item:"Carboplatin IV",    category:"Chemo",      stock:6,    unit:"Vials",  reorder:10,   status:"Critical" },
];
const LEAVE_REQUESTS = [
  { doc:"Dr. Rohan Mehta",    from:"2024-03-20", to:"2024-03-22", reason:"Personal",        status:"Approved" },
  { doc:"Dr. Pradeep Kumar",  from:"2024-03-18", to:"2024-03-19", reason:"Medical Conference", status:"Pending" },
  { doc:"Dr. Sunita Patel",   from:"2024-03-25", to:"2024-03-26", reason:"Family",           status:"Pending" },
  { doc:"Dr. Mohan Iyer",     from:"2024-04-01", to:"2024-04-05", reason:"Vacation",         status:"Approved" },
];

function AdminBilling() {
  const total = BILLING_DATA.reduce((a,b)=>a+b.amount,0);
  const collected = BILLING_DATA.reduce((a,b)=>a+b.paid,0);
  const pending = total - collected;
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Billing & Invoices</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>All patient invoices and payment status</div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20 }}>
        <InfoCard icon="💰" title="Total Billed" value={`₹${(total/1000).toFixed(1)}K`} sub="This month" color="var(--admin)" dim="var(--adim)"/>
        <InfoCard icon="✅" title="Collected" value={`₹${(collected/1000).toFixed(1)}K`} sub={`${Math.round(collected/total*100)}% recovery`} color="var(--doc)" dim="var(--ddim)"/>
        <InfoCard icon="⏳" title="Pending" value={`₹${(pending/1000).toFixed(1)}K`} sub={`${BILLING_DATA.filter(b=>b.status!=="Paid").length} invoices`} color="var(--warn)" dim="rgba(255,179,71,.12)"/>
        <InfoCard icon="🧾" title="Invoices" value={BILLING_DATA.length} sub="This month" color="var(--pat)" dim="var(--pdim)"/>
      </div>
      <div className="card">
        <div className="card-hd"><span className="card-title">Invoice List</span><button className="btn btn-primary btn-sm">+ New Invoice</button></div>
        <div className="table-wrap"><table>
          <thead><tr><th>Invoice ID</th><th>Patient</th><th>Services</th><th>Total</th><th>Paid</th><th>Balance</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {BILLING_DATA.map((b,i)=>(
              <tr key={i}>
                <td><span className="mono" style={{ fontSize:11,color:"var(--admin)" }}>{b.id}</span></td>
                <td className="td-primary">{b.patient}</td>
                <td style={{ color:"var(--t2)",fontSize:12 }}>{b.type}</td>
                <td style={{ fontWeight:700 }}>₹{b.amount.toLocaleString()}</td>
                <td style={{ color:"var(--doc)",fontWeight:600 }}>₹{b.paid.toLocaleString()}</td>
                <td style={{ color:b.amount-b.paid>0?"var(--danger)":"var(--doc)",fontWeight:600 }}>₹{(b.amount-b.paid).toLocaleString()}</td>
                <td style={{ fontSize:11,color:"var(--t3)" }}>{b.date}</td>
                <td><span className={`badge ${b.status==="Paid"?"b-green":b.status==="Partial"?"b-yellow":"b-red"}`}>{b.status}</span></td>
                <td><div style={{ display:"flex",gap:5 }}><button className="btn btn-outline btn-xs">👁</button><button className="btn btn-outline btn-xs">🖨</button></div></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </div>
    </div>
  );
}

function AdminLabTests() {
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Lab Tests</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>All diagnostic orders and results</div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20 }}>
        <InfoCard icon="🔬" title="Total Tests" value={LAB_TESTS.length} sub="This month" color="var(--admin)" dim="var(--adim)"/>
        <InfoCard icon="✅" title="Completed" value={LAB_TESTS.filter(l=>l.status==="Completed").length} sub="Results available" color="var(--doc)" dim="var(--ddim)"/>
        <InfoCard icon="⏳" title="Pending" value={LAB_TESTS.filter(l=>l.status==="Pending"||l.status==="In Progress").length} sub="Awaiting results" color="var(--warn)" dim="rgba(255,179,71,.12)"/>
        <InfoCard icon="⚠️" title="Abnormal" value={LAB_TESTS.filter(l=>l.result==="Abnormal").length} sub="Need review" color="var(--danger)" dim="rgba(255,90,90,.12)"/>
      </div>
      <div className="card">
        <div className="card-hd"><span className="card-title">Test Orders</span><button className="btn btn-primary btn-sm">+ Order Test</button></div>
        <div className="table-wrap"><table>
          <thead><tr><th>ID</th><th>Patient</th><th>Test</th><th>Ordered By</th><th>Date</th><th>Status</th><th>Result</th><th>Actions</th></tr></thead>
          <tbody>
            {LAB_TESTS.map((l,i)=>(
              <tr key={i}>
                <td><span className="mono" style={{ fontSize:11,color:"var(--admin)" }}>{l.id}</span></td>
                <td className="td-primary">{l.patient}</td>
                <td style={{ color:"var(--t2)" }}>{l.test}</td>
                <td style={{ fontSize:12,color:"var(--t2)" }}>{l.ordered}</td>
                <td style={{ fontSize:11,color:"var(--t3)" }}>{l.date}</td>
                <td><span className={`badge ${l.status==="Completed"?"b-green":l.status==="In Progress"?"b-blue":"b-yellow"}`}>{l.status}</span></td>
                <td><span className={`badge ${l.result==="Normal"?"b-green":l.result==="Abnormal"?"b-red":"b-gray"}`}>{l.result}</span></td>
                <td><button className="btn btn-outline btn-xs">👁 View</button></td>
              </tr>
            ))}
          </tbody>
        </table></div>
      </div>
    </div>
  );
}

function AdminBeds() {
  const totalBeds = BED_DATA.reduce((a,b)=>a+b.total,0);
  const totalOcc  = BED_DATA.reduce((a,b)=>a+b.occupied,0);
  const totalAvail= BED_DATA.reduce((a,b)=>a+b.available,0);
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Bed Management</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Real-time ward occupancy across all departments</div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20 }}>
        <InfoCard icon="🛏" title="Total Beds" value={totalBeds} sub="Hospital capacity" color="var(--admin)" dim="var(--adim)"/>
        <InfoCard icon="🔴" title="Occupied" value={totalOcc} sub={`${Math.round(totalOcc/totalBeds*100)}% occupancy`} color="var(--danger)" dim="rgba(255,90,90,.12)"/>
        <InfoCard icon="🟢" title="Available" value={totalAvail} sub="Ready for admission" color="var(--doc)" dim="var(--ddim)"/>
        <InfoCard icon="📊" title="Occupancy Rate" value={`${Math.round(totalOcc/totalBeds*100)}%`} sub="vs 78% last week" color="var(--warn)" dim="rgba(255,179,71,.12)"/>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(2,1fr)",gap:14 }}>
        {BED_DATA.map((b,i)=>{
          const pct = Math.round(b.occupied/b.total*100);
          const color = pct>=90?"var(--danger)":pct>=70?"var(--warn)":"var(--doc)";
          return (
            <div key={i} className="card">
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10 }}>
                <div style={{ fontWeight:700 }}>{b.ward}</div>
                <span className={`badge ${pct>=90?"b-red":pct>=70?"b-yellow":"b-green"}`}>{pct}% full</span>
              </div>
              <div style={{ display:"flex",gap:14,marginBottom:10,fontSize:12 }}>
                <div><span style={{ color:"var(--t3)" }}>Total </span><strong>{b.total}</strong></div>
                <div><span style={{ color:"var(--t3)" }}>Occupied </span><strong style={{ color:"var(--danger)" }}>{b.occupied}</strong></div>
                <div><span style={{ color:"var(--t3)" }}>Free </span><strong style={{ color:"var(--doc)" }}>{b.available}</strong></div>
              </div>
              <div style={{ display:"flex",gap:3,flexWrap:"wrap" }}>
                {Array.from({length:b.total}).map((_,j)=>(
                  <div key={j} style={{ width:14,height:14,borderRadius:3,background:j<b.occupied?"var(--danger)":"var(--doc)",opacity:j<b.occupied?.85:.4 }}/>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AdminInventory() {
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Inventory Management</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Medicines, supplies and equipment stock levels</div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20 }}>
        <InfoCard icon="📦" title="Total Items" value={INVENTORY_DATA.length} sub="Categories tracked" color="var(--admin)" dim="var(--adim)"/>
        <InfoCard icon="⚠️" title="Low Stock" value={INVENTORY_DATA.filter(i=>i.status==="Low").length} sub="Need reorder" color="var(--warn)" dim="rgba(255,179,71,.12)"/>
        <InfoCard icon="🚨" title="Critical" value={INVENTORY_DATA.filter(i=>i.status==="Critical").length} sub="Urgent reorder" color="var(--danger)" dim="rgba(255,90,90,.12)"/>
        <InfoCard icon="✅" title="In Stock" value={INVENTORY_DATA.filter(i=>i.status==="OK").length} sub="Adequate supply" color="var(--doc)" dim="var(--ddim)"/>
      </div>
      <div className="card">
        <div className="card-hd"><span className="card-title">Stock Overview</span><button className="btn btn-primary btn-sm">+ Add Item</button></div>
        <div className="table-wrap"><table>
          <thead><tr><th>Item</th><th>Category</th><th>In Stock</th><th>Unit</th><th>Reorder At</th><th>Stock Level</th><th>Status</th><th>Actions</th></tr></thead>
          <tbody>
            {INVENTORY_DATA.map((item,i)=>{
              const pct = Math.min(Math.round(item.stock/item.reorder*50),100);
              const color = item.status==="Critical"?"var(--danger)":item.status==="Low"?"var(--warn)":"var(--doc)";
              return (
                <tr key={i}>
                  <td className="td-primary">{item.item}</td>
                  <td><span className="tag">{item.category}</span></td>
                  <td style={{ fontWeight:700,color }}>{item.stock}</td>
                  <td style={{ color:"var(--t3)",fontSize:11 }}>{item.unit}</td>
                  <td style={{ color:"var(--t3)",fontSize:11 }}>{item.reorder} {item.unit}</td>
                  <td style={{ width:120 }}>
                    <div style={{ display:"flex",alignItems:"center",gap:8 }}>
                      <div style={{ flex:1,height:5,background:"var(--s3)",borderRadius:3,overflow:"hidden" }}>
                        <div style={{ width:`${pct}%`,height:"100%",background:color,borderRadius:3 }}/>
                      </div>
                      <span style={{ fontSize:10,color,minWidth:24 }}>{pct}%</span>
                    </div>
                  </td>
                  <td><span className={`badge ${item.status==="OK"?"b-green":item.status==="Low"?"b-yellow":"b-red"}`}>{item.status}</span></td>
                  <td><div style={{ display:"flex",gap:5 }}><button className="btn btn-outline btn-xs">Edit</button><button className="btn btn-primary btn-xs">Reorder</button></div></td>
                </tr>
              );
            })}
          </tbody>
        </table></div>
      </div>
    </div>
  );
}

function AdminLeaveRequests() {
  const [leaves, setLeaves] = useState(LEAVE_REQUESTS.map((l,i)=>({...l,id:i})));
  function approve(id) { setLeaves(ls=>ls.map(l=>l.id===id?{...l,status:"Approved"}:l)); }
  function reject(id)  { setLeaves(ls=>ls.map(l=>l.id===id?{...l,status:"Rejected"}:l)); }
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Leave Requests</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Doctor availability and leave management</div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20 }}>
        <InfoCard icon="📋" title="Total Requests" value={leaves.length} sub="This month" color="var(--admin)" dim="var(--adim)"/>
        <InfoCard icon="⏳" title="Pending" value={leaves.filter(l=>l.status==="Pending").length} sub="Awaiting approval" color="var(--warn)" dim="rgba(255,179,71,.12)"/>
        <InfoCard icon="✅" title="Approved" value={leaves.filter(l=>l.status==="Approved").length} sub="Confirmed leaves" color="var(--doc)" dim="var(--ddim)"/>
      </div>
      <div className="card">
        {leaves.map((l,i)=>(
          <div key={i} style={{ display:"flex",alignItems:"center",gap:14,padding:"14px 0",borderBottom:"1px solid var(--bd)" }}>
            <div style={{ width:38,height:38,borderRadius:"50%",background:"var(--adim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:13,fontWeight:700,color:"var(--admin)",flexShrink:0 }}>{l.doc.split(" ").pop().charAt(0)}</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700,marginBottom:2 }}>{l.doc}</div>
              <div style={{ fontSize:12,color:"var(--t2)" }}>{l.from} → {l.to} · {l.reason}</div>
            </div>
            <span className={`badge ${l.status==="Approved"?"b-green":l.status==="Rejected"?"b-red":"b-yellow"}`}>{l.status}</span>
            {l.status==="Pending" && (
              <div style={{ display:"flex",gap:7 }}>
                <button className="btn btn-outline btn-xs" style={{ color:"var(--doc)",borderColor:"rgba(0,212,168,.3)" }} onClick={()=>approve(l.id)}>✓ Approve</button>
                <button className="btn btn-outline btn-xs" style={{ color:"var(--danger)",borderColor:"rgba(255,90,90,.2)" }} onClick={()=>reject(l.id)}>✕ Reject</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function AdminSettings() {
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>System Settings</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Hospital configuration and preferences</div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
        {[
          { title:"Hospital Info", icon:"🏥", fields:[["Hospital Name","MedPulse Hospital"],["Address","12 Medical Lane, Jaipur"],["Phone","+91 141 400 0000"],["Email","info@medpulse.in"]] },
          { title:"System Config", icon:"⚙️", fields:[["Timezone","IST (UTC+5:30)"],["Currency","INR (₹)"],["Date Format","DD/MM/YYYY"],["Session Timeout","30 minutes"]] },
          { title:"Notifications", icon:"🔔", fields:[["Email Alerts","Enabled"],["SMS Notifications","Enabled"],["Critical Alerts","Enabled"],["Daily Report","8:00 AM"]] },
          { title:"Security", icon:"🔐", fields:[["2FA","Enabled"],["Password Policy","Strong"],["Audit Logging","Enabled"],["Last Backup","Today 3:00 AM"]] },
        ].map((sec,i)=>(
          <div className="card" key={i}>
            <div className="card-hd"><span className="card-title">{sec.icon} {sec.title}</span><button className="btn btn-outline btn-xs">Edit</button></div>
            {sec.fields.map(([k,v])=>(
              <div key={k} style={{ display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid var(--bd)",fontSize:12 }}>
                <span style={{ color:"var(--t3)" }}>{k}</span>
                <span style={{ fontWeight:600,color:"var(--tx)" }}>{v}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════ */
/* DOCTOR NEW SERVICES                                         */
/* ═══════════════════════════════════════════════════════════ */

const PRESCRIPTIONS_DATA = [
  { id:"RX-001", patient:"Arundhati Sharma", date:"2024-03-10", meds:["Amlodipine 5mg","Bisoprolol 2.5mg"], status:"Active",  validity:"2024-04-10" },
  { id:"RX-002", patient:"Kiran Bose",       date:"2024-03-14", meds:["Atorvastatin 40mg","Aspirin 75mg"],  status:"Active",  validity:"2024-04-14" },
  { id:"RX-003", patient:"Leela Nair",       date:"2024-03-12", meds:["Metoprolol 25mg"],                  status:"Expired", validity:"2024-03-19" },
  { id:"RX-004", patient:"Arjun Shetty",     date:"2024-03-08", meds:["Ramipril 5mg","Hydrochlorothiazide 12.5mg"], status:"Active", validity:"2024-04-08" },
];
const DOC_LAB_ORDERS = [
  { id:"ORD-001", patient:"Arundhati Sharma", tests:["CBC","Lipid Profile","HbA1c"], urgency:"Routine",   date:"2024-03-10", status:"Completed" },
  { id:"ORD-002", patient:"Kiran Bose",       tests:["ECG","Troponin","D-Dimer"],    urgency:"Urgent",    date:"2024-03-14", status:"Pending"   },
  { id:"ORD-003", patient:"Arjun Shetty",     tests:["Echo","BNP"],                  urgency:"Routine",   date:"2024-03-08", status:"Completed" },
  { id:"ORD-004", patient:"Meena Roy",        tests:["TFT","Serum Cortisol"],        urgency:"Routine",   date:"2024-03-12", status:"In Progress"},
];

function DoctorPrescriptions() {
  const [showForm, setShowForm] = useState(false);
  const [rxList, setRxList] = useState(PRESCRIPTIONS_DATA);
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Prescriptions</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>All prescriptions issued by you</div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20 }}>
        <InfoCard icon="📝" title="Total Issued" value={rxList.length} sub="This month" color="var(--doc)" dim="var(--ddim)"/>
        <InfoCard icon="✅" title="Active" value={rxList.filter(r=>r.status==="Active").length} sub="Valid prescriptions" color="var(--doc)" dim="var(--ddim)"/>
        <InfoCard icon="⏰" title="Expired" value={rxList.filter(r=>r.status==="Expired").length} sub="Need renewal" color="var(--warn)" dim="rgba(255,179,71,.12)"/>
      </div>
      <div className="card" style={{ marginBottom:14 }}>
        <div className="card-hd"><span className="card-title">Prescription History</span><button className="btn btn-doc btn-sm" onClick={()=>setShowForm(v=>!v)}>+ New Prescription</button></div>
        {rxList.map((rx,i)=>(
          <div key={i} style={{ background:"var(--s2)",borderRadius:"var(--r)",padding:"14px 16px",marginBottom:10,border:"1px solid var(--bd)" }}>
            <div style={{ display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:8 }}>
              <div>
                <div style={{ fontWeight:700,fontSize:13 }}>{rx.patient}</div>
                <div style={{ fontSize:11,color:"var(--t3)" }}>{rx.id} · Issued {rx.date} · Valid till {rx.validity}</div>
              </div>
              <div style={{ display:"flex",gap:7,alignItems:"center" }}>
                <span className={`badge ${rx.status==="Active"?"b-green":"b-gray"}`}>{rx.status}</span>
                <button className="btn btn-outline btn-xs">🖨 Print</button>
              </div>
            </div>
            <div style={{ display:"flex",gap:7,flexWrap:"wrap" }}>
              {rx.meds.map((m,j)=><span key={j} style={{ background:"var(--ddim)",color:"var(--doc)",borderRadius:4,padding:"2px 9px",fontSize:11,border:"1px solid rgba(0,212,168,.2)" }}>💊 {m}</span>)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DoctorLabOrders() {
  const [orders, setOrders] = useState(DOC_LAB_ORDERS);
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Lab Orders</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Diagnostic tests ordered for your patients</div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20 }}>
        <InfoCard icon="🔬" title="Total Orders" value={orders.length} sub="This month" color="var(--doc)" dim="var(--ddim)"/>
        <InfoCard icon="✅" title="Completed" value={orders.filter(o=>o.status==="Completed").length} sub="Results ready" color="var(--doc)" dim="var(--ddim)"/>
        <InfoCard icon="⏳" title="Pending" value={orders.filter(o=>o.status==="Pending").length} sub="Awaiting" color="var(--warn)" dim="rgba(255,179,71,.12)"/>
        <InfoCard icon="🔄" title="In Progress" value={orders.filter(o=>o.status==="In Progress").length} sub="Being processed" color="var(--admin)" dim="var(--adim)"/>
      </div>
      <div className="card" style={{ marginBottom:14 }}>
        <div className="card-hd"><span className="card-title">My Lab Orders</span><button className="btn btn-doc btn-sm">+ Order Test</button></div>
        {orders.map((o,i)=>(
          <div key={i} style={{ display:"flex",gap:14,padding:"13px 0",borderBottom:"1px solid var(--bd)",alignItems:"flex-start" }}>
            <div style={{ width:40,height:40,borderRadius:10,background:"var(--ddim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0 }}>🧪</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700,marginBottom:2 }}>{o.patient}</div>
              <div style={{ display:"flex",gap:6,flexWrap:"wrap",marginBottom:5 }}>
                {o.tests.map((t,j)=><span key={j} className="tag">{t}</span>)}
              </div>
              <div style={{ fontSize:11,color:"var(--t3)" }}>{o.id} · Ordered {o.date}</div>
            </div>
            <div style={{ display:"flex",flexDirection:"column",gap:6,alignItems:"flex-end",flexShrink:0 }}>
              <span className={`badge ${o.urgency==="Urgent"?"b-red":"b-blue"}`}>{o.urgency}</span>
              <span className={`badge ${o.status==="Completed"?"b-green":o.status==="In Progress"?"b-blue":"b-yellow"}`}>{o.status}</span>
              {o.status==="Completed" && <button className="btn btn-outline btn-xs">View Results</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DoctorEarnings() {
  const months = ["Oct","Nov","Dec","Jan","Feb","Mar"];
  const earnings = [42000,38000,51000,47000,55000,62000];
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>My Earnings</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Consultation fees and revenue summary</div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20 }}>
        <InfoCard icon="💵" title="This Month" value="₹62,000" sub="↑ 12.7% vs last month" color="var(--doc)" dim="var(--ddim)"/>
        <InfoCard icon="📅" title="This Year" value="₹2.95L" sub="Jan–Mar 2024" color="var(--doc)" dim="var(--ddim)"/>
        <InfoCard icon="👥" title="Per Patient" value="₹2,214" sub="Avg consultation fee" color="var(--admin)" dim="var(--adim)"/>
        <InfoCard icon="⭐" title="Satisfaction" value="4.9/5" sub="Based on 94 reviews" color="var(--warn)" dim="rgba(255,179,71,.12)"/>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr",gap:16 }}>
        <div className="card">
          <div className="card-hd"><span className="card-title">Monthly Earnings (₹)</span></div>
          <MiniBar data={earnings} color="var(--doc)" labels={months}/>
          <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:10,marginTop:16 }}>
            {months.map((m,i)=>(
              <div key={i} style={{ background:"var(--s2)",borderRadius:"var(--rs)",padding:"9px 12px",border:"1px solid var(--bd)" }}>
                <div style={{ fontSize:10,color:"var(--t3)",marginBottom:2 }}>{m} 2024</div>
                <div style={{ fontSize:15,fontWeight:700,color:"var(--doc)" }}>₹{(earnings[i]/1000).toFixed(0)}K</div>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">Breakdown</span></div>
          {[["Consultations","₹44,000","71%"],["Procedures","₹12,000","19%"],["Emergency","₹6,000","10%"]].map(([l,v,p])=>(
            <div key={l} style={{ marginBottom:12 }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:5,fontSize:12 }}>
                <span>{l}</span><span style={{ fontWeight:700,color:"var(--doc)" }}>{v}</span>
              </div>
              <div style={{ height:5,background:"var(--s3)",borderRadius:3,overflow:"hidden" }}>
                <div style={{ width:p,height:"100%",background:"var(--doc)",borderRadius:3 }}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DoctorLeave() {
  const [myLeaves, setMyLeaves] = useState([
    { from:"2024-03-20", to:"2024-03-22", reason:"Personal", status:"Approved" },
  ]);
  const [from, setFrom] = useState(""); const [to, setTo] = useState(""); const [reason, setReason] = useState(""); const [type, setType] = useState("Personal");
  function apply() {
    if (!from||!to) return;
    setMyLeaves(l=>[...l,{from,to,reason:reason||type,status:"Pending"}]);
    setFrom(""); setTo(""); setReason(""); 
  }
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Leave & Availability</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Manage your leave calendar and availability</div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
        <div>
          <div className="card" style={{ marginBottom:14 }}>
            <div className="card-title" style={{ marginBottom:14 }}>Apply for Leave</div>
            {[["From",from,setFrom,"date"],["To",to,setTo,"date"]].map(([lbl,val,setter,type])=>(
              <div key={lbl} style={{ marginBottom:12 }}>
                <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>{lbl}</label>
                <input className="fi" type={type} value={val} onChange={e=>setter(e.target.value)}/>
              </div>
            ))}
            <div style={{ marginBottom:12 }}>
              <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>Leave Type</label>
              <select className="fi" value={type} onChange={e=>setType(e.target.value)}>
                {["Personal","Medical","Family Emergency","Conference","Vacation"].map(t=><option key={t}>{t}</option>)}
              </select>
            </div>
            <div style={{ marginBottom:14 }}>
              <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>Additional Notes</label>
              <textarea className="fi" value={reason} onChange={e=>setReason(e.target.value)} placeholder="Optional notes for admin…" style={{ minHeight:60 }}/>
            </div>
            <button className="btn btn-doc btn-sm" style={{ width:"100%",justifyContent:"center" }} onClick={apply}>Submit Leave Request</button>
          </div>
        </div>
        <div className="card">
          <div className="card-title" style={{ marginBottom:14 }}>My Leave History</div>
          {myLeaves.map((l,i)=>(
            <div key={i} style={{ background:"var(--s2)",borderRadius:"var(--rs)",padding:"12px 14px",marginBottom:9,border:"1px solid var(--bd)" }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}>
                <div style={{ fontWeight:600 }}>{l.from} → {l.to}</div>
                <span className={`badge ${l.status==="Approved"?"b-green":l.status==="Rejected"?"b-red":"b-yellow"}`}>{l.status}</span>
              </div>
              <div style={{ fontSize:11,color:"var(--t2)" }}>{l.reason}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function DoctorProfile() {
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>My Profile</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Professional information and credentials</div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 2fr",gap:16 }}>
        <div>
          <div className="card" style={{ textAlign:"center",padding:28,marginBottom:14 }}>
            <div style={{ width:80,height:80,borderRadius:"50%",background:"var(--ddim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:32,fontWeight:700,color:"var(--doc)",margin:"0 auto 14px",border:"3px solid rgba(0,212,168,.3)" }}>R</div>
            <div style={{ fontSize:18,fontWeight:700,marginBottom:3 }}>Dr. Rohan Mehta</div>
            <div style={{ fontSize:12,color:"var(--t2)",marginBottom:8 }}>Senior Cardiologist</div>
            <span className="badge b-green">On Duty</span>
            <div style={{ marginTop:14,fontSize:11,color:"var(--t3)" }}>DOC-01 · Reg: MCI-2010-1423</div>
          </div>
          <div className="card">
            <div className="card-title" style={{ marginBottom:12 }}>Quick Stats</div>
            {[["Experience","14 years"],["Rating","4.9 ⭐"],["Patients","500+"],["Consultations","94 this month"]].map(([k,v])=>(
              <div key={k} style={{ display:"flex",justifyContent:"space-between",padding:"7px 0",borderBottom:"1px solid var(--bd)",fontSize:12 }}>
                <span style={{ color:"var(--t3)" }}>{k}</span><span style={{ fontWeight:600 }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="card-hd"><span className="card-title">Professional Details</span><button className="btn btn-outline btn-xs">✏️ Edit</button></div>
          {[["Full Name","Dr. Rohan Mehta"],["Specialization","Cardiology"],["Sub-specialty","Interventional Cardiology"],["Qualification","MBBS, MD (Medicine), DM (Cardiology)"],["Medical Council","MCI Registration: 2010-1423"],["Hospital","MedPulse Hospital, Jaipur"],["Department","Cardiology"],["Consultation Fee","₹800"],["Phone","+91 98765 11111"],["Email","doctor@medpulse.in"],["Languages","Hindi, English"],["Working Days","Mon–Sat · 9 AM–5 PM"]].map(([k,v])=>(
            <div key={k} style={{ display:"flex",justifyContent:"space-between",padding:"8px 0",borderBottom:"1px solid var(--bd)",fontSize:12 }}>
              <span style={{ color:"var(--t3)",minWidth:140 }}>{k}</span>
              <span style={{ fontWeight:600,textAlign:"right" }}>{v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════ */
/* PATIENT NEW SERVICES                                        */
/* ═══════════════════════════════════════════════════════════ */

function PatientBilling() {
  const myBills = BILLING_DATA.filter(b=>b.ptId==="PT-001");
  const total = myBills.reduce((a,b)=>a+b.amount,0);
  const paid  = myBills.reduce((a,b)=>a+b.paid,0);
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Bills & Payments</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Your invoices, payments and outstanding balance</div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20 }}>
        <InfoCard icon="🧾" title="Total Billed" value={`₹${total.toLocaleString()}`} sub="All time" color="var(--pat)" dim="var(--pdim)"/>
        <InfoCard icon="✅" title="Amount Paid" value={`₹${paid.toLocaleString()}`} sub="Cleared" color="var(--doc)" dim="var(--ddim)"/>
        <InfoCard icon="⏳" title="Outstanding" value={`₹${(total-paid).toLocaleString()}`} sub={total-paid>0?"Payment due":"No dues"} color={total-paid>0?"var(--danger)":"var(--doc)"} dim={total-paid>0?"rgba(255,90,90,.12)":"var(--ddim)"}/>
      </div>
      <div className="card">
        <div className="card-title" style={{ marginBottom:14 }}>Invoice History</div>
        {myBills.length===0 ? <div className="empty-state"><div className="empty-icon">🧾</div><div>No invoices found</div></div> :
          myBills.map((b,i)=>(
            <div key={i} style={{ background:"var(--s2)",borderRadius:"var(--r)",padding:"14px 16px",marginBottom:10,border:"1px solid var(--bd)" }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6 }}>
                <div><div style={{ fontWeight:700 }}>{b.type}</div><div style={{ fontSize:11,color:"var(--t3)" }}>{b.id} · {b.date}</div></div>
                <span className={`badge ${b.status==="Paid"?"b-green":b.status==="Partial"?"b-yellow":"b-red"}`}>{b.status}</span>
              </div>
              <div style={{ display:"flex",justifyContent:"space-between",fontSize:12 }}>
                <span style={{ color:"var(--t2)" }}>Total: <strong style={{ color:"var(--tx)" }}>₹{b.amount.toLocaleString()}</strong></span>
                <span style={{ color:"var(--t2)" }}>Paid: <strong style={{ color:"var(--doc)" }}>₹{b.paid.toLocaleString()}</strong></span>
                {b.amount>b.paid && <span style={{ color:"var(--danger)",fontWeight:600 }}>Due: ₹{(b.amount-b.paid).toLocaleString()}</span>}
              </div>
              <div style={{ display:"flex",gap:8,marginTop:10 }}>
                <button className="btn btn-outline btn-xs">🖨 Download</button>
                {b.amount>b.paid && <button className="btn btn-pat btn-xs">Pay Now →</button>}
              </div>
            </div>
          ))
        }
      </div>
    </div>
  );
}

function PatientLabResults() {
  const myTests = LAB_TESTS.filter(l=>l.patient==="Arundhati Sharma");
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Lab Results</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Your diagnostic test results and reports</div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:12,marginBottom:20 }}>
        <InfoCard icon="🔬" title="Total Tests" value={myTests.length} sub="All time" color="var(--pat)" dim="var(--pdim)"/>
        <InfoCard icon="✅" title="Normal" value={myTests.filter(l=>l.result==="Normal").length} sub="Results" color="var(--doc)" dim="var(--ddim)"/>
        <InfoCard icon="⚠️" title="Review Needed" value={myTests.filter(l=>l.result!=="Normal"&&l.result!=="—").length} sub="See doctor" color="var(--danger)" dim="rgba(255,90,90,.12)"/>
      </div>
      <div className="card">
        {myTests.map((t,i)=>(
          <div key={i} style={{ display:"flex",gap:14,padding:"13px 0",borderBottom:"1px solid var(--bd)",alignItems:"center" }}>
            <div style={{ width:40,height:40,borderRadius:10,background:"var(--pdim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0 }}>🧪</div>
            <div style={{ flex:1 }}>
              <div style={{ fontWeight:700,marginBottom:2 }}>{t.test}</div>
              <div style={{ fontSize:11,color:"var(--t3)" }}>{t.id} · Ordered by {t.ordered} · {t.date}</div>
            </div>
            <span className={`badge ${t.status==="Completed"?"b-green":t.status==="In Progress"?"b-blue":"b-yellow"}`}>{t.status}</span>
            <span className={`badge ${t.result==="Normal"?"b-green":t.result==="Abnormal"?"b-red":"b-gray"}`}>{t.result}</span>
            {t.status==="Completed" && <button className="btn btn-outline btn-xs">📥 Download</button>}
          </div>
        ))}
      </div>
    </div>
  );
}

function PatientFeedback() {
  const [rating, setRating] = useState(0);
  const [hover,  setHover]  = useState(0);
  const [doctor, setDoctor] = useState("Dr. Rohan Mehta");
  const [comment,setComment]= useState("");
  const [submitted,setSubmitted]=useState(false);
  const REVIEWS = [
    { doctor:"Dr. Rohan Mehta", rating:5, comment:"Very thorough and caring. Explained everything clearly.", date:"2024-02-15" },
    { doctor:"Dr. Kavitha Reddy",rating:4, comment:"Professional and prompt. Highly recommended.", date:"2024-01-10" },
  ];
  if (submitted) return (
    <div className="card" style={{ textAlign:"center",padding:48 }}>
      <div style={{ fontSize:48,marginBottom:14 }}>🌟</div>
      <div style={{ fontSize:20,fontWeight:700,marginBottom:8 }}>Thank you for your feedback!</div>
      <div style={{ fontSize:13,color:"var(--t2)",marginBottom:20 }}>Your review helps us improve our services.</div>
      <button className="btn btn-pat" onClick={()=>setSubmitted(false)}>Submit Another →</button>
    </div>
  );
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Feedback & Ratings</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Rate your experience and help us improve</div>
      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
        <div className="card">
          <div className="card-title" style={{ marginBottom:14 }}>Submit Feedback</div>
          <div style={{ marginBottom:12 }}>
            <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>Doctor</label>
            <select className="fi" value={doctor} onChange={e=>setDoctor(e.target.value)}>
              {DOCTORS_LIST.map(d=><option key={d}>{d}</option>)}
            </select>
          </div>
          <div style={{ marginBottom:14 }}>
            <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:8 }}>Rating</label>
            <div style={{ display:"flex",gap:6 }}>
              {[1,2,3,4,5].map(s=>(
                <span key={s} onClick={()=>setRating(s)} onMouseEnter={()=>setHover(s)} onMouseLeave={()=>setHover(0)}
                  style={{ fontSize:28,cursor:"pointer",color:(hover||rating)>=s?"#fbbf24":"var(--s4)",transition:"all .1s" }}>★</span>
              ))}
              {rating>0 && <span style={{ fontSize:13,color:"var(--t2)",marginLeft:6,alignSelf:"center" }}>{["","Poor","Fair","Good","Very Good","Excellent"][rating]}</span>}
            </div>
          </div>
          <div style={{ marginBottom:14 }}>
            <label style={{ display:"block",fontSize:10,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:6 }}>Comments</label>
            <textarea className="fi" value={comment} onChange={e=>setComment(e.target.value)} placeholder="Share your experience…" style={{ minHeight:80 }}/>
          </div>
          <button className="btn btn-pat btn-sm" disabled={!rating} style={{ width:"100%",justifyContent:"center",opacity:rating?1:.4 }} onClick={()=>setSubmitted(true)}>Submit Feedback ✓</button>
        </div>
        <div className="card">
          <div className="card-title" style={{ marginBottom:14 }}>My Previous Reviews</div>
          {REVIEWS.map((r,i)=>(
            <div key={i} style={{ background:"var(--s2)",borderRadius:"var(--rs)",padding:"12px 14px",marginBottom:10,border:"1px solid var(--bd)" }}>
              <div style={{ display:"flex",justifyContent:"space-between",marginBottom:6 }}>
                <div style={{ fontWeight:600 }}>{r.doctor}</div>
                <div style={{ color:"#fbbf24",fontSize:14 }}>{"★".repeat(r.rating)}{"☆".repeat(5-r.rating)}</div>
              </div>
              <div style={{ fontSize:12,color:"var(--t2)",lineHeight:1.5,marginBottom:4 }}>{r.comment}</div>
              <div style={{ fontSize:10,color:"var(--t3)" }}>{r.date}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ADMIN ANALYTICS
═══════════════════════════════════════════════════════════════════════════ */
function AdminAnalytics() {
  return (
    <div>
      <div className="section-heading" style={{ marginBottom:20 }}>System Analytics</div>
      <div className="stat-grid sg4">
        <StatCard icon="🛏" val="78%"   label="Bed Occupancy"     delta="↑ 3% this week" deltaClass="delta-up" bg="var(--adim)" vc="var(--admin)" />
        <StatCard icon="💰" val="₹18.4L" label="Monthly Revenue"  delta="↑ 14% MoM"      deltaClass="delta-up" bg="var(--adim)" vc="var(--admin)" />
        <StatCard icon="📅" val="4.2d"  label="Avg Stay Duration" delta="↓ 0.5d"          deltaClass="delta-up" bg="var(--adim)" vc="var(--admin)" />
        <StatCard icon="⭐" val="4.6/5" label="Satisfaction"       delta="↑ 0.2"           deltaClass="delta-up" bg="var(--adim)" vc="var(--admin)" />
      </div>
      <div className="g2">
        <div className="card"><div className="card-hd"><span className="card-title">Monthly Revenue (₹ Lakhs)</span></div>
          <MiniBar data={[32,41,38,45,40,52,48,60,55,64,58,70]} color="var(--admin)" labels={["J","F","M","A","M","J","J","A","S","O","N","D"]} /></div>
        <div className="card"><div className="card-hd"><span className="card-title">Disease Distribution</span></div>
          {[["Cardiovascular","32%",72,"var(--danger)"],["Orthopedic","18%",40,"var(--admin)"],["Oncology","15%",35,"var(--warn)"],["Maternity","20%",45,"var(--doc)"],["Neurology","15%",33,"var(--pat)"]].map(([d,p,v,c])=>(
            <div key={d} style={{ marginBottom:9 }}><div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}><span style={{ fontSize:11 }}>{d}</span><span style={{ fontSize:11,fontWeight:600,color:c }}>{p}</span></div><ProgBar v={v} color={c} /></div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ADMIN — MEDICINES OVERVIEW (all patients)
═══════════════════════════════════════════════════════════════════════════ */
function AdminMedicines({ patients }) {
  const [selPt, setSelPt] = useState(null);
  const allMeds = patients.flatMap(p =>
    (INIT_DOCTOR_RECORDS[p.id]?.medications||[]).map(m=>({...m,patient:p.name,ptId:p.id,ward:p.ward,status:p.status}))
  );
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Medicines — All Patients</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Hospital-wide prescription overview</div>
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:20 }}>
        <InfoCard icon="💊" title="Total Prescriptions" value={allMeds.length} sub="Active medications" color="var(--admin)" dim="var(--adim)"/>
        <InfoCard icon="👥" title="Patients on Meds" value={patients.filter(p=>(INIT_DOCTOR_RECORDS[p.id]?.medications||[]).length>0).length} sub="of all patients" color="var(--doc)" dim="var(--ddim)"/>
        <InfoCard icon="💉" title="IV / Injectable" value={allMeds.filter(m=>m.route==="IV"||m.route==="SC"||m.route==="IM").length} sub="Non-oral routes" color="var(--warn)" dim="rgba(255,179,71,.12)"/>
        <InfoCard icon="🔴" title="Critical Patients" value={patients.filter(p=>p.status==="Critical").length} sub="High-risk medication" color="var(--danger)" dim="rgba(255,90,90,.12)"/>
      </div>
      <div style={{ display:"grid",gridTemplateColumns:"220px 1fr",gap:16 }}>
        <div>
          <div style={{ fontSize:11,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:10 }}>Select Patient</div>
          {patients.map(p=>{
            const mCount = (INIT_DOCTOR_RECORDS[p.id]?.medications||[]).length;
            return (
              <div key={p.id} onClick={()=>setSelPt(selPt?.id===p.id?null:p)}
                style={{ background:selPt?.id===p.id?"var(--adim)":"var(--s1)",border:`1.5px solid ${selPt?.id===p.id?"var(--admin)":"var(--bd)"}`,borderRadius:"var(--r)",padding:"11px 13px",cursor:"pointer",transition:"all .15s",marginBottom:6 }}>
                <div style={{ display:"flex",alignItems:"center",gap:9,marginBottom:5 }}>
                  <div style={{ width:30,height:30,borderRadius:"50%",background:selPt?.id===p.id?"rgba(79,142,255,.25)":"var(--s3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:selPt?.id===p.id?"var(--admin)":"var(--t2)",flexShrink:0 }}>{p.name.charAt(0)}</div>
                  <div style={{ flex:1 }}>
                    <div style={{ fontSize:12.5,fontWeight:700 }}>{p.name}</div>
                    <div style={{ fontSize:10,color:"var(--t3)" }}>{p.ward}</div>
                  </div>
                  <span style={{ fontSize:11,fontWeight:700,color:"var(--admin)" }}>{mCount}</span>
                </div>
                {sevBadge(p.severity)}
              </div>
            );
          })}
        </div>
        <div>
          {selPt ? (
            <div className="card">
              <div style={{ display:"flex",alignItems:"center",gap:12,marginBottom:16,paddingBottom:14,borderBottom:"1px solid var(--bd)" }}>
                <div style={{ width:42,height:42,borderRadius:"50%",background:"var(--adim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:16,fontWeight:700,color:"var(--admin)",flexShrink:0 }}>{selPt.name.charAt(0)}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:15,fontWeight:700 }}>{selPt.name}</div>
                  <div style={{ fontSize:11,color:"var(--t2)" }}>{selPt.id} · {selPt.ward} · {selPt.doctor}</div>
                </div>
                {statusBadge(selPt.status)} {sevBadge(selPt.severity)}
              </div>
              {(INIT_DOCTOR_RECORDS[selPt.id]?.medications||[]).map((m,i)=>(
                <div key={i} className="med-card" style={{ flexDirection:"column",gap:6 }}>
                  <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                    <span style={{ fontSize:19 }}>💊</span>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13,fontWeight:700 }}>{m.name} <span style={{ fontSize:11,color:"var(--t3)" }}>— {m.dose}</span></div>
                      <div style={{ fontSize:11,color:"var(--t2)" }}>{m.route} · {m.freq} · {m.duration}</div>
                    </div>
                    {m.indication&&<span style={{ fontSize:10,background:"var(--adim)",color:"var(--admin)",borderRadius:4,padding:"2px 8px",border:"1px solid rgba(79,142,255,.2)" }}>{m.indication}</span>}
                  </div>
                </div>
              ))}
              {!(INIT_DOCTOR_RECORDS[selPt.id]?.medications||[]).length&&<div className="empty-state" style={{ padding:"24px 0" }}><div className="empty-icon">💊</div><div>No medications recorded</div></div>}
            </div>
          ) : (
            <div className="card">
              <div style={{ fontSize:12,fontWeight:700,marginBottom:14 }}>All Active Medications</div>
              <div style={{ overflowX:"auto" }}>
                <table>
                  <thead><tr><th>Patient</th><th>Ward</th><th>Medicine</th><th>Dose</th><th>Route</th><th>Frequency</th><th>Indication</th></tr></thead>
                  <tbody>
                    {allMeds.map((m,i)=>(
                      <tr key={i}>
                        <td className="td-primary">{m.patient}</td>
                        <td><span className="tag">{m.ward}</span></td>
                        <td style={{ fontWeight:600,color:"var(--tx)" }}>{m.name}</td>
                        <td style={{ fontSize:11,color:"var(--t2)" }}>{m.dose}</td>
                        <td><span className={`badge ${m.route==="IV"?"b-red":m.route==="Oral"?"b-green":"b-yellow"}`}>{m.route}</span></td>
                        <td style={{ fontSize:11,color:"var(--t2)" }}>{m.freq}</td>
                        <td style={{ fontSize:11,color:"var(--t3)" }}>{m.indication||"—"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ADMIN — MEDICAL REPORTS OVERVIEW
═══════════════════════════════════════════════════════════════════════════ */
function AdminReports({ patients }) {
  const [selPt,    setSelPt]    = useState(null);
  const [selRep,   setSelRep]   = useState(null);
  const [timeRange,setTimeRange]= useState("12m");

  const SP = selPt || null;
  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Medical Reports & Analytics</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Full health parameter trends across all patients</div>
      <div style={{ display:"grid",gridTemplateColumns:"220px 1fr",gap:16 }}>
        {/* Patient selector */}
        <div>
          <div style={{ fontSize:11,fontWeight:700,color:"var(--t2)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:10 }}>Select Patient</div>
          {patients.map(p=>(
            <div key={p.id} onClick={()=>{ setSelPt(p); setSelRep(null); }}
              style={{ background:selPt?.id===p.id?"var(--adim)":"var(--s1)",border:`1.5px solid ${selPt?.id===p.id?"var(--admin)":"var(--bd)"}`,borderRadius:"var(--r)",padding:"11px 13px",cursor:"pointer",transition:"all .15s",marginBottom:6 }}>
              <div style={{ display:"flex",alignItems:"center",gap:9,marginBottom:5 }}>
                <div style={{ width:30,height:30,borderRadius:"50%",background:selPt?.id===p.id?"rgba(79,142,255,.25)":"var(--s3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:12,fontWeight:700,color:selPt?.id===p.id?"var(--admin)":"var(--t2)",flexShrink:0 }}>{p.name.charAt(0)}</div>
                <div style={{ flex:1,overflow:"hidden" }}>
                  <div style={{ fontSize:12.5,fontWeight:700,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis" }}>{p.name}</div>
                  <div style={{ fontSize:10,color:"var(--t3)" }}>{p.ward}</div>
                </div>
              </div>
              {sevBadge(p.severity)}
            </div>
          ))}
        </div>

        {/* Right panel */}
        {SP ? (
          <div>
            <div className="card" style={{ marginBottom:14 }}>
              <div style={{ display:"flex",alignItems:"center",gap:12,marginBottom:14 }}>
                <div style={{ width:44,height:44,borderRadius:"50%",background:"var(--adim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:17,fontWeight:700,color:"var(--admin)",flexShrink:0 }}>{SP.name.charAt(0)}</div>
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:15,fontWeight:700 }}>{SP.name}</div>
                  <div style={{ fontSize:11,color:"var(--t2)" }}>{SP.id} · {SP.ward} · {SP.doctor} · {SP.diagnosis}</div>
                </div>
                {statusBadge(SP.status)} {sevBadge(SP.severity)}
                <div style={{ display:"flex",background:"var(--s2)",borderRadius:"var(--rs)",border:"1px solid var(--bd)",overflow:"hidden",flexShrink:0 }}>
                  {[["1m","1M"],["3m","3M"],["6m","6M"],["12m","1Y"]].map(([v,l])=>(
                    <div key={v} onClick={()=>setTimeRange(v)} style={{ padding:"4px 9px",fontSize:11,fontWeight:700,cursor:"pointer",background:timeRange===v?"var(--admin)":"transparent",color:timeRange===v?"#030810":"var(--t2)",transition:"all .15s" }}>{l}</div>
                  ))}
                </div>
              </div>

              {/* Parameter mini-grid */}
              <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:10,marginBottom:14 }}>
                {HEALTH_PARAMS.map(p=>{
                  const key  = `${SP.id}_${p.id}`;
                  const ents = ([...(INIT_DAILY[p.id]||[])]).sort((a,b)=>a.date.localeCompare(b.date));
                  const latest = ents.length ? ents[ents.length-1].v : p.current;
                  const isHigh = latest > p.normal[1]; const isLow = latest < p.normal[0];
                  const st   = isHigh&&latest>p.warnHigh?"High":isLow&&latest<p.warnLow?"Low":isHigh?"Borderline":isLow?"Borderline":"Normal";
                  const isSel= selRep===p.id;
                  return (
                    <div key={p.id} onClick={()=>setSelRep(isSel?null:p.id)}
                      style={{ background:isSel?p.colorDim:"var(--s2)",border:`1.5px solid ${isSel?p.color:"var(--bd)"}`,borderRadius:"var(--r)",padding:"10px 11px",cursor:"pointer",transition:"all .15s" }}>
                      <div style={{ display:"flex",justifyContent:"space-between",marginBottom:4 }}>
                        <span style={{ fontSize:16 }}>{p.icon}</span>
                        <span className={`badge ${st==="Normal"?"b-green":st==="Low"||st==="High"?"b-red":"b-yellow"}`} style={{ fontSize:9 }}>{st}</span>
                      </div>
                      <div style={{ fontSize:9.5,color:"var(--t3)",marginBottom:2 }}>{p.label}</div>
                      <div style={{ fontSize:18,fontWeight:800,color:p.color,lineHeight:1 }}>{typeof latest==="number"?latest.toFixed(p.step<1?1:0):latest}</div>
                      <div style={{ fontSize:9,color:"var(--t3)",marginBottom:4 }}>{p.unit}</div>
                      <Sparkline values={ents.length>1?ents.map(e=>e.v):p.values} color={p.color} width={80} height={20}/>
                    </div>
                  );
                })}
              </div>

              {/* Expanded chart for selected param */}
              {selRep && (() => {
                const p    = HEALTH_PARAMS.find(x=>x.id===selRep);
                const ents = ([...(INIT_DAILY[p.id]||[])]).sort((a,b)=>a.date.localeCompare(b.date));
                return (
                  <div style={{ background:"var(--s3)",border:`1px solid ${p.color}44`,borderRadius:"var(--r)",padding:16 }}>
                    <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:12 }}>
                      <div style={{ fontSize:13,fontWeight:700 }}>{p.icon} {p.label} — {SP.name}</div>
                      <div style={{ fontSize:10,color:"var(--t3)" }}>{ents.length} entries · Ref: {p.ref}</div>
                    </div>
                    <TrendChart entries={ents} color={p.color} normal={p.normal} warnHigh={p.warnHigh} warnLow={p.warnLow} height={130} width={560} timeRange={timeRange}/>
                    <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:8,marginTop:12 }}>
                      {[["Latest",ents.length?ents[ents.length-1].v.toFixed(p.step<1?1:0)+"  "+p.unit:"—"],
                        ["Min",   ents.length?Math.min(...ents.map(e=>e.v)).toFixed(p.step<1?1:0)+" "+p.unit:"—"],
                        ["Max",   ents.length?Math.max(...ents.map(e=>e.v)).toFixed(p.step<1?1:0)+" "+p.unit:"—"],
                        ["Ref",   p.ref]].map(([k,v])=>(
                        <div key={k} style={{ background:"var(--s2)",borderRadius:"var(--rs)",padding:"8px 10px",textAlign:"center",border:"1px solid var(--bd)" }}>
                          <div style={{ fontSize:9,color:"var(--t3)",marginBottom:3,textTransform:"uppercase" }}>{k}</div>
                          <div style={{ fontSize:12,fontWeight:700,color:p.color }}>{v}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          </div>
        ) : (
          <div className="card" style={{ display:"flex",alignItems:"center",justifyContent:"center",minHeight:300 }}>
            <div className="empty-state"><div className="empty-icon">📊</div><div>Select a patient to view their health analytics</div></div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   DOCTOR — FULL SCHEDULE VIEW
═══════════════════════════════════════════════════════════════════════════ */
const FULL_SCHEDULE = [
  {id:1, patient:"Arundhati Sharma",ptId:"PT-001",date:"2024-03-20",time:"09:00",ampm:"AM",type:"Follow-up",status:"Scheduled",reason:"BP Review",room:"C-101"},
  {id:2, patient:"Kiran Bose",       ptId:null,   date:"2024-03-20",time:"10:30",ampm:"AM",type:"New",      status:"Scheduled",reason:"Chest Pain Eval",room:"C-101"},
  {id:3, patient:"Leela Nair",       ptId:null,   date:"2024-03-20",time:"11:30",ampm:"AM",type:"Follow-up",status:"Scheduled",reason:"Echo Report Review",room:"C-101"},
  {id:4, patient:"Arjun Shetty",     ptId:null,   date:"2024-03-20",time:"02:00",ampm:"PM",type:"Emergency",status:"Scheduled",reason:"Palpitations",room:"Emergency"},
  {id:5, patient:"Meena Roy",        ptId:null,   date:"2024-03-20",time:"03:30",ampm:"PM",type:"Follow-up",status:"Scheduled",reason:"Medication Review",room:"C-101"},
  {id:6, patient:"Arundhati Sharma",ptId:"PT-001",date:"2024-03-21",time:"10:00",ampm:"AM",type:"Follow-up",status:"Scheduled",reason:"Monthly BP Check",room:"C-101"},
  {id:7, patient:"Rajan Gupta",      ptId:"PT-004",date:"2024-03-21",time:"11:30",ampm:"AM",type:"Critical",status:"Scheduled",reason:"Post-Chemo Review",room:"Onco-2"},
  {id:8, patient:"Vikram Nair",      ptId:"PT-002",date:"2024-03-22",time:"09:30",ampm:"AM",type:"Follow-up",status:"Scheduled",reason:"Fracture Recovery",room:"Ortho-3"},
  {id:9, patient:"Priya Menon",      ptId:"PT-003",date:"2024-03-22",time:"11:00",ampm:"AM",type:"Prenatal",status:"Scheduled",reason:"36-week check",room:"Maternity-1"},
  {id:10,patient:"Sunita Devi",      ptId:"PT-005",date:"2024-03-25",time:"02:00",ampm:"PM",type:"Follow-up",status:"Scheduled",reason:"Post-discharge review",room:"Neuro-2"},
];

function DoctorFullSchedule({ appointments=[], setAppointments }) {
  const [selAppt, setSelAppt] = useState(null);
  const [dateFilter, setDateFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  // Only show Dr. Rohan Mehta's appointments
  const myAppts = appointments.filter(a => a.doctor==="Dr. Rohan Mehta" || a.spec==="Cardiology");
  const dates   = [...new Set(myAppts.map(a=>a.date))].sort();
  const filtered = myAppts.filter(a => {
    const dateOk   = dateFilter==="all"   || a.date===dateFilter;
    const statusOk = statusFilter==="all" || a.status===statusFilter;
    return dateOk && statusOk;
  });
  const grouped = dates.reduce((acc,d)=>{ acc[d]=myAppts.filter(a=>a.date===d); return acc; }, {});

  function markStatus(id, status) {
    if (setAppointments) setAppointments(prev=>prev.map(a=>a.id===id?{...a,status}:a));
    setSelAppt(prev=>prev?.id===id?{...prev,status}:prev);
  }

  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>My Schedule</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>
        All appointments · {myAppts.length} total · {myAppts.filter(a=>a.status==="Scheduled").length} upcoming
      </div>

      {/* Stats */}
      <div className="stat-grid sg4" style={{ marginBottom:18 }}>
        <StatCard icon="📅" val={myAppts.length} label="Total Scheduled" delta="All upcoming" deltaClass="delta-nt" bg="var(--ddim)" vc="var(--doc)"/>
        <StatCard icon="🚨" val={myAppts.filter(a=>a.urgency==="critical"||a.type==="Emergency").length} label="Critical/Emergency" delta="Priority queue" deltaClass="delta-dn" bg="var(--ddim)" vc="var(--danger)"/>
        <StatCard icon="🆕" val={myAppts.filter(a=>a.type==="New").length} label="New Patients" delta="First visits" deltaClass="delta-up" bg="var(--ddim)" vc="var(--doc)"/>
        <StatCard icon="✅" val={myAppts.filter(a=>a.status==="Completed").length} label="Completed" delta="Done" deltaClass="delta-up" bg="var(--ddim)" vc="var(--doc)"/>
      </div>

      {/* Filters */}
      <div style={{ display:"flex",gap:8,marginBottom:16,flexWrap:"wrap",alignItems:"center" }}>
        <span style={{ fontSize:11,color:"var(--t3)" }}>Date:</span>
        <span className={`badge ${dateFilter==="all"?"b-green":"b-gray"}`} style={{ cursor:"pointer",padding:"4px 11px",fontSize:11 }} onClick={()=>setDateFilter("all")}>All</span>
        {dates.map(d=>(
          <span key={d} className={`badge ${dateFilter===d?"b-green":"b-gray"}`} style={{ cursor:"pointer",padding:"4px 11px",fontSize:11 }} onClick={()=>setDateFilter(d)}>{d.slice(5)}</span>
        ))}
        <span style={{ fontSize:11,color:"var(--t3)",marginLeft:8 }}>Status:</span>
        {["all","Scheduled","Completed","Cancelled"].map(s=>(
          <span key={s} className={`badge ${statusFilter===s?"b-blue":"b-gray"}`} style={{ cursor:"pointer",padding:"4px 11px",fontSize:11 }} onClick={()=>setStatusFilter(s)}>{s==="all"?"All":s}</span>
        ))}
      </div>

      {myAppts.length===0 && (
        <div className="card" style={{ textAlign:"center",padding:"40px 20px" }}>
          <div style={{ fontSize:36,marginBottom:12,opacity:.5 }}>📅</div>
          <div style={{ fontSize:14,fontWeight:600,marginBottom:6 }}>No appointments yet</div>
          <div style={{ fontSize:12,color:"var(--t2)" }}>Patient appointments will appear here once booked</div>
        </div>
      )}

      <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:16 }}>
        <div>
          {(dateFilter==="all" ? dates : [dateFilter]).filter(d=>myAppts.some(a=>a.date===d)).map(date=>{
            const dayAppts = (grouped[date]||[]).filter(a=>statusFilter==="all"||a.status===statusFilter);
            if (!dayAppts.length) return null;
            return (
              <div key={date} style={{ marginBottom:18 }}>
                <div style={{ fontSize:12,fontWeight:700,color:"var(--doc)",marginBottom:10,padding:"5px 0",borderBottom:"1px solid var(--bd)" }}>
                  📅 {new Date(date+"T00:00:00").toLocaleDateString("en-IN",{weekday:"long",day:"numeric",month:"long"})}
                  <span style={{ marginLeft:10,fontSize:10,color:"var(--t3)",fontWeight:400 }}>{dayAppts.length} appointments</span>
                </div>
                {dayAppts.map(a=>(
                  <div className="appt-card" key={a.id}
                    style={selAppt?.id===a.id?{background:"var(--ddim)",borderColor:"rgba(0,212,168,.35)"}:{opacity:a.status==="Completed"?.65:1}}
                    onClick={()=>setSelAppt(selAppt?.id===a.id?null:a)}>
                    <div className="appt-time">
                      <div className="appt-t" style={{ color:a.urgency==="critical"?"var(--danger)":a.type==="Emergency"?"var(--warn)":"var(--doc)" }}>
                        {a.time?.split(" ")[0]}
                      </div>
                      <div className="appt-am">{a.time?.split(" ")[1]||""}</div>
                    </div>
                    <div style={{ flex:1 }}>
                      <div style={{ fontSize:13,fontWeight:600,marginBottom:2 }}>{a.patient}</div>
                      <div style={{ fontSize:11,color:"var(--t2)" }}>{a.reason}</div>
                      <div style={{ fontSize:10,color:"var(--t3)",marginTop:2 }}>
                        Room {a.room||"—"} · Ref: {a.ref||a.id}
                        {a.bookedAt && <span style={{ marginLeft:6 }}>· Booked {a.bookedAt}</span>}
                      </div>
                    </div>
                    <div style={{ display:"flex",flexDirection:"column",gap:5,alignItems:"flex-end" }}>
                      <span className={`badge ${a.urgency==="critical"?"b-red":a.type==="New"?"b-blue":a.type==="Prenatal"?"b-green":"b-gray"}`}>
                        {a.type}
                      </span>
                      {statusBadge(a.status)}
                    </div>
                  </div>
                ))}
              </div>
            );
          })}
        </div>

        <div>
          {selAppt ? (
            <div className="card" style={{ position:"sticky",top:0 }}>
              <div className="card-hd">
                <span className="card-title">Appointment Detail</span>
                {statusBadge(selAppt.status)}
              </div>
              <div style={{ fontSize:18,fontWeight:700,marginBottom:3 }}>{selAppt.patient}</div>
              <div style={{ fontSize:12,color:"var(--t2)",marginBottom:14 }}>{selAppt.type} · {selAppt.reason}</div>
              <div className="sep"/>
              <div style={{ display:"grid",gap:7,marginBottom:16 }}>
                {[
                  ["Date",       selAppt.date],
                  ["Time",       selAppt.time],
                  ["Room",       selAppt.room||"—"],
                  ["Doctor",     selAppt.doctor||"Dr. Rohan Mehta"],
                  ["Specialty",  selAppt.spec||"Cardiology"],
                  ["Urgency",    selAppt.urgency ? (selAppt.urgency==="critical"?"🔴 Critical":selAppt.urgency==="medium"?"🟡 Medium":"🟢 Normal") : "Normal"],
                  ["Reason",     selAppt.reason],
                  ["Booking Ref",selAppt.ref||selAppt.id],
                  ["Booked on",  selAppt.bookedAt||"—"],
                ].map(([k,v])=>(
                  <div key={k} style={{ display:"flex",justifyContent:"space-between",fontSize:12,padding:"4px 0",borderBottom:"1px solid var(--bd)" }}>
                    <span style={{ color:"var(--t3)" }}>{k}</span>
                    <span style={{ fontWeight:600,textAlign:"right",maxWidth:200 }}>{v}</span>
                  </div>
                ))}
              </div>
              {selAppt.reqNo && (
                <div style={{ marginBottom:14,padding:"10px 12px",background:"rgba(255,90,90,.08)",borderRadius:"var(--rs)",border:"1px solid rgba(255,90,90,.2)" }}>
                  <div style={{ fontSize:10,color:"var(--t3)",marginBottom:3,textTransform:"uppercase",letterSpacing:".07em" }}>Emergency Request No.</div>
                  <div className="mono" style={{ fontWeight:700,color:"var(--danger)",fontSize:14 }}>{selAppt.reqNo}</div>
                  <div style={{ fontSize:10,color:"var(--t2)",marginTop:3 }}>Patient must present this at emergency reception</div>
                </div>
              )}
              {selAppt.ptId && (
                <div style={{ marginBottom:14,padding:"10px 12px",background:"var(--ddim)",borderRadius:"var(--rs)",border:"1px solid rgba(0,212,168,.2)",fontSize:12 }}>
                  <div style={{ color:"var(--t3)",marginBottom:3 }}>Linked Patient Record</div>
                  <div style={{ fontWeight:600 }}>{selAppt.patient}</div>
                  <div style={{ color:"var(--doc)",fontSize:11,marginTop:2 }}>{selAppt.ptId} · Open "My Patients" to view full record</div>
                </div>
              )}
              <div style={{ display:"flex",gap:8,flexWrap:"wrap" }}>
                {selAppt.status==="Scheduled" && (
                  <button className="btn btn-doc btn-sm" onClick={()=>markStatus(selAppt.id,"Completed")}>✓ Mark Completed</button>
                )}
                {selAppt.status==="Scheduled" && (
                  <button className="btn btn-outline btn-sm" style={{ color:"var(--danger)",borderColor:"rgba(255,90,90,.2)" }} onClick={()=>markStatus(selAppt.id,"Cancelled")}>✕ Cancel</button>
                )}
                <button className="btn btn-outline btn-sm">📝 Add Notes</button>
              </div>
            </div>
          ) : (
            <div className="card" style={{ display:"flex",alignItems:"center",justifyContent:"center",minHeight:200 }}>
              <div className="empty-state"><div className="empty-icon">📋</div><div>Click an appointment to view details</div></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PATIENT — VITALS with time range
═══════════════════════════════════════════════════════════════════════════ */
function PatientVitals() {
  const [selParam,  setSelParam]  = useState("heart_rate");
  const [timeRange, setTimeRange] = useState("12m");
  const vitalParams = HEALTH_PARAMS.filter(p=>["heart_rate","temperature","bp_systolic","bp_diastolic","spo2"].includes(p.id));
  const SP = HEALTH_PARAMS.find(p=>p.id===selParam);
  const spEntries = ([...(INIT_DAILY[selParam]||[])]).sort((a,b)=>a.date.localeCompare(b.date));

  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>My Vitals</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>Daily vital signs — 12-month history with trend analysis</div>

      {/* 5 vital cards */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(5,1fr)",gap:10,marginBottom:20 }}>
        {vitalParams.map(p=>{
          const ents   = ([...(INIT_DAILY[p.id]||[])]).sort((a,b)=>a.date.localeCompare(b.date));
          const latest = ents.length ? ents[ents.length-1].v : p.current;
          const isSel  = selParam===p.id;
          return (
            <div key={p.id} onClick={()=>setSelParam(p.id)}
              style={{ background:isSel?p.colorDim:"var(--s1)",border:`1.5px solid ${isSel?p.color:"var(--bd)"}`,borderRadius:"var(--r)",padding:"13px 11px",cursor:"pointer",transition:"all .2s",textAlign:"center" }}>
              <div style={{ fontSize:22,marginBottom:5 }}>{p.icon}</div>
              <div style={{ fontSize:9.5,color:"var(--t3)",marginBottom:4,textTransform:"uppercase",letterSpacing:".07em" }}>{p.label}</div>
              <div style={{ fontSize:22,fontWeight:800,color:p.color,marginBottom:2 }}>{typeof latest==="number"?latest.toFixed(p.step<1?1:0):latest}</div>
              <div style={{ fontSize:9,color:"var(--t3)",marginBottom:6 }}>{p.unit}</div>
              <span className={`badge ${p.status==="Normal"?"b-green":p.status==="High"?"b-red":"b-yellow"}`} style={{ fontSize:9 }}>{p.status}</span>
            </div>
          );
        })}
      </div>

      {/* Trend chart */}
      <div style={{ display:"grid",gridTemplateColumns:"2fr 1fr",gap:16,marginBottom:20 }}>
        <div className="card">
          <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:14 }}>
            <div>
              <div style={{ fontSize:14,fontWeight:700 }}>{SP?.icon} {SP?.label} — Trend</div>
              <div style={{ fontSize:10,color:"var(--t3)",marginTop:2 }}>{spEntries.length} readings · Apr 2023 – Mar 2024</div>
            </div>
            <div style={{ display:"flex",background:"var(--s2)",borderRadius:"var(--rs)",border:"1px solid var(--bd)",overflow:"hidden" }}>
              {[["1m","1M"],["3m","3M"],["6m","6M"],["12m","1Y"]].map(([v,l])=>(
                <div key={v} onClick={()=>setTimeRange(v)} style={{ padding:"4px 10px",fontSize:11,fontWeight:700,cursor:"pointer",background:timeRange===v?"var(--pat)":"transparent",color:timeRange===v?"#1a0500":"var(--t2)",transition:"all .15s" }}>{l}</div>
              ))}
            </div>
          </div>
          <TrendChart entries={spEntries} color={SP?.color||"var(--pat)"} normal={SP?.normal||[60,100]} warnHigh={SP?.warnHigh||110} warnLow={SP?.warnLow||50} height={150} width={420} timeRange={timeRange}/>
          <div style={{ display:"flex",gap:14,marginTop:10,fontSize:10,color:"var(--t3)" }}>
            <span style={{ display:"flex",alignItems:"center",gap:4 }}><span style={{ width:14,height:2,background:SP?.color,borderRadius:1,display:"inline-block" }}/> Measured</span>
            <span>Shaded = normal zone · Dashed = range boundary</span>
          </div>
          {SP?.status!=="Normal" && (
            <div style={{ background:`${SP.color}18`,border:`1px solid ${SP.color}44`,borderRadius:"var(--rs)",padding:"8px 12px",marginTop:12,fontSize:11,color:SP.color }}>
              ⚠ Your current reading is {SP.status.toLowerCase()} — Normal range: {SP.ref}. Please consult your doctor.
            </div>
          )}
        </div>
        <div className="card">
          <div style={{ textAlign:"center",marginBottom:14 }}>
            <Gauge value={SP?.current||80} min={SP?.warnLow||50} max={SP?.warnHigh||110} color={SP?.color||"var(--pat)"} size={110}/>
            <div style={{ fontSize:26,fontWeight:800,color:SP?.color,marginTop:-6,lineHeight:1 }}>{SP?.current}</div>
            <div style={{ fontSize:11,color:"var(--t3)",marginTop:2 }}>{SP?.unit}</div>
          </div>
          {(() => {
            const now=new Date("2024-03-14"); const co=new Date(now);
            if(timeRange==="1m") co.setMonth(co.getMonth()-1);
            else if(timeRange==="3m") co.setMonth(co.getMonth()-3);
            else if(timeRange==="6m") co.setMonth(co.getMonth()-6);
            else co.setFullYear(co.getFullYear()-1);
            const re = spEntries.filter(e=>(e.date||"")>=co.toISOString().slice(0,10));
            return (
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:7,marginBottom:12 }}>
                {[["Min",re.length?Math.min(...re.map(e=>e.v)).toFixed(SP?.step<1?1:0):"—"],
                  ["Max",re.length?Math.max(...re.map(e=>e.v)).toFixed(SP?.step<1?1:0):"—"],
                  ["Avg",re.length?(re.reduce((a,b)=>a+b.v,0)/re.length).toFixed(SP?.step<1?1:0):"—"],
                  ["Ref",SP?.ref||"—"]].map(([k,v])=>(
                  <div key={k} style={{ background:"var(--s2)",borderRadius:"var(--rs)",padding:"8px 10px" }}>
                    <div style={{ fontSize:9,color:"var(--t3)",textTransform:"uppercase",letterSpacing:".07em",marginBottom:2 }}>{k} ({timeRange})</div>
                    <div style={{ fontSize:11.5,fontWeight:700 }}>{v}</div>
                  </div>
                ))}
              </div>
            );
          })()}
          <div style={{ fontSize:11,color:"var(--t2)",lineHeight:1.6 }}>{SP?.desc}</div>
        </div>
      </div>

      {/* All vital params summary */}
      <div className="card">
        <div style={{ fontSize:12,fontWeight:700,marginBottom:14 }}>All Vital Parameters Summary</div>
        <div style={{ overflowX:"auto" }}>
          <table>
            <thead><tr><th>Parameter</th><th>Latest</th><th>12M Min</th><th>12M Max</th><th>12M Avg</th><th>Trend</th><th>Status</th></tr></thead>
            <tbody>
              {HEALTH_PARAMS.map(p=>{
                const ents = ([...(INIT_DAILY[p.id]||[])]).sort((a,b)=>a.date.localeCompare(b.date));
                const latest = ents.length ? ents[ents.length-1].v : p.current;
                const mn = ents.length ? Math.min(...ents.map(e=>e.v)) : latest;
                const mx = ents.length ? Math.max(...ents.map(e=>e.v)) : latest;
                const av = ents.length ? ents.reduce((a,b)=>a+b.v,0)/ents.length : latest;
                const isHigh = latest>p.normal[1]; const isLow = latest<p.normal[0];
                const st = isHigh&&latest>p.warnHigh?"High":isLow&&latest<p.warnLow?"Low":isHigh?"Borderline":isLow?"Borderline":"Normal";
                return (
                  <tr key={p.id} onClick={()=>setSelParam(p.id)} style={{ cursor:"pointer",background:selParam===p.id?"var(--s2)":"transparent" }}>
                    <td><div style={{ display:"flex",alignItems:"center",gap:7 }}><span style={{ fontSize:15 }}>{p.icon}</span><span style={{ fontSize:12,fontWeight:600,color:"var(--tx)" }}>{p.label}</span></div></td>
                    <td><span style={{ fontWeight:800,color:p.color,fontSize:13 }}>{typeof latest==="number"?latest.toFixed(p.step<1?1:0):latest}</span><span style={{ fontSize:10,color:"var(--t3)",marginLeft:3 }}>{p.unit}</span></td>
                    <td style={{ fontSize:11,color:"var(--t2)" }}>{mn.toFixed(p.step<1?1:0)}</td>
                    <td style={{ fontSize:11,color:"var(--t2)" }}>{mx.toFixed(p.step<1?1:0)}</td>
                    <td style={{ fontSize:11,color:"var(--t2)" }}>{av.toFixed(p.step<1?1:0)}</td>
                    <td><Sparkline values={ents.length>1?ents.map(e=>e.v):p.values} color={p.color} width={80} height={22}/></td>
                    <td><span className={`badge ${st==="Normal"?"b-green":st==="Low"||st==="High"?"b-red":"b-yellow"}`}>{st}</span></td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   ADMIN — ALL APPOINTMENTS SCHEDULE
═══════════════════════════════════════════════════════════════════════════ */
function AdminSchedule({ appointments=[], setAppointments }) {
  const [search,     setSearch]     = useState("");
  const [selAppt,    setSelAppt]    = useState(null);
  const [filterDoc,  setFilterDoc]  = useState("All");
  const [filterSt,   setFilterSt]   = useState("All");
  const [filterUrg,  setFilterUrg]  = useState("All");

  const docs   = ["All", ...new Set(appointments.map(a=>a.doctor).filter(Boolean))];
  const filtered = appointments.filter(a => {
    const q = search.toLowerCase();
    const matchQ  = !q || a.patient?.toLowerCase().includes(q) || a.doctor?.toLowerCase().includes(q) || a.reason?.toLowerCase().includes(q) || (a.ref||"").toLowerCase().includes(q);
    const matchD  = filterDoc==="All" || a.doctor===filterDoc;
    const matchS  = filterSt==="All"  || a.status===filterSt;
    const matchU  = filterUrg==="All" || a.urgency===filterUrg;
    return matchQ && matchD && matchS && matchU;
  }).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));

  function markStatus(id, status) {
    if (setAppointments) setAppointments(prev=>prev.map(a=>a.id===id?{...a,status}:a));
    setSelAppt(prev=>prev?.id===id?{...prev,status}:prev);
  }

  const urgBadge = u => u==="critical" ? <span className="badge b-red" style={{fontSize:9}}>🔴 Critical</span>
                      : u==="medium"   ? <span className="badge b-yellow" style={{fontSize:9}}>🟡 Medium</span>
                                       : <span className="badge b-green" style={{fontSize:9}}>🟢 Normal</span>;

  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>All Appointments</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:18 }}>Hospital-wide appointment register — all doctors and patients</div>

      {/* Stats */}
      <div style={{ display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:12,marginBottom:18 }}>
        <InfoCard icon="📅" title="Total"     value={appointments.length} sub="All appointments"     color="var(--admin)" dim="var(--adim)"/>
        <InfoCard icon="⏳" title="Scheduled" value={appointments.filter(a=>a.status==="Scheduled").length}  sub="Upcoming"            color="var(--doc)"   dim="var(--ddim)"/>
        <InfoCard icon="✅" title="Completed" value={appointments.filter(a=>a.status==="Completed").length}  sub="Done"                color="var(--doc)"   dim="var(--ddim)"/>
        <InfoCard icon="🚨" title="Emergency" value={appointments.filter(a=>a.urgency==="critical").length}  sub="Critical priority"   color="var(--danger)" dim="rgba(255,90,90,.12)"/>
      </div>

      {/* Filters */}
      <div style={{ display:"flex",gap:10,flexWrap:"wrap",marginBottom:14,alignItems:"center" }}>
        <div style={{ display:"flex",alignItems:"center",gap:7,background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:"var(--rs)",padding:"6px 10px",flex:1,minWidth:200 }}>
          <span style={{ fontSize:13,color:"var(--t3)" }}>🔍</span>
          <input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search patient, doctor, reason, ref…"
            style={{ background:"none",border:"none",outline:"none",color:"var(--tx)",fontSize:12,fontFamily:"var(--ff)",width:"100%" }}/>
          {search&&<span onClick={()=>setSearch("")} style={{ cursor:"pointer",color:"var(--t3)",fontSize:14 }}>✕</span>}
        </div>
        <select className="fi" value={filterDoc} onChange={e=>setFilterDoc(e.target.value)} style={{ width:"auto",padding:"6px 10px" }}>
          {docs.map(d=><option key={d}>{d}</option>)}
        </select>
        <select className="fi" value={filterSt} onChange={e=>setFilterSt(e.target.value)} style={{ width:"auto",padding:"6px 10px" }}>
          {["All","Scheduled","Completed","Cancelled"].map(s=><option key={s}>{s}</option>)}
        </select>
        <select className="fi" value={filterUrg} onChange={e=>setFilterUrg(e.target.value)} style={{ width:"auto",padding:"6px 10px" }}>
          {["All","normal","medium","critical"].map(u=><option key={u}>{u==="All"?"All Urgencies":u.charAt(0).toUpperCase()+u.slice(1)}</option>)}
        </select>
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"1fr 340px",gap:16 }}>
        {/* Table */}
        <div className="card" style={{ padding:0,overflow:"hidden" }}>
          <div style={{ overflowX:"auto" }}>
            <table>
              <thead><tr><th>Ref</th><th>Patient</th><th>Doctor</th><th>Date & Time</th><th>Reason</th><th>Urgency</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                {filtered.length===0 && (
                  <tr><td colSpan={8}><div className="empty-state" style={{ padding:"24px 0" }}><div className="empty-icon">📅</div><div>No appointments match</div></div></td></tr>
                )}
                {filtered.map(a=>(
                  <tr key={a.id} style={{ cursor:"pointer",background:selAppt?.id===a.id?"var(--adim)":"transparent" }} onClick={()=>setSelAppt(selAppt?.id===a.id?null:a)}>
                    <td><span className="mono" style={{ fontSize:10,color:"var(--admin)" }}>{a.ref||a.id}</span></td>
                    <td className="td-primary">{a.patient}</td>
                    <td style={{ fontSize:11,color:"var(--t2)" }}>{a.doctor}</td>
                    <td>
                      <div style={{ fontWeight:600,fontSize:12 }}>{a.date}</div>
                      <div style={{ fontSize:10,color:"var(--t3)" }}>{a.time}</div>
                    </td>
                    <td style={{ fontSize:11,color:"var(--t2)",maxWidth:160 }}>{a.reason}</td>
                    <td>{urgBadge(a.urgency)}</td>
                    <td>{statusBadge(a.status)}</td>
                    <td>
                      <div style={{ display:"flex",gap:5 }}>
                        {a.status==="Scheduled" && <button className="btn btn-outline btn-xs" onClick={e=>{e.stopPropagation();markStatus(a.id,"Completed");}}>✓</button>}
                        {a.status==="Scheduled" && <button className="btn btn-outline btn-xs" style={{ color:"var(--danger)" }} onClick={e=>{e.stopPropagation();markStatus(a.id,"Cancelled");}}>✕</button>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail panel */}
        {selAppt ? (
          <div className="card" style={{ position:"sticky",top:0,height:"fit-content" }}>
            <div className="card-hd"><span className="card-title">Detail</span>{statusBadge(selAppt.status)}</div>
            <div style={{ fontSize:16,fontWeight:700,marginBottom:4 }}>{selAppt.patient}</div>
            <div style={{ fontSize:11,color:"var(--t2)",marginBottom:12 }}>{selAppt.doctor} · {selAppt.spec}</div>
            <div className="sep"/>
            {[
              ["Date",    selAppt.date],
              ["Time",    selAppt.time],
              ["Room",    selAppt.room||"—"],
              ["Type",    selAppt.type],
              ["Reason",  selAppt.reason],
              ["Urgency", selAppt.urgency==="critical"?"🔴 Critical":selAppt.urgency==="medium"?"🟡 Medium":"🟢 Normal"],
              ["Ref",     selAppt.ref||selAppt.id],
              ["Booked",  selAppt.bookedAt||"—"],
            ].map(([k,v])=>(
              <div key={k} style={{ display:"flex",justifyContent:"space-between",padding:"5px 0",borderBottom:"1px solid var(--bd)",fontSize:12 }}>
                <span style={{ color:"var(--t3)" }}>{k}</span>
                <span style={{ fontWeight:600,textAlign:"right",maxWidth:180 }}>{v}</span>
              </div>
            ))}
            {selAppt.reqNo && (
              <div style={{ marginTop:12,padding:"10px 12px",background:"rgba(255,90,90,.08)",borderRadius:"var(--rs)",border:"1px solid rgba(255,90,90,.2)" }}>
                <div style={{ fontSize:10,color:"var(--t3)",marginBottom:3,textTransform:"uppercase",letterSpacing:".07em" }}>Emergency Req. No.</div>
                <div className="mono" style={{ fontWeight:700,color:"var(--danger)",fontSize:14 }}>{selAppt.reqNo}</div>
              </div>
            )}
            {selAppt.ptId && (
              <div style={{ marginTop:10,padding:"8px 10px",background:"var(--adim)",borderRadius:"var(--rs)",border:"1px solid rgba(79,142,255,.2)",fontSize:11 }}>
                <span style={{ color:"var(--t3)" }}>Patient ID: </span>
                <span style={{ fontWeight:700,color:"var(--admin)" }}>{selAppt.ptId}</span>
              </div>
            )}
            {selAppt.status==="Scheduled" && (
              <div style={{ display:"flex",gap:7,marginTop:14 }}>
                <button className="btn btn-primary btn-sm" style={{ flex:1,justifyContent:"center" }} onClick={()=>markStatus(selAppt.id,"Completed")}>✓ Complete</button>
                <button className="btn btn-outline btn-sm" style={{ color:"var(--danger)",borderColor:"rgba(255,90,90,.2)" }} onClick={()=>markStatus(selAppt.id,"Cancelled")}>✕ Cancel</button>
              </div>
            )}
          </div>
        ) : (
          <div className="card" style={{ display:"flex",alignItems:"center",justifyContent:"center",minHeight:200 }}>
            <div className="empty-state"><div className="empty-icon">📅</div><div>Select a row</div></div>
          </div>
        )}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   PATIENT — UPLOAD DOCUMENTS & AI ANALYSIS
═══════════════════════════════════════════════════════════════════════════ */
function PatientUpload() {
  const [uploads,    setUploads]    = useState([]);
  const [analyzing,  setAnalyzing]  = useState(null);   // id of doc being analyzed
  const [dragOver,   setDragOver]   = useState(false);
  const [selDoc,     setSelDoc]     = useState(null);
  const [toast,      setToast]      = useState(null);
  const fileRef  = useRef();
  const toastRef = useRef();

  function showMsg(msg, color="var(--pat)") {
    clearTimeout(toastRef.current);
    setToast({msg,color});
    toastRef.current = setTimeout(()=>setToast(null),3500);
  }

  // Convert file to base64
  async function toBase64(file) {
    return new Promise((res,rej)=>{
      const r = new FileReader();
      r.onload  = ()=>res(r.result.split(",")[1]);
      r.onerror = ()=>rej(new Error("Read failed"));
      r.readAsDataURL(file);
    });
  }

  // Determine if file is an image (for vision API) or a pdf
  function isImageFile(file) {
    return file.type.startsWith("image/");
  }
  function isPdfFile(file) {
    return file.type === "application/pdf";
  }

  // Call Claude to analyze the document
  async function analyzeDocument(doc) {
    setAnalyzing(doc.id);
    try {
      const messages = [];
      if (doc.base64 && (isImageFile(doc.fileObj) || isPdfFile(doc.fileObj))) {
        // Use vision for images and PDFs
        const mediaType = doc.fileObj.type;
        const contentType = isPdfFile(doc.fileObj) ? "document" : "image";
        messages.push({
          role: "user",
          content: [
            {
              type: contentType,
              source: {
                type: "base64",
                media_type: mediaType,
                data: doc.base64,
              }
            },
            {
              type: "text",
              text: `You are a medical document analyzer helping a patient named Arundhati Sharma (42F, Hypertension, PT-001) understand their medical document.

Analyze this ${doc.docType === "prescription" ? "prescription" : "medical report"} and provide:

1. **Document Type** – What kind of document is this?
2. **Key Findings** – List the most important findings, values, or medicines in 3–6 bullet points
3. **Plain English Summary** – Explain what this document means in simple, patient-friendly language (2–3 sentences)
4. **Action Items** – What should the patient do based on this? (1–3 points)
5. **Urgency Level** – Normal / Monitor / Urgent (with one sentence reason)
6. **Medicines Identified** (if prescription) – List each medicine with dose and purpose
7. **Abnormal Values** (if lab report) – Highlight any values outside normal range with the normal range shown

Format each section with the bold heading followed by the content. Keep language simple and reassuring. Do not diagnose — only explain what is written in the document.`
            }
          ]
        });
      } else {
        // Text-only fallback for unsupported types
        messages.push({
          role: "user",
          content: `The patient uploaded a file named "${doc.name}" (${doc.docType}) but it cannot be read directly. Generate a helpful placeholder analysis explaining what this type of document typically contains and what the patient should look for. Keep it brief and patient-friendly.`
        });
      }

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages,
        })
      });

      const data = await response.json();
      const text = data.content?.map(c=>c.text||"").join("\n").trim() ||
                   "Analysis unavailable. Please try again.";

      setUploads(prev=>prev.map(u=>u.id===doc.id ? {...u, analysis:text, analyzed:true} : u));
      setSelDoc(d=>d?.id===doc.id ? {...d, analysis:text, analyzed:true} : d);
      showMsg("Analysis complete!", "var(--doc)");
    } catch(e) {
      const errMsg = `Analysis failed: ${e.message}. Please try uploading again.`;
      setUploads(prev=>prev.map(u=>u.id===doc.id ? {...u, analysis:errMsg, analyzed:true, error:true} : u));
      showMsg("Analysis failed. Check your connection.", "var(--danger)");
    } finally {
      setAnalyzing(null);
    }
  }

  async function handleFiles(files) {
    const allowed = Array.from(files).filter(f =>
      f.type.startsWith("image/") || f.type==="application/pdf" || f.type.startsWith("text/")
    );
    if (!allowed.length) { showMsg("Please upload images (JPG, PNG) or PDF files", "var(--warn)"); return; }

    for (const file of allowed.slice(0,5)) {
      const id      = Date.now() + Math.random().toString(36).slice(2);
      const isImg   = file.type.startsWith("image/");
      const isPdf   = file.type==="application/pdf";
      let base64    = null;
      if (isImg || isPdf) {
        try { base64 = await toBase64(file); } catch(_) {}
      }
      const preview = isImg && base64 ? `data:${file.type};base64,${base64}` : null;
      const newDoc  = {
        id, name: file.name, size: file.size, fileObj: file,
        docType: guessDocType(file.name),
        base64, preview,
        uploadedAt: new Date().toLocaleTimeString("en-IN", {hour:"2-digit",minute:"2-digit"}),
        analyzed: false, analysis: null, error: false,
      };
      setUploads(prev=>[...prev, newDoc]);
      setSelDoc(newDoc);
    }
    showMsg(`${Math.min(allowed.length,5)} file(s) added. Click "Analyze" to get AI summary.`);
  }

  function guessDocType(name) {
    const n = name.toLowerCase();
    if (n.includes("prescri") || n.includes("rx") || n.includes("medicine")) return "prescription";
    if (n.includes("lab") || n.includes("blood") || n.includes("test") || n.includes("report")) return "lab-report";
    if (n.includes("xray") || n.includes("scan") || n.includes("mri") || n.includes("ct")) return "imaging";
    if (n.includes("discharge") || n.includes("summary")) return "discharge-summary";
    return "medical-document";
  }

  const DOC_TYPE_LABELS = {
    "prescription":       { label:"Prescription",        icon:"📝", color:"var(--pat)" },
    "lab-report":         { label:"Lab Report",          icon:"🧪", color:"var(--admin)" },
    "imaging":            { label:"Imaging / Scan",       icon:"🩻", color:"var(--purple)" },
    "discharge-summary":  { label:"Discharge Summary",   icon:"📄", color:"var(--doc)" },
    "medical-document":   { label:"Medical Document",    icon:"📋", color:"var(--gray)" },
  };

  function formatSize(bytes) {
    return bytes > 1024*1024 ? (bytes/1024/1024).toFixed(1)+" MB" : Math.round(bytes/1024)+" KB";
  }

  function showToast(msg, color="var(--green)") {
    clearTimeout(toastRef.current);
    setToast({ msg, color });
    setTimeout(() => setToast(null), 3000);
  }

  // Render the AI analysis text with simple markdown-like formatting
  function renderAnalysis(text) {
    return text.split("\n").map((line,i)=>{
      if (line==null || !line.trim()) return <div key={i} style={{ height:8 }}/>;
      // Bold headings: **Heading**
      if (/^\*\*(.+)\*\*/.test(line)) {
        const heading = line.match(/^\*\*(.+?)\*\*/)[1];
        return (
          <div key={i} style={{ fontSize:12,fontWeight:700,color:"var(--pat)",marginTop:12,marginBottom:4,textTransform:"none" }}>
            {heading}
          </div>
        );
      }
      // Bullet points
      if (line.trim().startsWith("- ") || line.trim().startsWith("• ")) {
        return (
          <div key={i} style={{ display:"flex",gap:8,marginBottom:4,paddingLeft:8 }}>
            <span style={{ color:"var(--pat)",flexShrink:0,marginTop:1 }}>•</span>
            <span style={{ fontSize:12,color:"var(--t2)",lineHeight:1.6 }}>{line.replace(/^[-•]\s*/,"").replace(/\*\*(.+?)\*\*/g,(_,m)=>`${m}`)}</span>
          </div>
        );
      }
      // Numbered
      if (/^\d+\.\s/.test(line.trim())) {
        return (
          <div key={i} style={{ display:"flex",gap:8,marginBottom:4,paddingLeft:8 }}>
            <span style={{ color:"var(--pat)",flexShrink:0,fontSize:11,minWidth:16 }}>{line.trim().match(/^\d+/)[0]}.</span>
            <span style={{ fontSize:12,color:"var(--t2)",lineHeight:1.6 }}>{line.replace(/^\d+\.\s*/,"")}</span>
          </div>
        );
      }
      // Normal text — inline bold support
      const parts = line.split(/\*\*(.+?)\*\*/);
      return (
        <div key={i} style={{ fontSize:12,color:"var(--t2)",lineHeight:1.7,marginBottom:3 }}>
          {parts.map((p,j)=>j%2===0 ? p : <strong key={j} style={{ color:"var(--tx)" }}>{p}</strong>)}
        </div>
      );
    });
  }

  return (
    <div>
      <div style={{ fontSize:19,fontWeight:700,marginBottom:4 }}>Upload Documents</div>
      <div style={{ fontSize:11,color:"var(--t3)",marginBottom:20 }}>
        Upload prescriptions and medical reports — AI will analyze and summarize them for you
      </div>

      <div style={{ display:"grid",gridTemplateColumns:"300px 1fr",gap:16,minHeight:"65vh" }}>

        {/* ── Left: upload + file list ── */}
        <div>
          {/* Drop zone */}
          <div
            onDragOver={e=>{e.preventDefault();setDragOver(true);}}
            onDragLeave={()=>setDragOver(false)}
            onDrop={e=>{e.preventDefault();setDragOver(false);handleFiles(e.dataTransfer.files);}}
            onClick={()=>fileRef.current.click()}
            style={{ border:`2px dashed ${dragOver?"var(--pat)":"var(--bd)"}`, borderRadius:"var(--r)", padding:"28px 20px", textAlign:"center", cursor:"pointer", transition:"all .2s", background:dragOver?"var(--pdim)":"var(--s1)", marginBottom:14 }}>
            <div style={{ fontSize:36,marginBottom:10 }}>📤</div>
            <div style={{ fontSize:13,fontWeight:600,marginBottom:4,color:dragOver?"var(--pat)":"var(--tx)" }}>
              {dragOver ? "Drop files here" : "Click or drag to upload"}
            </div>
            <div style={{ fontSize:11,color:"var(--t3)",lineHeight:1.6 }}>
              Prescriptions · Lab reports · Scans<br/>
              JPG, PNG, PDF · Max 10MB per file
            </div>
            <input ref={fileRef} type="file" multiple accept="image/*,.pdf" style={{ display:"none" }}
              onChange={e=>handleFiles(e.target.files)} />
          </div>

          {/* Document type quick-select buttons */}
          <div style={{ display:"flex",gap:6,flexWrap:"wrap",marginBottom:14 }}>
            {Object.entries(DOC_TYPE_LABELS).slice(0,4).map(([k,v])=>(
              <span key={k} style={{ background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:"var(--rs)",padding:"4px 9px",fontSize:10.5,color:"var(--t2)",cursor:"default" }}>
                {v.icon} {v.label}
              </span>
            ))}
          </div>

          {/* File list */}
          {uploads.length===0 ? (
            <div className="card" style={{ textAlign:"center",padding:"24px 16px" }}>
              <div style={{ fontSize:28,marginBottom:8,opacity:.4 }}>📁</div>
              <div style={{ fontSize:12,color:"var(--t3)" }}>No files uploaded yet</div>
            </div>
          ) : (
            <div>
              {/* Clear all button */}
              <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10 }}>
                <div style={{ fontSize:11,color:"var(--t3)" }}>{uploads.length} file{uploads.length!==1?"s":""} · {uploads.filter(u=>u.analyzed).length} analyzed</div>
                <button className="btn btn-outline btn-xs" style={{ color:"var(--danger)",borderColor:"rgba(255,90,90,.2)",fontSize:10 }}
                  onClick={()=>{ setUploads([]); setSelDoc(null); showMsg("All files removed","var(--danger)"); }}>
                  🗑 Clear All
                </button>
              </div>

            {uploads.map(doc=>{
              const dt = DOC_TYPE_LABELS[doc.docType];
              const isSel = selDoc?.id===doc.id;
              return (
                <div key={doc.id} onClick={()=>setSelDoc(doc)}
                  style={{ background:isSel?"var(--pdim)":"var(--s1)", border:`1.5px solid ${isSel?"var(--pat)":"var(--bd)"}`, borderRadius:"var(--r)", padding:"12px 14px", cursor:"pointer", transition:"all .15s", marginBottom:8 }}>
                  <div style={{ display:"flex",alignItems:"center",gap:10 }}>
                    <div style={{ width:38,height:38,borderRadius:9,background:"var(--s3)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:18,flexShrink:0,overflow:"hidden" }}>
                      {doc.preview ? <img src={doc.preview} style={{ width:"100%",height:"100%",objectFit:"cover" }}/> : dt?.icon}
                    </div>
                    <div style={{ flex:1,overflow:"hidden" }}>
                      <div style={{ fontSize:12.5,fontWeight:600,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis" }}>{doc.name}</div>
                      <div style={{ fontSize:10,color:"var(--t3)" }}>{dt?.label} · {formatSize(doc.size)} · {doc.uploadedAt}</div>
                    </div>
                    <div style={{ flexShrink:0,display:"flex",flexDirection:"column",gap:3,alignItems:"flex-end" }}>
                      {analyzing===doc.id && <span className="badge b-blue" style={{ fontSize:9 }}>Analyzing…</span>}
                      {doc.analyzed && !doc.error && <span className="badge b-green" style={{ fontSize:9 }}>✓ Done</span>}
                      {doc.error && <span className="badge b-red" style={{ fontSize:9 }}>Error</span>}
                      {!doc.analyzed && analyzing!==doc.id && <span className="badge b-gray" style={{ fontSize:9 }}>Pending</span>}
                      {/* Per-card remove button */}
                      <button
                        className="btn btn-outline btn-xs"
                        style={{ color:"var(--danger)",borderColor:"rgba(255,90,90,.2)",fontSize:9,padding:"2px 6px",marginTop:2 }}
                        onClick={e=>{
                          e.stopPropagation();
                          setUploads(p=>p.filter(u=>u.id!==doc.id));
                          if (selDoc?.id===doc.id) setSelDoc(null);
                          showMsg(`"${doc.name}" removed`,"var(--danger)");
                        }}>
                        ✕
                      </button>
                    </div>
                  </div>

                  {/* Change doc type */}
                  {isSel && (
                    <div style={{ marginTop:10 }}>
                      <div style={{ fontSize:9.5,color:"var(--t3)",marginBottom:5 }}>Document type:</div>
                      <div style={{ display:"flex",gap:5,flexWrap:"wrap" }}>
                        {Object.entries(DOC_TYPE_LABELS).map(([k,v])=>(
                          <span key={k} onClick={e=>{e.stopPropagation();setUploads(prev=>prev.map(u=>u.id===doc.id?{...u,docType:k}:u));setSelDoc(d=>({...d,docType:k}));}}
                            style={{ padding:"3px 7px",borderRadius:4,border:`1px solid ${doc.docType===k?"var(--pat)":"var(--bd)"}`,background:doc.docType===k?"var(--pdim)":"var(--s2)",cursor:"pointer",fontSize:10,color:doc.docType===k?"var(--pat)":"var(--t3)",transition:"all .12s" }}>
                            {v.icon} {v.label}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            </div>
          )}
        </div>

        {/* ── Right: analysis panel ── */}
        <div>
          {selDoc ? (
            <div>
              {/* Doc header */}
              <div style={{ background:"linear-gradient(135deg,rgba(255,112,67,.1),rgba(255,112,67,.02))",border:"1px solid rgba(255,112,67,.2)",borderRadius:"var(--r)",padding:"16px 20px",marginBottom:14,display:"flex",gap:14,alignItems:"center" }}>
                {selDoc.preview
                  ? <img src={selDoc.preview} style={{ width:56,height:56,borderRadius:10,objectFit:"cover",flexShrink:0,border:"1px solid var(--bd)" }}/>
                  : <div style={{ width:56,height:56,borderRadius:10,background:"var(--pdim)",display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0 }}>{DOC_TYPE_LABELS[selDoc.docType]?.icon||"📄"}</div>
                }
                <div style={{ flex:1 }}>
                  <div style={{ fontSize:16,fontWeight:700,marginBottom:3 }}>{selDoc.name}</div>
                  <div style={{ fontSize:11,color:"var(--t2)",marginBottom:5 }}>
                    {DOC_TYPE_LABELS[selDoc.docType]?.label} · {formatSize(selDoc.size)} · Uploaded {selDoc.uploadedAt}
                  </div>
                  <div style={{ display:"flex",gap:7 }}>
                    <span className={`badge ${selDoc.analyzed&&!selDoc.error?"b-green":analyzing===selDoc.id?"b-blue":"b-gray"}`}>
                      {analyzing===selDoc.id?"🔄 Analyzing…":selDoc.analyzed&&!selDoc.error?"✓ Analyzed":"Pending analysis"}
                    </span>
                  </div>
                </div>
                <div style={{ display:"flex",gap:8,flexShrink:0 }}>
                  {!selDoc.analyzed && analyzing!==selDoc.id && (
                    <button className="btn btn-pat btn-sm" onClick={()=>analyzeDocument(selDoc)}>
                      🔍 Analyze with AI
                    </button>
                  )}
                  {selDoc.analyzed && (
                    <button className="btn btn-outline btn-sm" onClick={()=>analyzeDocument(selDoc)}>
                      🔄 Re-analyze
                    </button>
                  )}
                  <button className="btn btn-outline btn-sm" onClick={()=>{setUploads(p=>p.filter(u=>u.id!==selDoc.id));setSelDoc(null);showMsg("File removed","var(--danger)");}}>
                    ✕ Remove
                  </button>
                </div>
              </div>

              {/* Analysis output */}
              {analyzing===selDoc.id ? (
                <div className="card" style={{ textAlign:"center",padding:"48px 20px" }}>
                  <div style={{ fontSize:40,marginBottom:16 }}>🧠</div>
                  <div style={{ fontSize:15,fontWeight:600,marginBottom:8,color:"var(--pat)" }}>Analyzing your document…</div>
                  <div style={{ fontSize:12,color:"var(--t2)",marginBottom:20 }}>Claude AI is reading and summarizing your {DOC_TYPE_LABELS[selDoc.docType]?.label.toLowerCase()}</div>
                  <div style={{ display:"flex",justifyContent:"center",gap:6 }}>
                    {["Scanning content","Identifying key values","Generating summary"].map((s,i)=>(
                      <span key={i} className="badge b-blue" style={{ fontSize:10,animationDelay:`${i*0.3}s` }}>{s}</span>
                    ))}
                  </div>
                </div>
              ) : selDoc.analyzed ? (
                <div>
                  {/* Summary card */}
                  <div className="card" style={{ borderLeft:`3px solid ${selDoc.error?"var(--danger)":"var(--pat)"}`,marginBottom:14 }}>
                    <div style={{ display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:14 }}>
                      <div style={{ fontSize:13,fontWeight:700 }}>🧠 AI Analysis Summary</div>
                      <div style={{ display:"flex",gap:7 }}>
                        <span className="badge b-orange" style={{ fontSize:9 }}>Claude AI</span>
                        <span className="badge b-gray" style={{ fontSize:9 }}>Not a diagnosis</span>
                      </div>
                    </div>
                    <div style={{ background:"var(--s2)",borderRadius:"var(--rs)",padding:"14px 16px",border:"1px solid var(--bd)" }}>
                      {renderAnalysis(selDoc.analysis)}
                    </div>
                    <div style={{ marginTop:12,padding:"8px 12px",background:"rgba(255,179,71,.08)",borderRadius:"var(--rs)",border:"1px solid rgba(255,179,71,.2)",fontSize:11,color:"var(--warn)",lineHeight:1.5 }}>
                      ⚠️ This AI summary is for informational purposes only. It does not replace professional medical advice. Always consult your doctor for diagnosis and treatment decisions.
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div style={{ display:"flex",gap:10,flexWrap:"wrap" }}>
                    <button className="btn btn-pat btn-sm" onClick={()=>showToast("Sharing with Dr. Rohan Mehta…","var(--doc)")}>
                      📨 Share with Doctor
                    </button>
                    <button className="btn btn-outline btn-sm" onClick={()=>showToast("Saving to My Reports…")}>
                      💾 Save to Reports
                    </button>
                    <button className="btn btn-outline btn-sm" onClick={()=>{
                      const el = document.createElement("a");
                      const blob = new Blob([selDoc.analysis],{type:"text/plain"});
                      el.href = URL.createObjectURL(blob);
                      el.download = `Analysis_${selDoc.name.replace(/\.[^.]+$/,"")}.txt`;
                      el.click();
                    }}>
                      📥 Download Summary
                    </button>
                  </div>
                </div>
              ) : (
                /* Not yet analyzed */
                <div className="card" style={{ textAlign:"center",padding:"40px 24px" }}>
                  <div style={{ fontSize:42,marginBottom:14 }}>🔍</div>
                  <div style={{ fontSize:15,fontWeight:600,marginBottom:8 }}>Ready to Analyze</div>
                  <div style={{ fontSize:12,color:"var(--t2)",marginBottom:22,lineHeight:1.7,maxWidth:380,margin:"0 auto 22px" }}>
                    Click <strong>Analyze with AI</strong> to have Claude read your {DOC_TYPE_LABELS[selDoc.docType]?.label.toLowerCase()} and generate a plain-English summary with key findings, action items and any abnormal values.
                  </div>
                  <div style={{ display:"flex",gap:10,justifyContent:"center",flexWrap:"wrap",marginBottom:24 }}>
                    {["Key findings extracted","Plain English summary","Medicines identified","Abnormal values flagged"].map(f=>(
                      <span key={f} style={{ background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:"var(--rs)",padding:"5px 11px",fontSize:11,color:"var(--t2)" }}>✓ {f}</span>
                    ))}
                  </div>
                  <button className="btn btn-pat" onClick={()=>analyzeDocument(selDoc)}>
                    🔍 Analyze with AI →
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="card" style={{ display:"flex",alignItems:"center",justifyContent:"center",minHeight:400,flexDirection:"column",gap:14 }}>
              <div style={{ fontSize:48,opacity:.3 }}>📄</div>
              <div style={{ fontSize:14,fontWeight:600,color:"var(--t2)" }}>Upload a document to get started</div>
              <div style={{ fontSize:12,color:"var(--t3)",textAlign:"center",maxWidth:320,lineHeight:1.6 }}>
                Drag and drop or click the upload area to add your prescription or medical report. Claude AI will analyze it and give you a clear summary.
              </div>
              <div style={{ display:"grid",gridTemplateColumns:"1fr 1fr",gap:10,marginTop:10,width:"100%",maxWidth:340 }}>
                {[
                  {icon:"📝",t:"Prescription",s:"Medicines, doses & duration"},
                  {icon:"🧪",t:"Lab Report",  s:"Blood tests & abnormal values"},
                  {icon:"🩻",t:"Scan / X-Ray", s:"Imaging report summary"},
                  {icon:"📄",t:"Discharge",    s:"Hospital discharge notes"},
                ].map(c=>(
                  <div key={c.t} style={{ background:"var(--s2)",border:"1px solid var(--bd)",borderRadius:"var(--r)",padding:"12px 14px" }}>
                    <div style={{ fontSize:22,marginBottom:5 }}>{c.icon}</div>
                    <div style={{ fontSize:12,fontWeight:600,marginBottom:2 }}>{c.t}</div>
                    <div style={{ fontSize:10.5,color:"var(--t3)" }}>{c.s}</div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {toast && <div className="toast" style={{ borderLeftColor:toast.color }}><span>{toast.color==="var(--doc)"?"✅":toast.color==="var(--danger)"?"❌":"📤"}</span><span>{toast.msg}</span></div>}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════════════════
   NAV CONFIGS
═══════════════════════════════════════════════════════════════════════════ */
const NAV = {
  admin: [
    { id:"dash",        icon:"🏠", label:"Overview",          section:"Dashboard"      },
    { id:"patients",    icon:"👥", label:"All Patients",       section:"Patient Mgmt",  badge:true },
    { id:"schedule",    icon:"📅", label:"Appointments",       section:"Patient Mgmt"   },
    { id:"medicines",   icon:"💊", label:"Medicines",           section:"Patient Mgmt"   },
    { id:"reports",     icon:"📋", label:"Medical Reports",    section:"Patient Mgmt"   },
    { id:"book",        icon:"📆", label:"Book Appointment",   section:"Patient Mgmt"   },
    { id:"billing",     icon:"💰", label:"Billing & Invoices", section:"Patient Mgmt"   },
    { id:"labtests",    icon:"🔬", label:"Lab Tests",          section:"Patient Mgmt"   },
    { id:"doctors",     icon:"🩺", label:"All Doctors",        section:"Doctor Mgmt"    },
    { id:"doc-leave",   icon:"🗓", label:"Leave Requests",     section:"Doctor Mgmt"    },
    { id:"analytics",   icon:"📊", label:"System Analytics",   section:"System"         },
    { id:"beds",        icon:"🛏", label:"Bed Management",     section:"System"         },
    { id:"inventory",   icon:"📦", label:"Inventory",          section:"System"         },
    { id:"audit",       icon:"🛡", label:"Audit Logs",         section:"System"         },
    { id:"settings",    icon:"⚙️", label:"Settings",           section:"System"         },
  ],
  doctor: [
    { id:"dash",        icon:"🏠", label:"Dashboard",          section:"Overview"       },
    { id:"schedule",    icon:"📅", label:"My Schedule",        section:"Clinical",      badge:true },
    { id:"patients",    icon:"👥", label:"My Patients",        section:"Clinical"       },
    { id:"prescriptions",icon:"📝",label:"Prescriptions",      section:"Clinical"       },
    { id:"lab-orders",  icon:"🔬", label:"Lab Orders",         section:"Clinical"       },
    { id:"analytics",   icon:"📊", label:"My Analytics",       section:"Insights"       },
    { id:"earnings",    icon:"💵", label:"Earnings",           section:"Insights"       },
    { id:"leave",       icon:"🏖", label:"Leave & Availability",section:"Profile"       },
    { id:"profile",     icon:"👤", label:"My Profile",         section:"Profile"        },
  ],
  patient: [
    { id:"dash",        icon:"🏠", label:"My Dashboard",       section:"Overview"       },
    { id:"reports",     icon:"📋", label:"My Reports",         section:"Health",        badge:true },
    { id:"medicines",   icon:"💊", label:"Medicines",           section:"Health"         },
    { id:"vitals",      icon:"❤️", label:"My Vitals",           section:"Health"         },
    { id:"upload",      icon:"📤", label:"Upload Documents",   section:"Health"         },
    { id:"book",        icon:"📆", label:"Book Appointment",   section:"Services"       },
    { id:"billing-pat", icon:"🧾", label:"Bills & Payments",   section:"Services"       },
    { id:"lab-results", icon:"🔬", label:"Lab Results",        section:"Services"       },
    { id:"feedback",    icon:"⭐", label:"Feedback",            section:"Services"       },
  ],
};

const ROLE_COLORS = {
  admin:   { accent:"var(--admin)", dim:"var(--adim)", pillCls:"b-blue",   sbBg:"#070f1c",   activeBg:"var(--adim)",  activeC:"var(--admin)" },
  doctor:  { accent:"var(--doc)",   dim:"var(--ddim)", pillCls:"b-green",  sbBg:"#031710",   activeBg:"var(--ddim)",  activeC:"var(--doc)"   },
  patient: { accent:"var(--pat)",   dim:"var(--pdim)", pillCls:"b-orange", sbBg:"#160a04",   activeBg:"var(--pdim)",  activeC:"var(--pat)"   },
};

/* ═══════════════════════════════════════════════════════════════════════════
   ROOT APP
═══════════════════════════════════════════════════════════════════════════ */
export default function App() {
  const [authUser, setAuthUser] = useState(null);
  const [page,     setPage]     = useState("dash");
  const [patients, setPatients] = useState(INITIAL_PATIENTS);
  const [meds,     setMeds]     = useState(MY_MEDS);
  const [toast,    setToast]    = useState(null);
  const [appointments, setAppointments] = useState([
    { id:"APT-000001", patient:"Arundhati Sharma", ptId:"PT-001", doctor:"Dr. Rohan Mehta", spec:"Cardiology", date:"2024-03-20", time:"10:00 AM", type:"Follow-up", urgency:"normal",  reason:"Monthly BP Check", room:"C-101", status:"Scheduled", ref:"APT-000001", bookedAt:"2024-03-14" },
    { id:"APT-000002", patient:"Arundhati Sharma", ptId:"PT-001", doctor:"Dr. Rohan Mehta", spec:"Cardiology", date:"2024-03-21", time:"11:30 AM", type:"Follow-up", urgency:"medium",  reason:"Echo Report Review", room:"C-101", status:"Scheduled", ref:"APT-000002", bookedAt:"2024-03-14" },
    { id:"APT-000003", patient:"Rajan Gupta",      ptId:"PT-004", doctor:"Dr. Mohan Iyer",  spec:"Oncology",  date:"2024-03-21", time:"10:00 AM", type:"Critical",  urgency:"critical", reason:"Post-Chemo Cycle Review", room:"Onco-2", status:"Scheduled", ref:"APT-000003", reqNo:"EMR-47832", bookedAt:"2024-03-14" },
    { id:"APT-000004", patient:"Vikram Nair",      ptId:"PT-002", doctor:"Dr. Sunita Patel",spec:"Orthopedics",date:"2024-03-22",time:"09:30 AM", type:"Follow-up", urgency:"normal",  reason:"Fracture Recovery Check", room:"Ortho-3", status:"Scheduled", ref:"APT-000004", bookedAt:"2024-03-14" },
    { id:"APT-000005", patient:"Priya Menon",      ptId:"PT-003", doctor:"Dr. Kavitha Reddy",spec:"Gynecology",date:"2024-03-22",time:"11:00 AM",type:"Prenatal", urgency:"normal",  reason:"36-week Prenatal Scan", room:"Maternity-1", status:"Scheduled", ref:"APT-000005", bookedAt:"2024-03-14" },
    { id:"APT-000006", patient:"Sunita Devi",      ptId:"PT-005", doctor:"Dr. Pradeep Kumar",spec:"Neurology",date:"2024-03-25",time:"02:00 PM", type:"Follow-up", urgency:"medium",  reason:"Post-discharge Neuro Review", room:"Neuro-2", status:"Scheduled", ref:"APT-000006", bookedAt:"2024-03-14" },
    { id:"APT-000007", patient:"Kiran Bose",       ptId:null,     doctor:"Dr. Rohan Mehta", spec:"Cardiology", date:"2024-03-20", time:"10:30 AM", type:"New",      urgency:"normal",  reason:"Chest Pain Evaluation", room:"C-101", status:"Scheduled", ref:"APT-000007", bookedAt:"2024-03-14" },
    { id:"APT-000008", patient:"Leela Nair",       ptId:null,     doctor:"Dr. Rohan Mehta", spec:"Cardiology", date:"2024-03-20", time:"11:30 AM", type:"Follow-up",urgency:"normal",  reason:"Echo Report Review", room:"C-101", status:"Scheduled", ref:"APT-000008", bookedAt:"2024-03-14" },
    { id:"APT-000009", patient:"Arjun Shetty",     ptId:null,     doctor:"Dr. Rohan Mehta", spec:"Cardiology", date:"2024-03-20", time:"02:00 PM", type:"Emergency",urgency:"critical", reason:"Palpitations", room:"Emergency", status:"Scheduled", ref:"APT-000009", reqNo:"EMR-39210", bookedAt:"2024-03-14" },
    { id:"APT-000010", patient:"Meena Roy",        ptId:null,     doctor:"Dr. Rohan Mehta", spec:"Cardiology", date:"2024-03-20", time:"03:30 PM", type:"Follow-up",urgency:"normal",  reason:"Medication Review", room:"C-101", status:"Scheduled", ref:"APT-000010", bookedAt:"2024-03-14" },
  ]);
  const toastRef = useRef();

  function showToast(msg, color="var(--green)") {
    clearTimeout(toastRef.current);
    setToast({ msg, color });
    toastRef.current = setTimeout(() => setToast(null), 3000);
  }

  function handleLogin(role) {
    setAuthUser(role);
    setPage("dash");
    showToast(`Welcome, ${ROLE_USERS[role].name.split(" ")[0]}!`);
  }
  function handleLogout() {
    setAuthUser(null);
    setPage("dash");
  }
  function handleSwitch(newRole) {
    setAuthUser(newRole);
    setPage("dash");
    showToast(`Switched to ${newRole} — ${ROLE_USERS[newRole].name.split(" ")[0]}`, ROLE_COLORS[newRole].accent);
  }

  if (!authUser) return (
    <>
      <style>{CSS}</style>
      <LoginPage onLogin={handleLogin} />
      {toast && <div className="toast" style={{ borderLeftColor:toast.color }}><span>✅</span><span>{toast.msg}</span></div>}
    </>
  );

  const role   = authUser;
  const RC     = ROLE_COLORS[role];
  const nav    = NAV[role];
  const u      = ROLE_USERS[role];
  const secs   = [...new Set(nav.map(n=>n.section))];

  // Content router
  function renderContent() {
    if (role==="admin") {
      if (page==="dash")        return <AdminDash patients={patients} appointments={appointments} />;
      if (page==="patients")    return <PatientsPage role="admin" patients={patients} setPatients={setPatients} showToast={showToast} />;
      if (page==="analytics")   return <AdminAnalytics />;
      if (page==="billing")     return <AdminBilling />;
      if (page==="labtests")    return <AdminLabTests />;
      if (page==="beds")        return <AdminBeds />;
      if (page==="inventory")   return <AdminInventory />;
      if (page==="doc-leave")   return <AdminLeaveRequests />;
      if (page==="settings")    return <AdminSettings />;
      if (page==="medicines")   return <AdminMedicines patients={patients} />;
      if (page==="reports")     return <AdminReports patients={patients} />;
      if (page==="book")        return <BookAppointment appointments={appointments} setAppointments={setAppointments} patientName="Admin" ptId={null} />;
      if (page==="schedule")    return <AdminSchedule appointments={appointments} setAppointments={setAppointments} />;
      if (page==="audit") return (
        <div>
          <div className="section-heading" style={{ marginBottom:20 }}>Audit Logs</div>
          <div className="card">
            <div className="table-wrap"><table>
              <thead><tr><th>User</th><th>Action</th><th>Target</th><th>Time</th><th>IP</th></tr></thead>
              <tbody>
                {[{u:"Admin Sharma",a:"Patient Created",t:"PT-005",ti:"09:12",ip:"192.168.1.10"},
                  {u:"Dr. Rohan Mehta",a:"Vitals Updated",t:"PT-001",ti:"09:30",ip:"192.168.1.14"},
                  {u:"Admin Sharma",a:"Role Changed",t:"Dr. Sunil → Leave",ti:"08:20",ip:"192.168.1.10"},
                  {u:"Dr. Mohan Iyer",a:"Report Uploaded",t:"PT-004",ti:"07:45",ip:"192.168.1.20"},
                ].map((l,i)=>(
                  <tr key={i}><td className="td-primary">{l.u}</td><td><span className="badge b-blue">{l.a}</span></td><td style={{ color:"var(--t2)" }}>{l.t}</td><td className="mono" style={{ fontSize:11 }}>{l.ti}</td><td className="mono" style={{ fontSize:11,color:"var(--doc)" }}>{l.ip}</td></tr>
                ))}
              </tbody>
            </table></div>
          </div>
        </div>
      );
    }

    if (role==="doctor") {
      if (page==="dash")          return <DoctorDash patients={patients} appointments={appointments} setAppointments={setAppointments} />;
      if (page==="patients")      return <DoctorPatientMonitor patients={patients} appointments={appointments} />;
      if (page==="schedule")      return <DoctorFullSchedule appointments={appointments} setAppointments={setAppointments} />;
      if (page==="analytics")     return <DoctorAnalytics />;
      if (page==="prescriptions") return <DoctorPrescriptions />;
      if (page==="lab-orders")    return <DoctorLabOrders />;
      if (page==="earnings")      return <DoctorEarnings />;
      if (page==="leave")         return <DoctorLeave />;
      if (page==="profile")       return <DoctorProfile />;
    }

    if (role==="patient") {
      if (page==="dash")        return <PatientHome meds={meds} setMeds={setMeds} appointments={appointments} />;
      if (page==="reports")     return <PatientReports />;
      if (page==="medicines")   return <PatientMedicines meds={meds} setMeds={setMeds} />;
      if (page==="book")        return <BookAppointment appointments={appointments} setAppointments={setAppointments} patientName="Arundhati Sharma" ptId="PT-001" />;
      if (page==="vitals")      return <PatientVitals />;
      if (page==="upload")      return <PatientUpload />;
      if (page==="billing-pat") return <PatientBilling />;
      if (page==="lab-results") return <PatientLabResults />;
      if (page==="feedback")    return <PatientFeedback />;
    }

    return (
      <div className="empty-state">
        <div className="empty-icon">🚧</div>
        <div style={{ marginBottom:12 }}>{nav.find(n=>n.id===page)?.label} — coming soon</div>
        <button className="btn btn-outline btn-sm" onClick={()=>setPage("dash")}>← Dashboard</button>
      </div>
    );
  }

  return (
    <>
      <style>{CSS}</style>
      <div className="shell">

        {/* ── Sidebar ── */}
        <div className="sidebar" style={{ background:RC.sbBg }}>
          <div className="sb-logo">
            <div className="sb-logo-ic" style={{ background:RC.dim, border:`1px solid ${RC.accent}44` }}>🏥</div>
            <div>
              <div style={{ fontSize:13,fontWeight:700 }}>MedPulse</div>
              <div style={{ fontSize:9,textTransform:"uppercase",letterSpacing:".1em",color:RC.accent }}>{role} Portal</div>
            </div>
          </div>

          <div className="sb-nav">
            {secs.map(sec => (
              <div className="sb-section" key={sec}>
                <div className="sb-section-label">{sec}</div>
                {nav.filter(n=>n.section===sec).map(n => (
                  <div key={n.id} className={`si ${page===n.id?"active":""}`}
                    style={page===n.id ? { background:RC.activeBg, color:RC.activeC } : {}}
                    onClick={() => setPage(n.id)}>
                    {page===n.id && <div style={{ position:"absolute",left:0,top:"22%",bottom:"22%",width:2,borderRadius:"0 2px 2px 0",background:RC.accent }} />}
                    <span className="si-icon">{n.icon}</span>
                    <span>{n.label}</span>
                    {n.badge && <span className="si-badge" style={{ background:RC.accent }}>{role==="doctor"?TODAY_APPTS.length:role==="patient"?MY_REPORTS.length:patients.length}</span>}
                  </div>
                ))}
              </div>
            ))}
          </div>

          <div className="sb-footer">
            <div className="sb-user-row">
              <div className="av" style={{ background:RC.dim, color:RC.accent, borderColor:`${RC.accent}55`, width:32,height:32,fontSize:12,fontWeight:700,borderRadius:"50%",flexShrink:0,border:"1.5px solid" }}>{u.initials}</div>
              <div><div className="sb-uname">{u.name.split(" ").pop()}</div><div className="sb-urole">{u.email}</div></div>
            </div>
            <button className="sb-logout-btn" onClick={handleLogout}>← Sign Out</button>
          </div>
        </div>

        {/* ── Main ── */}
        <div className="main">
          <div className="topbar">
            <div className="topbar-title">
              {nav.find(n=>n.id===page)?.label||"Dashboard"}
              <span className="topbar-date">Sunday, 22 March 2026</span>
            </div>
            <span className={`badge ${RC.pillCls}`} style={{ fontSize:10,letterSpacing:".04em" }}>{role.toUpperCase()}</span>
            <AvatarDropdown role={role} onLogout={handleLogout} onSwitch={handleSwitch} />
          </div>

          <div className="content" key={page}>
            {renderContent()}
            <div style={{ marginTop:32,paddingTop:16,borderTop:"1px solid var(--bd)",textAlign:"center",fontSize:11,color:"var(--t3)",lineHeight:1.8 }}>
              <span style={{ fontWeight:600,color:"var(--t2)" }}>© Akhil Prakash 2026</span>
              &nbsp;·&nbsp; All Rights Reserved
              &nbsp;·&nbsp; MedPulse HMS
              &nbsp;·&nbsp; 24 March 2026
            </div>
          </div>
        </div>
      </div>

      {toast && <div className="toast" style={{ borderLeftColor:toast.color }}><span>{toast.color===RC.accent?"✅":"🔄"}</span><span>{toast.msg}</span></div>}
    </>
  );
}
