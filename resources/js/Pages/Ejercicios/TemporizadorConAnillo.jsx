import React, { useState, useEffect, useRef } from 'react';
import '../../../css/TemporizadorConAnillo.css';

function TemporizadorConAnillo({ descanso, autoStart = false, totalReps, reps, initialTime, exerciseName, onTimerEnd, reiniciarAlertApagadoPantalla }) {
  const [segundosRestantes, setSegundosRestantes] = useState(initialTime);
  const [activo, setActivo] = useState(false);
  const circuloRef = useRef(null);

  //Radio circulo
  const radio = 100;
  const svgSize = 240; 
  const centro = svgSize / 2; 
  const strokeThickness = 30; 
  const circunferencia = 2 * Math.PI * radio;

  function toggle() {
    setActivo(!activo);
    if (typeof reiniciarAlertApagadoPantalla === "function") {
      reiniciarAlertApagadoPantalla();
    }
  }

  // Sincroniza segundosRestantes con initialTime cada vez que initialTime cambia
  useEffect(() => {
    setSegundosRestantes(initialTime);
    setActivo(autoStart);
  }, [initialTime, reps, autoStart, descanso]);

  // Lógica del temporizador
  useEffect(() => {
    let intervalo = null;
    if (activo && segundosRestantes > 0) {
      // Si está activo y quedan segundos, establece un intervalo de 1 segundo.
      intervalo = setInterval(() => {
        setSegundosRestantes(prevSegundos => prevSegundos - 1);
      }, 1000);
    } else if (segundosRestantes === 0) { // El temporizador llegó a cero
      clearInterval(intervalo);
      if (activo) { // Solo si estaba activo y llegó a 0
        setActivo(false); // Asegúrate de detenerlo
        if (onTimerEnd) {
          onTimerEnd(); // Llama a la función del padre cuando el temporizador termina
        }
      }
    } else { // Si no está activo y segundosRestantes > 0 (pausado)
        clearInterval(intervalo);
    }
    // Función de limpieza para asegurarse de que el intervalo se detenga cuando el componente se desmonte
    // o cuando las dependencias cambien y se necesite un nuevo intervalo.
    return () => clearInterval(intervalo);
  }, [activo, segundosRestantes, onTimerEnd, initialTime]); // Añadimos initialTime a las dependencias por buena práctica, aunque en este useEffect no lo use directamente, asegura que el efecto se re-evalúe si la prop cambia.

  // Actualización visual del anillo
  useEffect(() => {
    if (circuloRef.current) {
      // Asegúrate de que initialTime no sea 0 para evitar división por cero
      const porcentajeRestante = initialTime > 0 ? (segundosRestantes / initialTime) : 0;
      const offset = circunferencia - (circunferencia * porcentajeRestante);
      circuloRef.current.style.strokeDashoffset = offset;
    }
  }, [segundosRestantes, initialTime, circunferencia]);

  return (
    <div style={{textAlign: 'center'}} className="temporizador-con-anillo">
      {exerciseName && <h2 style={{fontSize: '1.4em'}} >{exerciseName}</h2>}
      {exerciseName && <h3 style={{margin: '0.2em', color: descanso ? "green" : "blue"}}>{descanso ? "Ejecutando!" : "Descanso..."}</h3>} 
      <div className="anillo-container">
        <svg className="anillo" width={svgSize} height={svgSize}>
          {/* Círculo de fondo (barra gris) */}
          <circle
            cx={centro}
            cy={centro}
            r={radio}
            stroke="#eee"
            strokeWidth={strokeThickness}
            fill="transparent"
          />
          {/* Círculo de progreso (barra azul) */}
          <circle
            ref={circuloRef}
            cx={centro}
            cy={centro}
            r={radio}
            stroke={descanso ? "green" : "blue"}
            strokeWidth={strokeThickness}
            fill="transparent"
            strokeDasharray={circunferencia}
            strokeDashoffset={0} // Este se actualiza en el useEffect
            transform={`rotate(-90 ${centro} ${centro})`}
            style={{ transition: 'stroke-dashoffset 0.9s linear' }}
          />
        </svg>
        <div className="tiempo-central" style={{ fontSize: '4em' }}>
          <h1>{segundosRestantes}</h1>
        </div>
      </div>
      <div style={{textAlign: 'center', marginTop: '-0em' }}>
         {exerciseName && <h3 style={{ fontSize: '1.4em', margin: '0.5em', color: descanso ? "green" : "blue"}}>{"Serie n° "+reps+" de "+totalReps}</h3>} 
        <button onClick={toggle}>
          {activo ? 'Pausar' : 'Iniciar'}
        </button>
      </div>
    </div>
  );
}

export default TemporizadorConAnillo;