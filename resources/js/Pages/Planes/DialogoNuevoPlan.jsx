import React from "react";
import { useState, useEffect } from "react";
import GlobalFunctions from "../Services/GlobalFunctions";
import PrimaryButton from "@/Components/PrimaryButton";
import SecondaryButton from "@/Components/SecondaryButton";

const DialogoNuevoPlan = (params) => {
    const glob = new GlobalFunctions();

    return (
        <div
            className="modal fade bd-example-modal-lg"
            id="dialogoNuevoPlan"
            tabIndex="-1"
            role="dialog"
            aria-labelledby="myLargeModalLabel"
            aria-hidden="true"
        >
            <div className="modal-dialog modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h1
                            style={{ fontSize: "1.5em", marginLeft: "0.5em" }}
                            className="modal-title"
                        >
                            {params.plan.id == ""
                                ? "Crear plan"
                                : "Editar plan"}
                        </h1>
                        <button
                            onClick={()=>params.abrirDialogoEliminar(params.plan)}
                            id="btnDialogoEliminar"
                            style={{
                                marginTop: "0.5em",
                                display: params.plan.id != "" ? "" : "none",
                                backgroundColor: "red",
                            }}
                            className="btn btn-danger"
                            type="button"
                        >
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="16"
                                height="16"
                                fill="currentColor"
                                className="bi bi-trash"
                                viewBox="0 0 16 16"
                            >
                                <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z" />
                                <path
                                    fillRule="evenodd"
                                    d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"
                                />
                            </svg>
                        </button>
                    </div>
                    <div className="container" style={{ margin: "0.2em" }}>
                        <input
                            onChange={params.cambioPlan}
                            className="form-control rounded"
                            type="text"
                            name="plan"
                            placeholder="Nombre plan"
                            value={params.plan.plan}
                        />
                        <textarea
                            style={{ marginTop: "0.5em" }}
                            onChange={params.cambioPlan}
                            className="form-control rounded"
                            type="text"
                            name="comentarios"
                            placeholder="Comentarios..."
                            value={params.plan.comentarios}
                        />
                        <div className="modal-footer">
                            <SecondaryButton
                                type="button"
                                className="btn btn-secondary"
                                data-dismiss="modal"
                            >
                                Cancelar
                            </SecondaryButton>
                            <PrimaryButton
                                type="submit"
                                id="btnIngresar"
                                className="btn btn-success"
                                onClick={params.validarCamposPlan}
                            >
                                {params.plan.id == ""
                                    ? "Crear plan"
                                    : "Editar plan"}
                            </PrimaryButton>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DialogoNuevoPlan;
