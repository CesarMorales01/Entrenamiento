<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use stdClass;
use DB;

class EjerciciosController extends Controller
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
        $descanso = "si";
        if ($request->descanso != true) {
            $descanso = "no";
        }
        DB::table('ejercicios')->insert([
            'ejercicio' => $request->ejercicio,
            'comentarios' => $request->comentarios,
            'dura_mins' => $request->dura_mins,
            'dura_segs' => $request->dura_segs,
            'reps' => $request->reps,
            'descanso' => $descanso,
            'desc_mins' => $request->desc_mins,
            'desc_segs' => $request->desc_segs,
            'plan' => $request->plan,
            'rutina' => $request->rutina
        ]);
        $planes = app(PlanesController::class)->getPlanes();
        return response()->json($planes);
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
        $descanso = "si";
        if ($request->descanso != true) {
            $descanso = "no";
        }
        DB::table('ejercicios')->where('id', '=', $request->id)->update([
            'ejercicio' => $request->ejercicio,
            'comentarios' => $request->comentarios,
            'dura_mins' => $request->dura_mins,
            'dura_segs' => $request->dura_segs,
            'reps' => $request->reps,
            'descanso' => $descanso,
            'desc_mins' => $request->desc_mins,
            'desc_segs' => $request->desc_segs,
            'plan' => $request->plan,
            'rutina' => $request->rutina
        ]);
        $planes = app(PlanesController::class)->getPlanes();
        return response()->json($planes);
    }

    public function destroy(string $id)
    {
        DB::table('ejercicios')->where('id', '=', $id)->delete();
        $planes = app(PlanesController::class)->getPlanes();
        return response()->json($planes);
    }
}
