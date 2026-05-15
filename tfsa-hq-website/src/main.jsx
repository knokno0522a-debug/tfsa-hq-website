import React from 'react';
import { createRoot } from 'react-dom/client';
import { Waves, ShieldCheck, Trophy, Users, CalendarDays, Mail, MapPin, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';
import './style.css';

function App(){
 const activities=[['水翼推廣','推廣 Pump Foil、Wing Foil、Surf Foil、eFoil 等水翼運動，建立安全、友善、專業的運動環境。',Waves],['安全教育','制定活動安全規範、教練培訓與場域使用建議，降低運動風險並提升大眾認知。',ShieldCheck],['賽事活動','規劃無動力 Foilboard 競速賽、體驗日、交流會與示範活動，培養台灣水翼人才。',Trophy]];
 const events=[['2026','Pump Foil 簡易速度競賽','巴拉庫纜繩滑水場'],['籌備中','水翼安全講習與教練交流','台灣各地水域'],['提案中','墾丁海域水翼運動試辦計畫','墾丁國家公園周邊海域']];
 return <div className="site">
  <header><div className="nav"><div className="brand"><img src="/logo.png"/><div><b>TFSA 台灣水翼衝浪協會</b><span>Taiwan Foil Sports Association</span></div></div><nav><a href="#about">關於協會</a><a href="#activity">推廣項目</a><a href="#events">活動賽事</a><a href="#join">加入我們</a></nav><a className="btn" href="mailto:info@tfsa-hq.org.tw">聯絡協會</a></div></header>
  <section className="hero"><div className="heroText"><motion.p className="tag" initial={{opacity:0,y:18}} animate={{opacity:1,y:0}}>推動台灣水翼運動發展</motion.p><motion.h1 initial={{opacity:0,y:22}} animate={{opacity:1,y:0}} transition={{delay:.1}}>打造台灣最具代表性的水翼運動官方平台</motion.h1><p>TFSA 致力於推廣 Pump Foil、Wing Foil、Surf Foil、eFoil 等水翼運動，建立安全、專業、國際化的發展平台。串聯玩家、教練、品牌、場域與海洋文化，打造台灣水翼運動的新世代。</p><div className="actions"><a className="btn big" href="#join">申請加入會員 <ChevronRight size={18}/></a><a className="btn ghost big" href="#events">查看活動資訊</a></div></div><div className="heroCard"><img src="/tfsa-wordmark.png"/><img className="symbol" src="/logo.png"/><h2>TFSA HQ</h2><p>Safety・Education・Community・Competition</p></div></section>
  <section id="about" className="grid2"><div className="card wide"><span>About Us</span><h2>關於 TFSA 台灣水翼衝浪協會</h2><p>協會以「推廣水翼運動、建立安全制度、培育教練人才、促進產業交流」為核心使命。透過教育訓練、示範活動、場域合作與賽事制度，讓水翼運動在台灣以更安全、更專業、更具公信力的方式發展。</p></div><div className="card accent"><Users size={42}/><h3>30+</h3><b>發起會員籌備中</b><p>邀請全台各縣市水翼玩家、教練與產業夥伴共同參與。</p></div></section>
  <section id="activity" className="block"><h2>推廣項目</h2><div className="cards">{activities.map(([t,d,I])=><div className="card" key={t}><I className="icon"/><h3>{t}</h3><p>{d}</p></div>)}</div></section>
  <section id="events" className="events"><h2>活動與賽事</h2>{events.map(([d,t,p])=><div className="event" key={t}><b><CalendarDays size={18}/>{d}</b><strong>{t}</strong><span><MapPin size={16}/>{p}</span></div>)}</section>
  <section id="join" className="join"><div><h2>加入我們，一起建立台灣水翼運動標準</h2><p>歡迎玩家、教練、店家、救生單位、場域經營者與產業夥伴加入協會，共同推動水翼運動在台灣安全、合法、永續發展。</p></div><div className="joinBox"><Mail/><b>聯絡協會</b><p>請填寫會員申請資料或來信洽詢合作、活動與賽事規劃。</p><a className="btn dark" href="mailto:info@tfsa-hq.org.tw">立即聯絡</a></div></section>
  <footer>© 2026 TFSA 台灣水翼衝浪協會｜tfsa-hq.org.tw</footer>
 </div>
}
createRoot(document.getElementById('root')).render(<App/>);
