<?php

namespace Blog\Controllers;

use App\Http\Controllers\Controller;
use Blog\Models\Blog;
use Blog\Requests\CreateRequest;
use Blog\Requests\UpdateRequest;

class BlogController extends Controller
{
    public function index()
    {
        $blogs = Blog::all();
        return success_response($blogs,200,'');
    }

    public function create(CreateRequest $request)
    {
        $blog = Blog::create([
            'title' => $request->title,
            'description' => $request->description,
            'status' => $request->status
        ]);
        return success_response($blog,200,'blog created');
    }

    public function update($blog,UpdateRequest $request)
    {
        $blog = Blog::find($blog);
        $blog->title = $request->title ?? $blog->title;
        $blog->description = $request->description ?? $blog->description;
        $blog->status = $request->status ?? $blog->status;
        $blog->save();
        return success_response($blog,200,'blog updated');
    }

    public function delete($blog)
    {
        $blog = Blog::find($blog);
        $blog->delete();
        return success_response(null,200,'blog deleted');
    }
}
