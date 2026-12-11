<?php

namespace App\Http\Controllers;

use Illuminate\Support\Facades\Auth;
use DB;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Redirect;
use Inertia\Inertia;
use stdClass;

class PlanesController extends Controller
{
    public function index()
    {
        $user = Auth::user();
        if ($user!=null) {
            $planes = $this->getPlanes();
            $token = csrf_token();
            $datos = $this->cargarDatosGenerales();
            return Inertia::render('Welcome', compact('datos', 'planes', 'token'));
        } else {
             return Inertia::render('Dashboard');
        }
    }

    public function getPlanes()
    {
        $planes = DB::table('planes')->orderBy('favorito', 'desc')->get();
        foreach ($planes as $key => $value) {
            $value->rutinas = DB::table('rutinas')->where('cod_plan', '=', $value->id)->get();
            foreach ($value->rutinas as $key => $value1) {
                $value1->ejercicios = DB::table('ejercicios')->where('rutina', '=', $value1->id)->get();
            }
        }
        return $planes;
    }

    public function cargarDatosGenerales()
    {
        $datos = new stdClass();
        // $datos->myUrl = "http://192.168.1.9:8000/";
        $datos->myUrl = "https://entrenamiento.tucasabonita.site/";
        return $datos;
    }

    public function create()
    {
        //
    }

    public function store(Request $request)
    {
        DB::table('planes')->insert([
            'plan' => $request->plan,
            'comentarios' => $request->comentarios
        ]);
        return response()->json($this->getPlanes());
    }

    public function show(string $id)
    {
        //Marcar como plan favorito
        $getPlan = DB::table('planes')->where('id', '=', $id)->first();
        $favorito = true;
        if ($getPlan != null) {
            if ($getPlan->favorito) {
                $favorito = false;
            }
        }
        DB::table('planes')->where('id', '=', $id)->update([
            'favorito' => $favorito
        ]);
        $respuesta = new stdClass();
        $respuesta->favorito = $favorito;
        $respuesta->planes = $this->getPlanes();
        return response()->json($respuesta);
    }

    public function edit(string $id)
    {
        //
    }

    public function update(Request $request, string $id)
    {
        $body = file_get_contents('php://input');
        $data = json_decode($body);
        DB::table('planes')->where('id', '=', $data->id)->update([
            'plan' => $data->plan,
            'comentarios' => $data->comentarios
        ]);
        return response()->json($this->getPlanes());
    }

    public function destroy(string $id)
    {
        $validarExistenciaRutinas = DB::table('rutinas')->where('cod_plan', '=', $id)->first();
        $respuesta = new stdClass();
        $respuesta->planes = [];
        $respuesta->check = "";
        if ($validarExistenciaRutinas != null) {
            $respuesta->check = "¡Plan con rutinas!";
        } else {
            DB::table('planes')->where('id', '=', $id)->delete();
            $respuesta->planes = $this->getPlanes();
            $respuesta->check = "¡Plan eliminado!";
        }
        return response()->json($respuesta);
    }
}
