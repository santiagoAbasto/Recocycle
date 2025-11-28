@php
use Carbon\Carbon;
@endphp
<!DOCTYPE html>
<html lang="es">

<head>
    <meta charset="UTF-8">
    <title>Reporte de Recolectores - Recocycle</title>
    <style>
        @page {
            margin: 100px 40px 80px 40px;
        }

        body {
            font-family: 'DejaVu Sans', sans-serif;
            font-size: 12px;
            color: #222;
        }

        header {
            position: fixed;
            top: -80px;
            left: 0;
            right: 0;
            height: 70px;
            border-bottom: 3px solid #00c896;
            text-align: center;
        }

        footer {
            position: fixed;
            bottom: -60px;
            left: 0;
            right: 0;
            height: 50px;
            border-top: 3px solid #00c896;
            text-align: center;
            font-size: 10px;
            color: #666;
        }

        .logo {
            height: 65px;
            width: 65px;
            border-radius: 50%;
            object-fit: cover;
        }

        h2 {
            margin: 0;
            color: #003366;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            margin-top: 15px;
        }

        th,
        td {
            border: 1px solid #ccc;
            padding: 6px 8px;
            text-align: center;
        }

        th {
            background-color: #e9f5ff;
            color: #003366;
        }

        tr:nth-child(even) {
            background-color: #f9f9f9;
        }

        .summary {
            margin-top: 20px;
            border-top: 2px solid #00c896;
            padding-top: 10px;
        }

        .firma {
            margin-top: 40px;
            text-align: right;
            font-size: 12px;
        }

        .titulo {
            text-align: center;
            margin-bottom: 5px;
            color: #003366;
        }
    </style>
</head>

<body>

    <header>
        <table width="100%">
            <tr>
                <td width="15%" align="left">
                    <img src="{{ public_path('images/logo-recocycle.png') }}" class="logo">
                </td>
                <td width="70%" align="center">
                    <h2>Reporte de Recolectores</h2>
                    <small>Generado el {{ $fecha }}</small>
                </td>
                <td width="15%"></td>
            </tr>
        </table>
    </header>

    <footer>
        <div>Recocycle — Plataforma ecológica integral ♻️</div>
        <div>© {{ date('Y') }} Todos los derechos reservados.</div>
    </footer>

    <main>
        <h3 class="titulo">Listado general</h3>

        <table>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Nombre completo</th>
                    <th>Email</th>
                    <th>Puntaje</th>
                    <th>Rating</th>
                    <th>Estado</th>
                </tr>
            </thead>
            <tbody>
                @foreach ($recolectores as $r)
                <tr>
                    <td>{{ $r->id }}</td>
                    <td>{{ $r->nombres }} {{ $r->apellidos }}</td>
                    <td>{{ $r->email }}</td>
                    <td>{{ $r->puntaje ?? 0 }}</td>
                    <td>{{ number_format($r->rating_promedio, 1) }}</td>
                    <td>
                        @if ($r->estado === 'activo' || $r->estado === true)
                        ✅ ACTIVO
                        @elseif ($r->estado === 'pendiente')
                        ⏳ PENDIENTE
                        @else
                        ❌ INACTIVO
                        @endif
                    </td>
                </tr>
                @endforeach
            </tbody>
        </table>

        <div class="summary">
            <p><strong>Total de recolectores:</strong> {{ count($recolectores) }}</p>
            <p>Activos: {{ $activos }} | Inactivos: {{ $inactivos }} | Pendientes: {{ $pendientes }}</p>
        </div>

        <div class="firma">
            <p>___________________________</p>
            <strong>Administrador General</strong><br>
            <small>Recocycle</small>
        </div>
    </main>

</body>

</html>