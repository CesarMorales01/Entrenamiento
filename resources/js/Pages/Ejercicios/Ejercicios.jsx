import React, { useRef, useState, useEffect } from "react";
import TemporizadorConAnillo from "./TemporizadorConAnillo";
import miSonido from "../../../../public/EyeOfTigerNotificacion.m4a";
import minionGif from "../../../../public/Images/minion.gif";

function Ejercicios(params) {
    const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
    const [currentRep, setCurrentRep] = useState(1);
    const [rutinaFinalizada, setRutinaFinalizada] = useState(false);
    const [shouldAutoStart, setShouldAutoStart] = useState(false);
    const [currentExercise, setCurrentExercise] = useState(null);
    const [repsDescanso, setRepsDescanso] = useState(1);
    const [descanso, setDescanso] = useState(true);
    const [initialTime, setInitialTime] = useState(0);
    const audioRef = useRef(null);

    useEffect(() => {
        if (params.ejercicios.length > 0) {
            reiniciarValores();
        }
    }, [params.ventana]);

    const playPause = () => {
        audioRef.current.play();
    };

    function reiniciarValores() {
        setCurrentExerciseIndex(0);
        setCurrentRep(1);
        setRutinaFinalizada(false);
        setCurrentExercise(params.ejercicios[0]);
        setRepsDescanso(1);
        setDescanso(true);
        setInitialTime(params.ejercicios[0].duracion);
        setShouldAutoStart(false);
    }

    // Función que se llama cuando el temporizador de un ejercicio termina
    const onTimerEnd = () => {
        setShouldAutoStart(true);
        if (currentRep < currentExercise.reps) {
            if (repsDescanso < currentExercise.reps && descanso) {
                setInitialTime(currentExercise.descanso);
                setDescanso(false);
                setRepsDescanso((prev) => prev + 1);
            } else {
                document.getElementById("btnNotificacion").click();
                setInitialTime(currentExercise.duracion);
                setCurrentRep((prevRep) => prevRep + 1);
                setDescanso(true);
            }
        } else {
            if (currentExerciseIndex < params.ejercicios.length - 1) {
                // Si no es el último ejercicio, avanza al siguiente
                setCurrentExercise(params.ejercicios[currentExerciseIndex + 1]);
                setCurrentExerciseIndex((prevIndex) => prevIndex + 1);
                setInitialTime(
                    params.ejercicios[currentExerciseIndex + 1].duracion
                );
                setCurrentRep(0);
                if (descanso) {
                    setDescanso(false);
                    setRepsDescanso(1);
                }
                document.getElementById("btnNotificacion").click();
                setShouldAutoStart(true);
            } else {
                // Si es el último ejercicio, la rutina ha terminado
                setRutinaFinalizada(true);
                setShouldAutoStart(false);
            }
        }
    };

    function goRutinas() {
        document.getElementById("btnGoRutinas").click();
        reiniciarValores();
    }

    if (rutinaFinalizada) {
        return (
            <div
                className="rutina-finalizada"
                style={{
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    padding: "2em",
                    borderRadius: "10px",
                    backgroundColor: "#f0faff",
                    boxShadow: "0 4px 8px rgba(0, 0, 0, 0.1)",
                }}
            >
                <h2
                    style={{
                        color: "#28a745",
                        marginBottom: "0.5em",
                        fontWeight: "bold",
                        fontSize: "2em",
                    }}
                >
                    ¡Rutina Completada!
                </h2>
                <img
                    src={minionGif}
                    alt="¡Bien hecho!"
                    style={{ maxWidth: "350px", marginBottom: "0.5em" }}
                />
                <p
                    style={{
                        color: "#6c757d",
                        marginBottom: "1em",
                        textAlign: "center",
                    }}
                >
                    Has terminado todos tus ejercicios. ¡Excelente trabajo!
                </p>
                <button
                    id="btnGoRutinas"
                    onClick={() => params.setVentana("Rutinas")}
                    style={{ display: "none" }}
                ></button>
                <button
                    onClick={goRutinas}
                    style={{
                        display: "flex",
                        alignItems: "center",
                        marginTop: "0.5em",
                        backgroundColor: "#007bff",
                        color: "#fff",
                        border: "none",
                        borderRadius: "5px",
                        padding: "0.7em 1.2em",
                        cursor: "pointer",
                        fontSize: "1em",
                    }}
                    className="btn btn-primary"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        className="bi bi-arrow-left-circle-fill"
                        viewBox="0 0 16 16"
                        style={{ marginRight: "0.4em" }}
                    >
                        <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0m3.5 7.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z" />
                    </svg>
                    Regresar
                </button>
            </div>
        );
    }

    function procesarMostrarDescanso(item) {
        let descanso = "";
        if (item.check_descanso == "si") {
            if(item.desc_mins!=null){
                 descanso = item.desc_mins
            }else{
                 descanso = 0
            }
            if(item.desc_segs!=null){
                descanso=descanso+ ":" + item.desc_segs;
            }else{
                 descanso=descanso+ ":0";
            }
        }
        return descanso;
    }

    return (
        <div className="container">
            <div style={{ display: "none" }}>
                <button id="btnNotificacion" onClick={playPause}></button>
                <audio ref={audioRef} src={miSonido} />
            </div>
            <div
                style={{ textAlign: "center" }}
                className="row justify-content-center"
            >
                <div className="col-6">
                    <button
                        onClick={() => params.setVentana("Rutinas")}
                        style={{ marginTop: "0.5em" }}
                        className="btn btn-primary"
                    >
                        <span style={{ display: "flex" }}>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                fill="currentColor"
                                className="bi bi-arrow-left-circle-fill"
                                viewBox="0 0 16 16"
                                style={{
                                    marginTop: "0.1em",
                                    marginRight: "0.4em",
                                }}
                            >
                                <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0m3.5 7.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z" />
                            </svg>
                            Regresar
                        </span>
                    </button>
                </div>
                <div className="col-6">
                    <button
                        onClick={() => params.abrirDialogoNuevoEjercicio()}
                        style={{ marginTop: "0.5em" }}
                        className="btn btn-success"
                    >
                        <span style={{ display: "flex" }}>
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="20"
                                height="20"
                                fill="currentColor"
                                className="bi bi-plus-circle-fill"
                                viewBox="0 0 16 16"
                                style={{
                                    marginTop: "0.1em",
                                    marginRight: "0.4em",
                                }}
                            >
                                <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0M8.5 4.5a.5.5 0 0 0-1 0v3h-3a.5.5 0 0 0 0 1h3v3a.5.5 0 0 0 1 0v-3h3a.5.5 0 0 0 0-1h-3z" />
                            </svg>
                            New
                        </span>
                    </button>
                </div>
            </div>

            <h1
                style={{
                    fontSize: "1.4em",
                    padding: "0.5em",
                    marginTop: "0.5em",
                    marginBottom: "0.5em",
                }}
                className="titulo rounded"
            >
                Ejercicios
            </h1>
            {currentExercise ? (
                <TemporizadorConAnillo
                    initialTime={initialTime}
                    exerciseName={currentExercise.ejercicio}
                    onTimerEnd={onTimerEnd}
                    reps={currentRep}
                    totalReps={currentExercise.reps}
                    autoStart={shouldAutoStart}
                    descanso={descanso}
                    //Cuando se presiona pausa se reinicia el conteo de la alerta apagado de pantalla.
                    reiniciarAlertApagadoPantalla={params.reiniciarAlertApagadoPantalla}
                />
            ) : (
                <p>No hay ejercicios definidos o se ha producido un error.</p>
            )}
            <div style={{ marginTop: "0.2em" }} className="table-responsive">
                <table style={{ textAlign: "center" }} className="table">
                    <thead className="bg-info">
                        <tr>
                            <th>Ejercicio</th>
                            <th>Comentarios</th>
                            <th>Reps</th>
                            <th>Duración</th>
                            <th>Descanso</th>
                            <th>Acciones</th>
                        </tr>
                    </thead>
                    <tbody>
                        {params.ejercicios ? (
                            params.ejercicios.map((item, index) => {
                                return (
                                    <tr key={index}>
                                        <th>{item.ejercicio}</th>
                                        <th>{item.comentarios}</th>
                                        <th>{item.reps}</th>
                                        <th>
                                            {item.dura_mins +
                                                ":" +
                                                item.dura_segs}
                                        </th>
                                        <th>{procesarMostrarDescanso(item)}</th>
                                        <th style={{ display: "flex" }}>
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="22"
                                                height="22"
                                                fill="green"
                                                className="bi bi-pencil-square"
                                                viewBox="0 0 16 16"
                                                style={{
                                                    cursor: "pointer",
                                                }}
                                                onClick={() =>
                                                    params.abrirDialogoEditarEjercicio(
                                                        item
                                                    )
                                                }
                                            >
                                                <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                                                <path
                                                    fillRule="evenodd"
                                                    d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"
                                                />
                                            </svg>
                                            <svg
                                                onClick={() =>
                                                    params.abrirDialogoEliminarEjercicio(
                                                        item
                                                    )
                                                }
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="22"
                                                height="22"
                                                fill="red"
                                                className="bi bi-trash3"
                                                viewBox="0 0 16 16"
                                                style={{
                                                    cursor: "pointer",
                                                    marginLeft: "1em",
                                                }}
                                            >
                                                <path d="M6.5 1h3a.5.5 0 0 1 .5.5v1H6v-1a.5.5 0 0 1 .5-.5M11 2.5v-1A1.5 1.5 0 0 0 9.5 0h-3A1.5 1.5 0 0 0 5 1.5v1H1.5a.5.5 0 0 0 0 1h.538l.853 10.66A2 2 0 0 0 4.885 16h6.23a2 2 0 0 0 1.994-1.84l.853-10.66h.538a.5.5 0 0 0 0-1zm1.958 1-.846 10.58a1 1 0 0 1-.997.92h-6.23a1 1 0 0 1-.997-.92L3.042 3.5zm-7.487 1a.5.5 0 0 1 .528.47l.5 8.5a.5.5 0 0 1-.998.06L5 5.03a.5.5 0 0 1 .47-.53Zm5.058 0a.5.5 0 0 1 .47.53l-.5 8.5a.5.5 0 1 1-.998-.06l.5-8.5a.5.5 0 0 1 .528-.47M8 4.5a.5.5 0 0 1 .5.5v8.5a.5.5 0 0 1-1 0V5a.5.5 0 0 1 .5-.5" />
                                            </svg>
                                        </th>
                                    </tr>
                                );
                            })
                        ) : (
                            <tr>
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    width="16"
                                    height="16"
                                    fill="currentColor"
                                    className="bi bi-pencil-square"
                                    viewBox="0 0 16 16"
                                >
                                    <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                                    <path
                                        fillRule="evenodd"
                                        d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"
                                    />
                                </svg>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Ejercicios;
