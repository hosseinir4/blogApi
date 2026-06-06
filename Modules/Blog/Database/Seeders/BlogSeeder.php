<?php

namespace Blog\Database\Seeders;

use Blog\Models\Blog;
use Illuminate\Database\Seeder;

class BlogSeeder extends Seeder
{
    public function run(): void
    {
        Blog::factory()->count(5)->create();
    }
}
