<?php

namespace App\Http\Controllers\Recolector;

use App\Http\Controllers\Controller;
use App\Models\PuntoRecoleccion;
use App\Models\Usuario;
use Illuminate\Http\Request;

class RankingController extends Controller
{
    /**
     * 📊 Retorna datos del ranking de recolectores (para el dashboard y tabla)
     */
    public function data()
    {
        // 🔹 Obtener todos los recolectores activos
        $recolectores = Usuario::query()
            ->where('role', 'recolector')
            ->where('estado', true)
            ->select('id', 'nombres', 'apellidos', 'email', 'puntaje', 'rating_promedio')
            ->orderByDesc('rating_promedio')
            ->orderByDesc('puntaje')
            ->get()
            ->map(function ($r) {
                // Contar recolecciones completadas
                $r->recolecciones = PuntoRecoleccion::where('recolector_id', $r->id)
                    ->where('estado', 'completado')
                    ->count();

                // Imagen (si más adelante agregás una columna foto)
                $r->foto_url = null;
                return $r;
            });

        return response()->json([
            'ok' => true,
            'recolectores' => $recolectores,
        ]);
    }
}
