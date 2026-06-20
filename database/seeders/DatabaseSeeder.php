<?php

namespace Database\Seeders;

use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::factory()->create([
            'name' => 'DynoLytaSaurus',
            'email' => 'dyno@lytasaurus.com',
            'password' => bcrypt('DynoLyta-ShawnMendes'),
        ]);

    }
}

