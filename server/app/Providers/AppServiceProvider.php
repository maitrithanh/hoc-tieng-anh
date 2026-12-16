<?php

namespace App\Providers;

use App\Models\User;
use App\Policies\UserPolicy;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Contracts\Auth\Factory as AuthFactory;
use Illuminate\Contracts\Auth\StatefulGuard;
use Illuminate\Contracts\Foundation\Application;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
        $this->app->scoped(StatefulGuard::class, fn (Application $app) => $app->make(AuthFactory::class)->guard('web'));
    }

    public function boot(): void
    {
        Gate::policy(User::class, UserPolicy::class);

        RateLimiter::for('ai', fn (Request $request): Limit => Limit::perMinute(12)->by($request->user()?->id ?? $request->ip()));
        RateLimiter::for('feedback', fn (Request $request): Limit => Limit::perMinute(5)->by($request->user()?->id ?? $request->ip()));
        RateLimiter::for('register', fn (Request $request): Limit => Limit::perMinute(5)->by($request->ip()));
        RateLimiter::for('course-content', fn (Request $request): Limit => Limit::perMinute(90)->by($request->user()?->id ?? $request->ip()));
        RateLimiter::for('course-quiz', fn (Request $request): Limit => Limit::perMinute(40)->by($request->user()?->id ?? $request->ip()));

        RateLimiter::for('login', function (Request $request): array {
            $email = $request->input('email');
            $email = is_string($email) ? Str::lower(trim($email)) : '';
            $ip = $request->ip();

            return [
                Limit::perMinute(20)->by('ip:'.$ip),
                Limit::perMinute(5)->by('account:'.$ip.'|'.$email),
            ];
        });
    }
}
