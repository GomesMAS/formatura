import React from 'react'
import Countdown from './components/Countdown'
import bannerTurma from './assets/banner.jpg'


export default function App(){
const fullName = 'Miguel Antonio Santos Gomes'
const turma = 'info6b'
const targetDateISO = '2025-12-20T00:00:00'
const zeroMessage = `Parabéns, ${fullName}! Chegou o grande dia da nossa formatura!`


return (
<div className="container">
<header style={{marginBottom:18}}>
<div className="title">{fullName} — {turma}</div>
<div className="subtitle">Contador de formatura</div>
</header>


<main>
<div style={{display:'grid',gridTemplateColumns:'2fr 1fr',gap:20}}>
<div>
<Countdown targetDateISO={targetDateISO} onZeroMessage={zeroMessage} />
<div style={{height:18}} />
<div className="card">
<h3 className="title" style={{fontSize:'1.1rem'}}>O que eu vou fazer depois da formatura</h3>
<p className="subtitle">Depois da formatura, pretendo focar no trabalho</p>
</div>
</div>


<aside>
<div className="card" style={{marginBottom:12}}>
<div className="image-placeholder">
  <img
  src={bannerTurma}
  alt="Banner da turma"
  className="image-placeholder"
  style={{ objectFit: 'cover' }}
/>
</div>
<div style={{height:12}} />
</div>


<div className="card">
<h4 className="title" style={{fontSize:'1rem'}}>Links úteis</h4>
<div className="cta">
<button className="btn">Compartilhar</button>
<button className="btn">Convidados</button>
</div>
</div>
</aside>
</div>
</main>


<footer style={{marginTop:28,textAlign:'center'}}>
<small className="subtitle">Feito por Miguel Antonio Santos Gomes</small>
</footer>
</div>
)
}