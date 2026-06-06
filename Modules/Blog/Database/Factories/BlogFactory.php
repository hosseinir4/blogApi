<?php

namespace Blog\Database\Factories;

use Blog\Models\Blog;
use Illuminate\Database\Eloquent\Factories\Factory;

class BlogFactory extends Factory
{
    protected $model = Blog::class;

    protected $statuses = [Blog::STATUS_WAIT,Blog::STATUS_CONFIRM,Blog::STATUS_REJECT];

    public function definition()
    {
        return [
            'title' => fake()->title(),
            'description' => fake()->text(),
            'status' => $this->statuses[mt_rand(0, count($this->statuses) - 1)]
        ];
    }
}
