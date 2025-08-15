import TemporizadorConAnillo from "../Ejercicios/TemporizadorConAnillo";
import "../../../css/general.css";
import rutinaLogo from "../../../../public/Images/routine.jpg";
import { useState, useEffect } from "react";

export default function Rutinas(params) {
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

    return (
        <>
            <div className="container">
                <div
                    style={{ textAlign: "center" }}
                    className="row justify-content-center"
                >
                    <div className="col-6">
                        <button
                            onClick={() => params.setVentana("Planes")}
                            style={{ display: "flex", marginTop: "0.5em" }}
                            className="btn btn-primary"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                fill="currentColor"
                                className="bi bi-arrow-left-circle-fill"
                                viewBox="0 0 16 16"
                                style={{
                                    marginTop: "0.2em",
                                    marginRight: "0.4em",
                                }}
                            >
                                <path d="M8 0a8 8 0 1 0 0 16A8 8 0 0 0 8 0m3.5 7.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z" />
                            </svg>
                            Regresar
                        </button>
                    </div>
                    <div className="col-6">
                        <button
                            onClick={() =>
                                params.abrirDialogoNuevaRutina(params.rutinas)
                            }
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
                    }}
                    className="titulo rounded"
                >
                    Rutina
                </h1>
                <div className="row">
                    {params.rutinas
                        ? params.rutinas.rutinas.map((item, index) => {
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
                                          onTouchStart={() =>
                                              activarHover(index)
                                          }
                                          className="card border border card-flyer pointer"
                                          id={index + "divCategorias"}
                                          style={{ padding: "0.5em" }}
                                      >
                                          <svg
                                              onClick={() =>
                                                  params.abrirDialogoEditarRutina(item)
                                              }
                                              style={{ marginLeft: "auto" }}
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
                                          <img
                                              style={{
                                                  padding: "0em",
                                                  maxWidth: "90%",
                                                  height: "auto",
                                              }}
                                              className="centerImg card-img-top img-fluid rounded"
                                              src={rutinaLogo}
                                              alt="productos"
                                              onClick={() =>
                                                  params.seleccionarEjercicios(
                                                      item
                                                  )
                                              }
                                          />
                                          <h1
                                              style={{
                                                  marginTop: "0.2em",
                                                  fontSize: "1.4em",
                                                  textAlign: "center",
                                                  color: "black",
                                              }}
                                              className="card-title superTitulo"
                                              onClick={() =>
                                                  params.seleccionarEjercicios(
                                                      item
                                                  )
                                              }
                                          >
                                              {item.rutina}
                                          </h1>
                                      </div>
                                  </div>
                              );
                          })
                        : ""}
                </div>
            </div>
        </>
    );
}
