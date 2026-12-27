import { Head } from "@inertiajs/react";
import "../../css/general.css";
import boy from "../../../public/Images/boy.jpg";
import { useState, useEffect, useRef, useCallback } from "react";
import Rutinas from "./Rutinas/Rutinas";
import Ejercicios from "./Ejercicios/Ejercicios";
import Swal from "sweetalert2";
import BotonFlotante from "./Components/BotonFlotante";
import DialogoNuevoPlan from "./Planes/DialogoNuevoPlan";
import axios from "axios";
import DialogoLoading from "./Components/DialogoLoading";
import DialogoNuevaRutina from "./Rutinas/DialogoNuevaRutina";
import DialogoNuevoEjercicio from "./Ejercicios/DialogoNuevoEjercicio";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Welcome(params) {
    const [ventana, setVentana] = useState("Planes");
    const [planes, setPlanes] = useState(params.planes);
    const [plan, setPlan] = useState({
        id: "",
        plan: "",
        comentarios: "",
    });
    const [rutinas, setRutinas] = useState(null);
    const [rutina, setRutina] = useState({
        id: "",
        rutina: "",
        comentarios: "",
        cod_plan: "",
    });
    const [ejercicios, setEjercicios] = useState([]);
    const [ejercicio, setEjercicio] = useState({
        id: "",
        ejercicio: "",
        comentarios: "",
        dura_mins: 1,
        dura_segs: 0,
        reps: 4,
        descanso: true,
        desc_mins: 1,
        desc_segs: 0,
        plan: "",
        rutina: "",
    });

    const TIEMPO_ESPERA_MS = 8 * 60 * 1000;
    const timerRef = useRef(null);
    const alertaActivaRef = useRef(false);

    const iniciarConteo = useCallback(() => {
        if (timerRef.current) {
            clearTimeout(timerRef.current);
        }
        timerRef.current = setTimeout(() => {
            if (alertaActivaRef.current) return;
            alertaActivaRef.current = true;
            Swal.fire({
                title: "Aviso de pantalla",
                text: "La pantalla se va a apagar, presiona el botón para continuar.",
                icon: "warning",
                confirmButtonText: "Presionar botón",
                allowOutsideClick: false,
                allowEscapeKey: false,
            }).then((result) => {
                alertaActivaRef.current = false;
                if (result.isConfirmed) {
                    // Reinicia el conteo al presionar el botón
                    iniciarConteo();
                }
            });
        }, TIEMPO_ESPERA_MS);
    }, []);

     useEffect(() => {
        iniciarConteo();
        return () => {
            if (timerRef.current) {
                clearTimeout(timerRef.current);
            }
            if (alertaActivaRef.current) {
                Swal.close();
            }
        };
    }, [iniciarConteo]);

    window.addEventListener("popstate", function (event) {
        history.pushState(null, "", location.href);
        mostrarAlertaCierreApp();
    });

    function mostrarAlert(mensaje, icono, duracion) {
        Swal.fire({
            title: mensaje,
            icon: icono,
            timer: duracion,
        });
    }

    const cambioPlan = (e) => {
        setPlan({
            ...plan,
            [e.target.name]: e.target.value,
        });
    };

    const cambioRutina = (e) => {
        setRutina({
            ...rutina,
            [e.target.name]: e.target.value,
        });
    };

    const cambioEjercicio = (e) => {
        setEjercicio({
            ...ejercicio,
            [e.target.name]: e.target.value,
        });
    };

    function validarCamposPlan() {
        if (plan.plan != "") {
            if (plan.id == "") {
                fetchCrearPlan();
            } else {
                fetchActualizarPlan();
            }
        } else {
            mostrarAlert("¡Ingresa un nombre para el plan!", "warning", 2000);
        }
    }

    function validarCamposRutina() {
        if (rutina.rutina != "") {
            if (rutina.id == "") {
                fetchCrearRutina();
            } else {
                fetchActualizarRutina();
            }
        } else {
            mostrarAlert("¡Ingresa un nombre para la rutina!", "warning", 2000);
        }
    }

    function checkInputsExercise() {
        let validado = 0;
        if (ejercicio.ejercicio != "") {
            validado++;
        } else {
            mostrarAlert("¡Ingresa nombre para el ejercicio!", "warning", 2000);
        }
        let totalDuracion = 0;
        if ((ejercicio.dura_mins > 0) & (ejercicio.dura_mins != "")) {
            totalDuracion = parseInt(ejercicio.dura_mins);
        }
        if (ejercicio.dura_segs > 0 && ejercicio.dura_segs != "") {
            totalDuracion += parseInt(ejercicio.dura_segs);
        }
        if (totalDuracion > 0) {
            validado++;
        } else {
            mostrarAlert(
                "¡Ingresa duración para el ejercicio!",
                "warning",
                2000,
            );
        }
        return validado;
    }

    function validarCamposEjercicio() {
        if (checkInputsExercise() == 2) {
            if (ejercicio.id == "") {
                fetchCrearEjercicio();
            } else {
                fetchEditarEjercicio();
            }
        }
    }

    function fetchEditarEjercicio() {
        document.getElementById("btnDialogoNuevoEjercicio").click();
        document.getElementById("btnModalLoading").click();
        const myExercise = llevarVaciosDuracionEjercicios();
        axios
            .put(`/ejercicios/${ejercicio.id}`, myExercise, {
                headers: {
                    "X-CSRF-TOKEN": params.token,
                    "Content-Type": "application/json",
                },
            })
            .then((response) => {
                if (response.data.length > 0) {
                    mostrarAlert("¡Ejercicio modificado!", "success", 500);
                    setPlanes(response.data);
                    //Actualizar contenido rutinas
                    actualizarVistaRutinas(ejercicio.plan, response.data);
                    //Actualizar vista ejercicios
                    let rutinaSelected = null;
                    response.data.forEach((element) => {
                        if (element.id == ejercicio.plan) {
                            rutinaSelected = element.rutinas;
                            element.rutinas.forEach((element1) => {
                                if (element1.id == ejercicio.rutina) {
                                    rutinaSelected = element1;
                                }
                            });
                        }
                    });
                    setEjercicios(
                        procesarSeleccionarEjercicios(rutinaSelected),
                    );
                    setEjercicio({
                        ...ejercicio,
                        id: "",
                        ejercicio: "",
                        comentarios: "",
                        dura_mins: 1,
                        dura_segs: 0,
                        reps: 4,
                        descanso: true,
                        desc_mins: 1,
                        desc_segs: 0,
                    });
                } else {
                    mostrarAlert("¡Ha ocurrido un error...!", "success", 2000);
                }
                document.getElementById("btnCloseModalLoading").click();
            })
            .catch((error) => {
                mostrarAlert(error.response?.data?.message, "error", 3000);
                document.getElementById("btnCloseModalLoading").click();
            });
    }

    function llevarVaciosDuracionEjercicios() {
        const llenarVacios = ejercicio;
        if (llenarVacios.dura_mins == "") {
            llenarVacios.dura_mins = 0;
        }
        if (llenarVacios.dura_segs == "") {
            llenarVacios.dura_segs = 0;
        }
        return llenarVacios;
    }

    function fetchCrearEjercicio() {
        document.getElementById("btnDialogoNuevoEjercicio").click();
        document.getElementById("btnModalLoading").click();
        const url = params.datos.myUrl + "ejercicios";
        const myExercise = llevarVaciosDuracionEjercicios();
        axios
            .post(url, myExercise, {
                headers: {
                    "X-CSRF-TOKEN": params.token,
                    "Content-Type": "application/json",
                },
            })
            .then((response) => {
                if (response.data.length > 0) {
                    mostrarAlert(
                        "¡Nuevo ejercicio registrado!",
                        "success",
                        500,
                    );
                    setPlanes(response.data);
                    //Actualizar contenido rutinas
                    actualizarVistaRutinas(ejercicio.plan, response.data);
                    //Actualizar vista ejercicios
                    let rutinaSelected = null;
                    response.data.forEach((element) => {
                        if (element.id == ejercicio.plan) {
                            rutinaSelected = element.rutinas;
                            element.rutinas.forEach((element1) => {
                                if (element1.id == ejercicio.rutina) {
                                    rutinaSelected = element1;
                                }
                            });
                        }
                    });
                    setEjercicios(
                        procesarSeleccionarEjercicios(rutinaSelected),
                    );
                    setEjercicio({
                        ...ejercicio,
                        id: "",
                        ejercicio: "",
                        comentarios: "",
                        dura_mins: 1,
                        dura_segs: 0,
                        reps: 4,
                        descanso: true,
                        desc_mins: 1,
                        desc_segs: 0,
                    });
                } else {
                    mostrarAlert("¡Ha ocurrido un error...!", "success", 2000);
                }
                document.getElementById("btnCloseModalLoading").click();
            })
            .catch((error) => {
                mostrarAlert(error.response?.data?.message, "error", 3000);
            });
    }

    function fetchBorrarEjercicio(ejercicio) {
        document.getElementById("btnModalLoading").click();
        axios
            .delete(`/ejercicios/${ejercicio.id}`, {
                headers: {
                    "X-CSRF-TOKEN": params.token,
                    "Content-Type": "application/json",
                },
            })
            .then((response) => {
                if (response.data.length > 0) {
                    mostrarAlert("¡Ejercicio eliminado!", "success", 500);
                    setPlanes(response.data);
                    //Actualizar contenido rutinas
                    actualizarVistaRutinas(ejercicio.plan, response.data);
                    //Actualizar vista ejercicios
                    let rutinaSelected = null;
                    response.data.forEach((element) => {
                        if (element.id == ejercicio.plan) {
                            rutinaSelected = element.rutinas;
                            element.rutinas.forEach((element1) => {
                                if (element1.id == ejercicio.rutina) {
                                    rutinaSelected = element1;
                                }
                            });
                        }
                    });
                    setEjercicios(
                        procesarSeleccionarEjercicios(rutinaSelected),
                    );
                } else {
                    mostrarAlert(response, "error", 2000);
                }
                document.getElementById("btnCloseModalLoading").click();
            })
            .catch((error) => {
                mostrarAlert(error.response?.data?.message, "error", 3000);
                document.getElementById("btnCloseModalLoading").click();
            });
    }

    function fetchActualizarRutina() {
        document.getElementById("btnDialogoNuevaRutina").click();
        document.getElementById("btnModalLoading").click();
        axios
            .put(`/rutinas/${rutina.id}`, rutina, {
                headers: {
                    "X-CSRF-TOKEN": params.token,
                    "Content-Type": "application/json",
                },
            })
            .then((response) => {
                if (response.data.length > 0) {
                    mostrarAlert("¡Rutina actualizada!", "success", 500);
                    setRutina({
                        id: "",
                        rutina: "",
                        comentarios: "",
                        cod_plan: "",
                    });
                    actualizarVistaRutinas(rutina.cod_plan, response.data);
                } else {
                    mostrarAlert("¡Ha ocurrido un error...!", "error", 2000);
                }
                document.getElementById("btnCloseModalLoading").click();
            })
            .catch((error) => {
                mostrarAlert(error.response?.data?.message, "error", 3000);
                document.getElementById("btnCloseModalLoading").click();
            });
    }

    function fetchCrearRutina() {
        document.getElementById("btnDialogoNuevaRutina").click();
        document.getElementById("btnModalLoading").click();
        const url = params.datos.myUrl + "rutinas";
        axios
            .post(url, rutina, {
                headers: {
                    "X-CSRF-TOKEN": params.token,
                    "Content-Type": "application/json",
                },
            })
            .then((response) => {
                if (response.data.length > 0) {
                    mostrarAlert("¡Nueva rutina registrada!", "success", 500);
                    setPlanes(response.data);
                    setRutina({
                        id: "",
                        rutina: "",
                        comentarios: "",
                        cod_plan: "",
                    });
                    actualizarVistaRutinas(rutina.cod_plan, response.data);
                } else {
                    mostrarAlert("¡Ha ocurrido un error...!", "success", 2000);
                }
                document.getElementById("btnCloseModalLoading").click();
            })
            .catch((error) => {
                mostrarAlert(error.response?.data?.message, "error", 3000);
            });
    }

    function actualizarVistaRutinas(cod_plan, planes) {
        let plan = null;
        planes.forEach((element) => {
            if (cod_plan == element.id) {
                plan = element;
            }
        });
        setRutinas(plan);
    }

    function fetchActualizarPlan() {
        document.getElementById("btnDialogoNuevoPlan").click();
        document.getElementById("btnModalLoading").click();
        axios
            .put(`/plan/${plan.id}`, plan, {
                headers: {
                    "X-CSRF-TOKEN": params.token,
                    "Content-Type": "application/json",
                },
            })
            .then((response) => {
                if (response.data.length > 0) {
                    mostrarAlert("¡Plan actualizado!", "success", 500);
                    setPlanes(response.data);
                    setPlan({ id: "", plan: "", comentarios: "" });
                } else {
                    mostrarAlert("¡Ha ocurrido un error...!", "error", 2000);
                }
                document.getElementById("btnCloseModalLoading").click();
            })
            .catch((error) => {
                mostrarAlert(error.response?.data?.message, "error", 3000);
                document.getElementById("btnCloseModalLoading").click();
            });
    }

    function fetchCrearPlan() {
        document.getElementById("btnDialogoNuevoPlan").click();
        document.getElementById("btnModalLoading").click();
        axios
            .post("/plan", plan, {
                headers: {
                    "X-CSRF-TOKEN": params.token,
                    "Content-Type": "application/json",
                },
            })
            .then((response) => {
                if (response.data.length > 0) {
                    mostrarAlert("¡Nuevo plan registrado!", "success", 500);
                    setPlanes(response.data);
                    setPlan({ id: "", plan: "", comentarios: "" });
                } else {
                    mostrarAlert("¡Ha ocurrido un error...!", "success", 2000);
                }
                document.getElementById("btnCloseModalLoading").click();
            })
            .catch((error) => {
                mostrarAlert(error.response?.data?.message, "error", 3000);
            });
    }

    function fetchBorrarPlan(plan) {
        document.getElementById("btnDialogoNuevoPlan").click();
        document.getElementById("btnModalLoading").click();
        axios
            .delete(`/plan/${plan.id}`, {
                headers: {
                    "X-CSRF-TOKEN": params.token,
                    "Content-Type": "application/json",
                },
            })
            .then((response) => {
                if (response.data.check == "¡Plan eliminado!") {
                    mostrarAlert("¡Plan eliminado!", "success", 500);
                    setPlanes(response.data.planes);
                } else {
                    mostrarAlert(response.data.check, "error", 2000);
                }
                document.getElementById("btnCloseModalLoading").click();
            })
            .catch((error) => {
                mostrarAlert(error.response?.data?.message, "error", 3000);
                document.getElementById("btnCloseModalLoading").click();
            });
    }

    function abrirDialogoEliminarPlan(plan) {
        Swal.fire({
            title: "¿Eliminar plan " + plan.plan + " ?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Si, eliminar!",
        }).then((result) => {
            if (result.isConfirmed) {
                fetchBorrarPlan(plan);
            }
        });
    }

    function abrirDialogoEliminarRutina(rutina) {
        Swal.fire({
            title: "¿Eliminar rutina " + rutina.rutina + " ?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Si, eliminar!",
        }).then((result) => {
            if (result.isConfirmed) {
                fetchBorrarRutina(rutina);
            }
        });
    }

    function abrirDialogoEliminarEjercicio(ejercicio) {
        Swal.fire({
            title: "¿Eliminar ejercicio " + ejercicio.ejercicio + " ?",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#d33",
            cancelButtonColor: "#3085d6",
            confirmButtonText: "Si, eliminar!",
        }).then((result) => {
            if (result.isConfirmed) {
                fetchBorrarEjercicio(ejercicio);
            }
        });
    }

    function fetchBorrarRutina(rutina) {
        document.getElementById("btnDialogoNuevaRutina").click();
        document.getElementById("btnModalLoading").click();
        axios
            .delete(`/rutinas/${rutina.id}`, {
                headers: {
                    "X-CSRF-TOKEN": params.token,
                    "Content-Type": "application/json",
                },
            })
            .then((response) => {
                if (response.data.check == "¡Rutina eliminada!") {
                    mostrarAlert("¡Rutina eliminada!", "success", 500);
                    setPlanes(response.data.planes);
                    actualizarVistaRutinas(
                        rutina.cod_plan,
                        response.data.planes,
                    );
                } else {
                    mostrarAlert(response.data.check, "error", 2000);
                }
                document.getElementById("btnCloseModalLoading").click();
            })
            .catch((error) => {
                mostrarAlert(error.response?.data?.message, "error", 3000);
                document.getElementById("btnCloseModalLoading").click();
            });
    }

    function mostrarAlertaCierreApp() {
        Swal.fire({
            title: "¡Si vuelves a dar atras, se cerrará la aplicación!",
            icon: "warning",
            draggable: true,
            confirmButtonText: "Continuar en la app",
        });
    }

    function activarHover(e) {
        document.getElementById(e + "divCategorias").style.boxShadow =
            "0px 15px 26px rgba(0, 0, 0, 0.50)";
        document.getElementById(e + "divCategorias").style[
            "-webkit-transition"
        ] = "all 0.2s ease-in";
        document.getElementById(e + "divCategorias").style["-moz-transition"] =
            "all 0.2s ease-in";
        document.getElementById(e + "divCategorias").style["-o-transition"] =
            "all 0.2s ease-in";
        document.getElementById(e + "divCategorias").style.transition =
            "all 0.1s ease-in";
        document.getElementById(e + "divCategorias").style.marginTop = "10px";
    }

    function desactivarHover(e) {
        document.getElementById(e + "divCategorias").style.boxShadow =
            "0px 0px 0px rgba(0, 0, 0, 0.50)";
        document.getElementById(e + "divCategorias").style[
            "-webkit-transition"
        ] = "all 0.2s ease-in";
        document.getElementById(e + "divCategorias").style["-moz-transition"] =
            "all 0.2s ease-in";
        document.getElementById(e + "divCategorias").style["-o-transition"] =
            "all 0.2s ease-in";
        document.getElementById(e + "divCategorias").style.transition =
            "all 0.2s ease-in";
        document.getElementById(e + "divCategorias").style.marginTop = "0px";
    }

    function goRutinas(item) {
        setRutinas(item);
        setVentana("Rutinas");
    }

    function seleccionarEjercicios(item) {
        setEjercicios(procesarSeleccionarEjercicios(item));
        setVentana("Ejercicios");
        //Para crear nuevo ejercicio.
        setEjercicio({
            ...ejercicio,
            plan: item.cod_plan,
            rutina: item.id,
        });
    }

    function procesarSeleccionarEjercicios(rutina) {
        const ejers = [];
        rutina.ejercicios.forEach((element) => {
            const duracionEjercicio =
                parseInt(element.dura_mins) * 60 + parseInt(element.dura_segs);
            const duracionDescanso =
                parseInt(element.desc_mins) * 60 + parseInt(element.desc_segs);

            const originalObject = element;
            const ejercicio = { ...originalObject };
            ejercicio.duracion = duracionEjercicio;
            ejercicio.check_descanso = ejercicio.descanso;
            ejercicio.descanso = duracionDescanso;
            ejers.push(ejercicio);
        });
        return ejers;
    }

    function abrirDialogoEditarEjercicio(ejer) {
        setEjercicio(ejer);
        document.getElementById("btnDialogoNuevoEjercicio").click();
    }

    function abrirDialogoNuevoEjercicio() {
        setEjercicio({
            ...ejercicio,
            id: "",
            ejercicio: "",
            comentarios: "",
            dura_mins: 1,
            dura_segs: 0,
            reps: 4,
            descanso: true,
            desc_mins: 1,
            desc_segs: 0,
        });
        document.getElementById("btnDialogoNuevoEjercicio").click();
    }

    function goNuevoPlan() {
        setPlan({ id: "", plan: "", comentarios: "" });
        document.getElementById("btnDialogoNuevoPlan").click();
    }

    function abrirDialogoEditarPlan(plan) {
        setPlan(plan);
        document.getElementById("btnDialogoNuevoPlan").click();
    }

    function abrirDialogoNuevaRutina(plan) {
        setRutina({
            ...rutina,
            id: "",
            cod_plan: plan.id,
            rutina: "",
            comentarios: "",
        });
        document.getElementById("btnDialogoNuevaRutina").click();
    }

    function abrirDialogoEditarRutina(plan) {
        setRutina(plan);
        document.getElementById("btnDialogoNuevaRutina").click();
    }

    function fetchPlanFavorito(item) {
        document.getElementById("btnModalLoading").click();
        axios
            .get(`plan/${item.id}`)
            .then((response) => {
                if (response.data.favorito) {
                    mostrarAlert(
                        "¡Plan marcado como favorito!",
                        "success",
                        500,
                    );
                } else {
                    mostrarAlert("¡El plan ya no es favorito!", "success", 500);
                }
                setPlanes(response.data.planes);
                document.getElementById("btnModalLoading").click();
            })
            .catch((error) => {
                mostrarAlert(error, "error", 2500);
                document.getElementById("btnModalLoading").click();
            });
    }

    function cambioDescansoEjercicio() {
        let rest = true;
        if (ejercicio.descanso) {
            rest = false;
        }
        setEjercicio({
            ...ejercicio,
            descanso: rest,
            desc_mins: 0,
            desc_segs: 0,
        });
    }

    return (
        <>
            <Head title="Planes" />
            <AuthenticatedLayout>
                <div
                    style={{
                        display: ventana == "Planes" ? "" : "none",
                        marginTop: "0.8em",
                    }}
                    className="container"
                >
                    <h1
                        style={{ fontSize: "1.4em", padding: "0.5em" }}
                        className="titulo rounded"
                    >
                        Planes de entrenamiento
                    </h1>
                    <div className="row">
                        {planes.map((item, index) => {
                            return (
                                <div
                                    style={{
                                        marginTop:
                                            window.screen.width >= 600
                                                ? "1em"
                                                : "0.5em",
                                        cursor: "pointer",
                                    }}
                                    key={index}
                                    className="col-6 rounded"
                                >
                                    <div
                                        onTouchEnd={() =>
                                            desactivarHover(index)
                                        }
                                        onTouchStart={() => activarHover(index)}
                                        className="card border border card-flyer pointer"
                                        id={index + "divCategorias"}
                                        style={{
                                            padding: "0.5em",
                                            position: "relative",
                                        }}
                                    >
                                        <svg
                                            onClick={() =>
                                                abrirDialogoEditarPlan(item)
                                            }
                                            style={{
                                                position: "absolute",
                                                top: "10px",
                                                left: "10px",
                                            }}
                                            xmlns="http://www.w3.org/2000/svg"
                                            width="20"
                                            height="20"
                                            fill="#79ad80"
                                            className="bi bi-pencil-square"
                                            viewBox="0 0 16 16"
                                        >
                                            <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z" />
                                            <path
                                                fillRule="evenodd"
                                                d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5z"
                                            />
                                        </svg>

                                        {item.favorito ? (
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="16"
                                                height="16"
                                                fill="red"
                                                className="bi bi-heart-fill"
                                                viewBox="0 0 16 16"
                                                onClick={() =>
                                                    fetchPlanFavorito(item)
                                                }
                                                style={{
                                                    position: "absolute",
                                                    top: "10px",
                                                    right: "10px",
                                                }}
                                            >
                                                <path
                                                    fillRule="evenodd"
                                                    d="M8 1.314C12.438-3.248 23.534 4.735 8 15-7.534 4.736 3.562-3.248 8 1.314"
                                                />
                                            </svg>
                                        ) : (
                                            <svg
                                                xmlns="http://www.w3.org/2000/svg"
                                                width="16"
                                                height="16"
                                                fill="currentColor"
                                                className="bi bi-heart"
                                                viewBox="0 0 16 16"
                                                style={{
                                                    position: "absolute",
                                                    top: "10px",
                                                    right: "10px",
                                                }}
                                                onClick={() =>
                                                    fetchPlanFavorito(item)
                                                }
                                            >
                                                <path d="m8 2.748-.717-.737C5.6.281 2.514.878 1.4 3.053c-.523 1.023-.641 2.5.314 4.385.92 1.815 2.834 3.989 6.286 6.357 3.452-2.368 5.365-4.542 6.286-6.357.955-1.886.838-3.362.314-4.385C13.486.878 10.4.28 8.717 2.01zM8 15C-7.333 4.868 3.279-3.04 7.824 1.143q.09.083.176.171a3 3 0 0 1 .176-.17C12.72-3.042 23.333 4.867 8 15" />
                                            </svg>
                                        )}

                                        <img
                                            style={{
                                                padding: "0.2em",
                                                maxWidth: "50%",
                                                height: "auto",
                                            }}
                                            className="centerImg card-img-top img-fluid rounded"
                                            src={boy}
                                            alt="productos"
                                            onClick={() => goRutinas(item)}
                                        />
                                        <h1
                                            style={{
                                                marginTop: "0.2em",
                                                fontSize: "1.4em",
                                                textAlign: "center",
                                                color: "black",
                                            }}
                                            className="card-title superTitulo"
                                            onClick={() => goRutinas(item)}
                                        >
                                            {item.plan}
                                        </h1>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
                <div style={{ display: ventana == "Rutinas" ? "" : "none" }}>
                    <Rutinas
                        seleccionarEjercicios={seleccionarEjercicios}
                        setVentana={setVentana}
                        rutinas={rutinas}
                        abrirDialogoNuevaRutina={abrirDialogoNuevaRutina}
                        abrirDialogoEditarRutina={abrirDialogoEditarRutina}
                    ></Rutinas>
                </div>
                <div style={{ display: ventana == "Ejercicios" ? "" : "none" }}>
                    <Ejercicios
                        setVentana={setVentana}
                        ejercicios={ejercicios}
                        ventana={ventana}
                        rutinas={rutinas}
                        rutina={rutina}
                        abrirDialogoNuevoEjercicio={abrirDialogoNuevoEjercicio}
                        abrirDialogoEliminarEjercicio={
                            abrirDialogoEliminarEjercicio
                        }
                        abrirDialogoEditarEjercicio={
                            abrirDialogoEditarEjercicio
                        }
                          //Cuando se presiona pausa se reinicia el conteo de la alerta apagado de pantalla.
                        reiniciarAlertApagadoPantalla={iniciarConteo}
                    ></Ejercicios>
                </div>
                <div style={{ display: ventana == "Planes" ? "" : "none" }}>
                    <BotonFlotante
                        colorFondo="#79ad80"
                        onClick={goNuevoPlan}
                    ></BotonFlotante>
                </div>
                <button
                    type="button"
                    id="btnDialogoNuevoPlan"
                    style={{ display: "none" }}
                    data-toggle="modal"
                    data-target="#dialogoNuevoPlan"
                ></button>
                <DialogoNuevoPlan
                    plan={plan}
                    cambioPlan={cambioPlan}
                    abrirDialogoEliminar={abrirDialogoEliminarPlan}
                    validarCamposPlan={validarCamposPlan}
                ></DialogoNuevoPlan>
                <button
                    type="button"
                    id="btnDialogoNuevaRutina"
                    style={{ display: "none" }}
                    data-toggle="modal"
                    data-target="#dialogoNuevaRutina"
                ></button>
                <DialogoNuevaRutina
                    rutina={rutina}
                    cambioRutina={cambioRutina}
                    abrirDialogoEliminarRutina={abrirDialogoEliminarRutina}
                    validarCamposRutina={validarCamposRutina}
                ></DialogoNuevaRutina>
                <button
                    type="button"
                    id="btnDialogoNuevoEjercicio"
                    style={{ display: "none" }}
                    data-toggle="modal"
                    data-target="#dialogoNuevoEjercicio"
                ></button>
                <DialogoNuevoEjercicio
                    ejercicio={ejercicio}
                    cambioEjercicio={cambioEjercicio}
                    validarCamposEjercicio={validarCamposEjercicio}
                    cambioDescansoEjercicio={cambioDescansoEjercicio}
                ></DialogoNuevoEjercicio>
                <DialogoLoading url={params.datos.myUrl}></DialogoLoading>
            </AuthenticatedLayout>
        </>
    );
}
