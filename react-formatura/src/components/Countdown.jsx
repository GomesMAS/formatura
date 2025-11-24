import React, { useEffect, useState } from 'react'

function pad(n){
return String(n).padStart(2, '0')
}

export default function Countdown({ targetDateISO, onZeroMessage }){
const target = new Date(targetDateISO).getTime()
const [timeLeft, setTimeLeft] = useState(() => Math.max(0, target - Date.now()))
const [isZero, setIsZero] = useState(timeLeft <= 0)


useEffect(() =>{
if (timeLeft <= 0){ setIsZero(true); return }
const id = setInterval(() =>{
const diff = Math.max(0, target - Date.now())
setTimeLeft(diff)
if (diff === 0){
setIsZero(true)
clearInterval(id)
}
}, 1000)
return () => clearInterval(id)
}, [target])


const seconds = Math.floor((timeLeft / 1000) % 60)
const minutes = Math.floor((timeLeft / (1000 * 60)) % 60)
const hours = Math.floor((timeLeft / (1000 * 60 * 60)) % 24)
const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24))


if (isZero) {
return (
<div className="card">
<h2 className="title">{onZeroMessage || 'Parabéns, chegou o grande dia da nossa formatura!'}</h2>
<p className="subtitle">Celebre! 🎓</p>
</div>
)
}


return (
<div className="card">
<div className="header">
<div>
<div className="title">Contagem regressiva</div>
<div className="subtitle">Data alvo: {new Date(target).toLocaleString()}</div>
</div>
</div>


<div className="grid">
<div className="grid-item">
<div className="time-value">{pad(days)}</div>
<div className="time-label">Dias</div>
</div>
<div className="grid-item">
<div className="time-value">{pad(hours)}</div>
<div className="time-label">Horas</div>
</div>
<div className="grid-item">
<div className="time-value">{pad(minutes)}</div>
<div className="time-label">Minutos</div>
</div>
<div className="grid-item">
<div className="time-value">{pad(seconds)}</div>
<div className="time-label">Segundos</div>
</div>
</div>


<div className="message">
<p><strong>Após a formatura:</strong> Depois da formatura, pretendo festar com meus amigos!</p>
</div>
</div>
)
}