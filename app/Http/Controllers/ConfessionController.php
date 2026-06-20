<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

use Inertia\Inertia;
use Inertia\Response;

class ConfessionController extends Controller
{
    /**
     * Display the DynoLytaSaurus archive experience.
     */
    public function index(): Response
    {
        return Inertia::render('welcome');
    }
}

