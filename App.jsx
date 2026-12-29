import {useEffect,useState} from 'react';
import couple from './assets/couple.webp';
import bloomTop from './assets/bloomTop.webp';
import bloomBottom from './assets/bloomBottom.webp';
import lanterns from './assets/lanterns.webp';
import {Countdown,Petals,Music,Reveal,Divider,Icon} from './parts.jsx';

const MAPS='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent('Atland Convention Centre, Kakkanchery Road, Pulparambu, Malappuram, Kerala');

export default function App(){
  const [stage,setStage]=useState('closed');
  const open=()=>{setStage('opening');setTimeout(()=>setStage('open'),1900)};
  useEffect(()=>{document.body.style.overflow=stage==='open'?'':'hidden';
    if(stage==='open')document.getElementById('main').focus({preventScroll:true})},[stage]);
  return <>
    <Petals/>
    {stage!=='open'&&<div className={'cover '+stage}>
      <img className="bloom tr" src={bloomTop} alt=""/><img className="bloom bl" src={bloomBottom} alt=""/>
      <p className="invited shimmer">You’re Cordially Invited</p>
      <div className="envelope" aria-hidden="true">
        <div className="letter"><span>Fathima Riswana</span><small>&amp;</small><span>Hashir Saleek</span></div>
        <div className="pocket"/><div className="flap"/><div className="seal">F&amp;H</div>
      </div>
      <button className="btn" onClick={open} disabled={stage==='opening'}>Open Invitation</button>
    </div>}
    <main id="main" tabIndex="-1" inert={stage==='open'?undefined:''}>
      <section className="hero">
        <img className="bloom tr" src={bloomTop} alt=""/>
        <img className="lamps" src={lanterns} alt=""/>
        <div className="arch"><Reveal>
          <p className="bismillah" lang="ar" dir="rtl"><span>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span></p>
          <Divider/>
          <p>Together with our families, we request the pleasure of your company at the wedding of</p>
          <h1><span>Fathima Riswana</span><em>&amp;</em><span>Hashir Saleek</span></h1>
          <p className="blessing">May Allah bless our union and make our journey together joyful.</p>
          <Divider/>
        </Reveal></div>
        <img className="couple" src={couple} alt="Illustration of the bride in a maroon lehenga and the groom in an ivory sherwani"/>
      </section>
      <section><Reveal>
        <h2>Wedding details</h2><Divider/>
        <ul className="details">
          <li><Icon name="date"/><time dateTime="2027-03-28">Sunday, 28 March 2027</time></li>
          <li><Icon name="time"/><span>Insha’Allah at <b>11:00 AM</b></span></li>
          <li><Icon name="pin"/><span><b>Atland Convention Centre</b><br/>Kakkanchery Road, Pulparambu, Malappuram</span></li>
        </ul>
      </Reveal></section>
      <section className="wine"><Reveal><h2>Counting the days</h2><Countdown/></Reveal></section>
      <section><Reveal>
        <div className="venue">
          <Icon name="pin"/><h2>The venue</h2>
          <h3>Atland Convention Centre</h3>
          <address>Kakkanchery Road, Pulparambu,<br/>Malappuram, Kerala, India</address>
          <a className="btn" href={MAPS} target="_blank" rel="noopener noreferrer">Get Directions</a>
        </div>
      </Reveal></section>
      <section className="closing"><Reveal>
        <Divider/>
        <p className="script">With love and dua, the families.</p>
        <p>We look forward to celebrating this beautiful beginning with you. Your presence and duas mean the world to us.</p>
        <Divider/>
      </Reveal><img className="bloom bl" src={bloomBottom} alt=""/></section>
    </main>
    {stage!=='closed'&&<Music/>}
  </>;
}
