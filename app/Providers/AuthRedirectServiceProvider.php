<?php

namespace App\Providers;

use Auth;
use Illuminate\Support\ServiceProvider;

class AuthRedirectServiceProvider extends ServiceProvider
{
    /**
     * Register services.
     */
    public function register(): void
    {
        //
    }

    public function boot(): void
    {
        // Esta es la clave: le decimos a la "guardia de sesión" (web) a dónde debe redirigir.
        // Esto sobrescribe cualquier configuración de Breeze, Handler o RouteServiceProvider.
       
        Auth::extend('web', function ($app, $name, array $config) {
            
            $guard = Auth::createSessionDriver($name, $config);
            
            // 🛑 FORZAMOS LA REDIRECCIÓN AQUÍ 🛑
            $guard->setRedirector(app('redirect')->guest('/inicio'));
            
            return $guard;
        });

        // 💡 O una forma más simple que a veces funciona en versiones específicas:
        // if (Auth::guard('web') instanceof \Illuminate\Auth\SessionGuard) {
        //     Auth::guard('web')->getRedirector()->guest('/inicio');
        // }
    }
}
