import React from "react";
import { useState, useEffect } from "react";
import GlobalFunctions from "../Services/GlobalFunctions";
import PrimaryButton from "@/Components/PrimaryButton";
import SecondaryButton from "@/Components/SecondaryButton";

const DialogoNuevoEjercicio = (params) => {
    const glob = new GlobalFunctions();

    return (
        <div
            className="modal fade bd-example-modal-lg"
            id="dialogoNuevoEjercicio"
            tabIndex="-1"
            role="dialog"
            aria-labelledby="myLargeModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1
                            style={{ fontSize: "1.5em", marginLeft: "0.2em" }}
                            className="modal-title"
                        >
                            {params.ejercicio.id == ""
                                ? "Crear ejercicio"
                                : "Editar ejercicio"}
                        </h1>
                    </div>
                    <div className="container" style={{ margin: "0.2em" }}>
                        <div className="mb-2">
                            <label htmlFor="ejercicio" className="form-label">
                                Ejercicio
                            </label>
                            <input
                                type="text"
                                className="form-control rounded"
                                id="ejercicio"
                                name="ejercicio"
                                onChange={params.cambioEjercicio}
                                value={params.ejercicio.ejercicio}
                            />
                        </div>
                        <div className="mb-2">
                            <label htmlFor="comentarios" className="form-label">
                                Comentarios
                            </label>
                            <textarea
                                className="form-control rounded"
                                id="comentarios"
                                name="comentarios"
                                rows="1"
                                onChange={params.cambioEjercicio}
                                value={params.ejercicio.comentarios}
                            ></textarea>
                        </div>
                        <div className="row mb-2">
                            <label className="form-label">Duración ejercicio</label>
                            <div className="col">
                                  <label className="form-label">Minutos</label>
                                <input
                                    type="number"
                                    className="form-control rounded"
                                    id="dura_mins"
                                    name="dura_mins"
                                    placeholder="Minutos"
                                    onChange={params.cambioEjercicio}
                                    value={params.ejercicio.dura_mins}
                                />
                            </div>
                            <div className="col">
                                  <label className="form-label">Segundos</label>
                                <input
                                    type="number"
                                    className="form-control rounded"
                                    id="dura_segs"
                                    name="dura_segs"
                                    placeholder="Segundos"
                                    onChange={params.cambioEjercicio}
                                    value={params.ejercicio.dura_segs}
                                />
                            </div>
                        </div>
                        <div className="row mb-2">
                            <div className="col">
                                <label className="form-label">
                                    N° repeticiones
                                </label>
                                <input
                                    type="number"
                                    className="form-control rounded"
                                    id="reps"
                                    name="reps"
                                    placeholder="Reps"
                                    onChange={params.cambioEjercicio}
                                    value={params.ejercicio.reps}
                                />
                            </div>
                            <div className="col">
                                <h5
                                    style={{ marginTop: "0.2em" }}
                                    className="form-label"
                                >
                                    Descanso?
                                </h5>
                                <label
                                    style={{ marginTop: "0.7em" }}
                                    className="relative inline-flex  cursor-pointer"
                                >
                                    <input
                                        checked={params.ejercicio.descanso}
                                        type="checkbox"
                                        className="sr-only peer"
                                        name="descanso"
                                        onChange={
                                            params.cambioDescansoEjercicio
                                        }
                                        value={params.ejercicio.descanso}
                                    />
                                    <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600"></div>
                                    <span style={{ marginLeft: "0.5em" }}>
                                        {params.ejercicio.descanso
                                            ? "Si"
                                            : "No"}
                                    </span>
                                </label>
                            </div>
                        </div>
                        {/* Duración de Descanso */}
                        <div
                            style={{
                                marginTop: '1em',
                                display: params.ejercicio.descanso
                                    ? ""
                                    : "none",
                            }}
                            className="row mb-2"
                        >
                            <label className="form-label">
                                Duración de Descanso
                            </label>
                            <div className="col">
                                <label className="form-label">Minutos</label>
                                <input
                                    type="number"
                                    className="form-control rounded"
                                    id="desc_mins"
                                    name="desc_mins"
                                    placeholder="Minutos"
                                    onChange={params.cambioEjercicio}
                                    value={params.ejercicio.desc_mins}
                                />
                            </div>
                            <div className="col">
                                <label className="form-label">Segundos</label>
                                <input
                                    type="number"
                                    className="form-control rounded"
                                    id="desc_segs"
                                    name="desc_segs"
                                    placeholder="Segundos"
                                    onChange={params.cambioEjercicio}
                                    value={params.ejercicio.desc_segs}
                                />
                            </div>
                        </div>
                        <div className="modal-footer">
                            <SecondaryButton
                                type="button"
                                className="btn btn-secondary"
                                data-dismiss="modal"
                            >
                                Cancelar
                            </SecondaryButton>
                            <PrimaryButton
                                type="button"
                                className="btn btn-success"
                                onClick={params.validarCamposEjercicio}
                            >
                                {params.ejercicio.id == ""
                                    ? "Crear ejercicio"
                                    : "Editar ejercicio"}
                            </PrimaryButton>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DialogoNuevoEjercicio;
