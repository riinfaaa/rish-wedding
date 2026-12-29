import {useEffect,useRef,useState} from 'react';
import track from './assets/music.m4a';

const TARGET=new Date('2027-03-28T11:00:00+05:30').getTime();

export function Countdown(){
  const [now,setNow]=useState(Date.now());
  useEffect(()=>{const t=setInterval(()=>setNow(Date.now()),1000);return()=>clearInterval(t)},[]);
  const s=Math.max(0,Math.floor((TARGET-now)/1000));
  if(!s)return <p className="script">Alhamdulillah, the day is here.</p>;
  const units={Days:Math.floor(s/86400),Hours:Math.floor(s/3600)%24,Minutes:Math.floor(s/60)%60,Seconds:s%60};
  return <><div className="count" role="timer">{Object.entries(units).map(([k,v])=>
    <div key={k}><b>{String(v).padStart(2,'0')}</b><span>{k}</span></div>)}</div>
    <p>until 11:00 AM IST, 28 March 2027</p></>;
}

export function Reveal({children}){
  const ref=useRef();
  useEffect(()=>{const o=new IntersectionObserver(([e])=>{if(e.isIntersecting){ref.current.classList.add('in');o.disconnect()}},{threshold:.12});
    o.observe(ref.current);return()=>o.disconnect()},[]);
  return <div ref={ref} className="reveal">{children}</div>;
}

export const Petals=()=><div className="petals" aria-hidden="true">{Array.from({length:14},(_,i)=>
  <i key={i} style={{left:(i*37)%100+'%',animationDelay:-(i*1.7)+'s',animationDuration:11+(i%5)*2+'s',scale:String(.6+(i%4)*.2)}}/>)}</div>;

export const Divider=()=><svg className="divider" viewBox="0 0 200 20" aria-hidden="true">
  <path d="M0 10H78M122 10h78M100 2l8 8-8 8-8-8zM92 10c-6-9-16-4-9 0-7 4 3 9 9 0M108 10c6-9 16-4 9 0 7 4-3 9-9 0"/></svg>;

const paths={date:'M4 6h16v15H4zM4 10h16M8 3v5M16 3v5M8 14h2M14 14h2M8 17h2M14 17h2',
  time:'M12 3a9 9 0 1 0 .1 0M12 7v5l4 2',pin:'M12 22s7-7 7-12a7 7 0 0 0-14 0c0 5 7 12 7 12zM12 7a3 3 0 1 0 .1 0'};
export const Icon=({name})=><svg className="icon" viewBox="0 0 24 24" aria-hidden="true"><path d={paths[name]}/></svg>;

/* The couple's own track. Starts only when the guest presses the button. */
export function Music(){
  const [on,setOn]=useState(false);
  const audio=useRef();
  useEffect(()=>{
    let resume=false;
    const hide=()=>{const a=audio.current;
      if(document.hidden){resume=!a.paused;a.pause()}else if(resume)a.play().catch(()=>{})};
    document.addEventListener('visibilitychange',hide);
    return()=>document.removeEventListener('visibilitychange',hide);
  },[]);
  const toggle=()=>{const a=audio.current;a.paused?a.play().catch(()=>{}):a.pause()};
  return <>
    <audio ref={audio} src={track} loop preload="auto" onPlay={()=>setOn(true)} onPause={()=>setOn(false)}/>
    <button className="music" aria-pressed={on} onClick={toggle}>{on?'♫ Mute music':'♪ Play music'}</button>
  </>;
}
