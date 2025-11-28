<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('usuarios', function (Blueprint $table) {
            $table->id();

            // 👤 Datos personales
            $table->string('nombres');
            $table->string('apellidos');
            $table->string('telefono')->nullable();
            $table->string('genero')->nullable();
            $table->string('email')->unique();
            $table->string('password');

            // 🔹 Rol del usuario: admin | recolector | usuario
            $table->enum('role', ['admin', 'recolector', 'usuario'])->default('usuario');

            // 🔹 Estado activo/inactivo
            $table->boolean('estado')->default(true);

            // 💰 Puntos acumulados del usuario
            $table->unsignedInteger('puntaje')->default(0)
                ->comment('Puntos ecológicos o de actividad acumulados');

            // 🌟 Reputación promedio (escala 2–10 tipo inDrive)
            $table->decimal('rating_promedio', 4, 2)
                ->default(0.00)
                ->comment('Promedio de calificación del usuario (2–10, múltiplos de 2)');

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('usuarios');
    }
};
