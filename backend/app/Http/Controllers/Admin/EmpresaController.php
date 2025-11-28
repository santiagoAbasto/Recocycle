<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Empresa;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Storage;

class EmpresaController extends Controller
{
    // 📋 Listado de empresas
    public function index()
    {
        $empresas = Empresa::all();
        return Inertia::render('Admin/Empresas/Index', [
            'empresas' => $empresas
        ]);
    }

    // 🏗️ Crear nueva empresa
    public function create()
    {
        return Inertia::render('Admin/Empresas/Create');
    }

    // 💾 Guardar nueva empresa
    public function store(Request $request)
    {
        $data = $request->validate([
            'nombre' => 'required|string|max:255',
            'correo' => 'required|email|unique:empresas',
            'contacto' => 'nullable|string|max:20',
            'password' => 'required|string|min:6',
            'logo' => 'nullable|image|mimes:jpg,png,jpeg|max:2048',
            'categorias' => 'nullable|array',
        ]);

        // 📦 Subir logo
        if ($request->hasFile('logo')) {
            $data['logo'] = $request->file('logo')->store('logos', 'public');
        }

        // 🏢 Crear empresa (sin password)
        $empresa = \App\Models\Empresa::create([
            'nombre' => $data['nombre'],
            'correo' => $data['correo'],
            'contacto' => $data['contacto'],
            'logo' => $data['logo'] ?? null,
            'categorias' => json_encode($data['categorias'] ?? []),
            'activo' => true,
        ]);

        // 👤 Crear usuario recolector vinculado
        \App\Models\Usuario::create([
            'nombres' => $data['nombre'],
            'apellidos' => 'Empresa',
            'telefono' => $data['contacto'] ?? null,
            'genero' => 'No especificado',
            'email' => $data['correo'],
            'password' => $data['password'], // 🔐 mutator se encarga del hash
            'role' => 'recolector',
            'estado' => true,
            'puntaje' => 0,
            'rating_promedio' => 0.0,
        ]);

        return redirect()
            ->route('admin.empresas.index')
            ->with('success', 'Empresa registrada correctamente y usuario recolector creado.');
    }
    // ✏️ Editar empresa existente
    public function edit(Empresa $empresa)
    {
        return Inertia::render('Admin/Empresas/Edit', [
            'empresa' => $empresa
        ]);
    }

    // 🔁 Actualizar empresa
    public function update(Request $request, Empresa $empresa)
    {
        $data = $request->validate([
            'nombre' => 'required|string|max:255',
            'correo' => 'required|email|unique:empresas,correo,' . $empresa->id,
            'contacto' => 'nullable|string|max:20',
            'logo' => 'nullable|image|mimes:jpg,png,jpeg|max:2048',
            'categorias' => 'nullable|array',
            'activo' => 'boolean',
        ]);

        // ✅ Si hay un nuevo logo, reemplazar el anterior
        if ($request->hasFile('logo')) {
            if ($empresa->logo) {
                Storage::disk('public')->delete($empresa->logo);
            }

            $data['logo'] = $request->file('logo')->store('logos', 'public');
        } else {
            // ✅ Mantener el logo existente si no se sube uno nuevo
            $data['logo'] = $empresa->logo;
        }

        // ✅ Asegurar formato JSON correcto
        $data['categorias'] = json_encode($data['categorias'] ?? []);

        $empresa->update($data);

        return redirect()
            ->route('admin.empresas.index')
            ->with('success', 'Empresa actualizada correctamente.');
    }


    // 🗑️ Eliminar empresa
    public function destroy(Empresa $empresa)
    {
        if ($empresa->logo) {
            Storage::disk('public')->delete($empresa->logo);
        }
        $empresa->delete();

        return back()->with('success', 'Empresa eliminada correctamente.');
    }
}
