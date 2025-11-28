<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Usuario;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RankingController extends Controller
{
    /**
     * Ranking general (usuarios o recolectores)
     * Filtros:
     *  - ?tipo=recolectores|usuarios (default: recolectores)
     *  - ?per_page= (default: 20)
     *  - ?q= (búsqueda por nombre/apellido)
     */
    public function index(Request $request)
    {
        $tipo    = $request->query('tipo', 'recolectores');
        $perPage = (int) ($request->query('per_page', 20));
        $q       = trim((string) $request->query('q', ''));

        $role = $tipo === 'usuarios' ? 'usuario' : 'recolector';

        $query = Usuario::query()
            ->where('role', $role)
            ->select(['id', 'nombres', 'apellidos', 'email', 'role', 'puntaje', 'rating_promedio'])
            ->when($q !== '', function ($qBuilder) use ($q) {
                $qBuilder->where(function ($w) use ($q) {
                    $w->where('nombres', 'ILIKE', "%{$q}%")
                        ->orWhere('apellidos', 'ILIKE', "%{$q}%");
                });
            })
            ->orderByDesc('rating_promedio')
            ->orderByDesc('puntaje');

        $items = $query->paginate($perPage)->withQueryString();

        if ($request->expectsJson()) {
            return response()->json([
                'items' => $items,
                'tipo'  => $tipo,
            ]);
        }

        return Inertia::render('Admin/Ranking/Index', [
            'items'   => $items,
            'tipo'    => $tipo,
            'filters' => [
                'q'        => $q,
                'per_page' => $perPage,
            ],
        ]);
    }
}
