<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use stdClass;
use DB;

class RutinasController extends Controller
{
    public function index()
    {
        //
    }

    public function create()
    {
        //
    }

    public function store(Request $request)
    {
        DB::table('rutinas')->insert([
            'rutina' => $request->rutina,
            'comentarios' => $request->comentarios,
            'cod_plan' => $request->cod_plan
        ]);
        $planes = app(PlanesController::class)->getPlanes();
        return response()->json($planes, 200);
    }

    public function show(string $id)
    {
        //
    }

    public function edit(string $id)
    {
        //
    }

    public function update(Request $request, string $id)
    {
        $body = file_get_contents('php://input');
        $data = json_decode($body);
        DB::table('rutinas')->where('id', '=', $data->id)->update([
            'rutina' => $data->rutina,
            'comentarios' => $data->comentarios
        ]);
        $planes = app(PlanesController::class)->getPlanes();
        return response()->json($planes);
    }

    public function destroy(string $id)
    {
        $checkEjercicios = DB::table('ejercicios')->where('rutina', '=', $id)->first();
        $respuesta = new stdClass();
        $respuesta->planes = [];
        $respuesta->check = "";
        if ($checkEjercicios!=null) {
            $respuesta->check ="Rutina con ejercicios!";
        } else {
            DB::table('rutinas')->where('id', '=', $id)->delete();
            $respuesta->check ="¡Rutina eliminada!";
            $respuesta->planes = app(PlanesController::class)->getPlanes();
        }
        return response()->json($respuesta);
    }
}
