"use client";

import { useState } from "react";
import Link from "next/link";
import { Settings, Shield, RefreshCw, Send, ArrowRight } from "lucide-react";
import ProgressSidebar from "@/components/ProgressSidebar";
import Quiz from "@/components/Quiz";
import CodeTabs from "@/components/CodeTabs";

export default function ControllerPage() {
  const [activeRequest, setActiveRequest] = useState<"get-users" | "post-login" | "put-profile">("get-users");

  const requestFlows = {
    "get-users": {
      endpoint: "GET /users",
      steps: [
        { label: "Router", desc: "Matches GET /users to UserController@index", status: "success" },
        { label: "Middleware", desc: "TokenCheck Middleware passes (Public route)", status: "success" },
        { label: "Validation", desc: "No request body validation required for GET query", status: "skip" },
        { label: "Controller", desc: "Calls Model method: User::getActiveUsers()", status: "success" },
        { label: "Model / DB", desc: "Runs SELECT * FROM users WHERE active = 1", status: "success" },
        { label: "View Response", desc: "Renders 'users/index' Blade view. Sends 200 OK HTML", status: "success" },
      ],
    },
    "post-login": {
      endpoint: "POST /login",
      steps: [
        { label: "Router", desc: "Matches POST /login to AuthController@login", status: "success" },
        { label: "Middleware", desc: "RateLimiting Middleware checks request counts (OK)", status: "success" },
        { label: "Validation", desc: "Validates inputs: email (required, email format) and password (required, min:8)", status: "success" },
        { label: "Controller", desc: "Calls UserModel verification method: User::verifyCredentials(email, password)", status: "success" },
        { label: "Model / DB", desc: "Queries user row, compares password hash values", status: "success" },
        { label: "View Response", desc: "Sets Cookie Session. Redirects user browser to /dashboard (302)", status: "success" },
      ],
    },
    "put-profile": {
      endpoint: "PUT /profile",
      steps: [
        { label: "Router", desc: "Matches PUT /profile to ProfileController@update", status: "success" },
        { label: "Middleware", desc: "Auth Middleware verifies if user is authenticated (Passed)", status: "success" },
        { label: "Validation", desc: "Validates field inputs: name (string, max:50), bio (nullable, max:250)", status: "success" },
        { label: "Controller", desc: "Invokes Model updates: $user->update(requestParams)", status: "success" },
        { label: "Model / DB", desc: "Updates users table row record with new sanitised variables", status: "success" },
        { label: "View Response", desc: "Returns updated user entity data as JSON back to AJAX client", status: "success" },
      ],
    },
  };

  const currentFlow = requestFlows[activeRequest];

  // CodeTabs snippets specifically mapped for the Controller page
  const codeSnippets = {
    laravel: {
      filename: "app/Http/Controllers/PostController.php",
      language: "php",
      code: `<?php

namespace App\\Http\\Controllers;

use App\\Models\\Post;
use Illuminate\\Http\\Request;
use Illuminate\\Http\\RedirectResponse;
use Illuminate\\View\\View;

class PostController extends Controller
{
    // Orchestrates rendering a list of posts
    public function index(): View
    {
        $posts = Post::where('status', 'published')->get(); // Ask model
        return view('posts.index', ['posts' => $posts]);  // Pass to view
    }

    // Handles request submission to create a post
    public function store(Request $request): RedirectResponse
    {
        // Enforce input validations inside Controller
        $validated = $request->validate([
            'title' => 'required|max:150',
            'content' => 'required',
        ]);

        // Interact with Model to write database record
        Post::create($validated);

        return redirect()->route('posts.index');
    }
}`,
    },
    express: {
      filename: "controllers/postController.ts",
      language: "typescript",
      code: `import { Request, Response } from 'express';
import { PostModel } from '../models/post';

export const PostController = {
  // Orchestrates fetching list of posts
  index: async (req: Request, res: Response) => {
    try {
      const posts = await PostModel.getByAuthor(req.userId); // Ask model
      res.render('posts/index', { posts });                  // Pass to view
    } catch (err) {
      res.status(500).send("Error rendering page");
    }
  },

  // Handles request submission to create a post
  store: async (req: Request, res: Response) => {
    const { title, content } = req.body;

    // Validation
    if (!title || !content) {
      return res.status(400).json({ error: "Missing required fields" });
    }

    try {
      await PostModel.createPost({ title, content, userId: req.userId });
      res.redirect('/posts');
    } catch (err) {
      res.status(500).send("Error saving data");
    }
  }
};`,
    },
    spring: {
      filename: "src/main/java/com/example/PostController.java",
      language: "java",
      code: `package com.example.controllers;

import com.example.models.Post;
import com.example.repositories.PostRepository;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;

@Controller
@RequestMapping("/posts")
public class PostController {
    private final PostRepository postRepository;

    public PostController(PostRepository postRepository) {
        this.postRepository = postRepository;
    }

    // List posts
    @GetMapping
    public String index(Model model) {
        model.addAttribute("posts", postRepository.findAll());
        return "posts/index"; // maps to posts/index.html Thymeleaf view
    }

    // Save post
    @PostMapping
    public String store(@Valid @ModelAttribute Post post, BindingResult result) {
        if (result.hasErrors()) {
            return "posts/create"; // Validation failed, return form View
        }
        postRepository.save(post); // Save via ModelRepository
        return "redirect:/posts";
    }
}`,
    },
    dotnet: {
      filename: "Controllers/PostController.cs",
      language: "csharp",
      code: `using Microsoft.AspNetCore.Mvc;
using MvcApp.Models;

namespace MvcApp.Controllers;

public class PostController : Controller
{
    private readonly AppDbContext _context;

    public PostController(AppDbContext context)
    {
        _context = context;
    }

    // List posts
    public IActionResult Index()
    {
        var posts = _context.Posts.ToList();
        return View(posts); // passes posts data to Index.cshtml Razor view
    }

    // Save post
    [HttpPost]
    public IActionResult Store([FromForm] Post post)
    {
        // Controller checks validation state
        if (!ModelState.IsValid)
        {
            return View("Create", post);
        }

        _context.Posts.Add(post);
        _context.SaveChanges();
        return RedirectToAction(nameof(Index));
    }
}`,
    },
    django: {
      filename: "blog/views.py",
      language: "python",
      code: `from django.shortcuts import render, redirect
from .models import Post
from .forms import PostForm

# Django View behaves like a Controller index action
def post_list(request):
    posts = Post.objects.all() # Fetch database records via Model
    return render(request, 'posts/list.html', {'posts': posts}) # render template

# Save new post
def post_create(request):
    if request.method == "POST":
        form = PostForm(request.POST)
        if form.is_valid(): # Controller validation check
            form.save()     # Invoke model save
            return redirect('post_list')
    else:
        form = PostForm()
    return render(request, 'posts/create.html', {'form': form})`,
    },
  };

  return (
    <div className="flex-grow flex bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 flex w-full gap-8">
        {/* Sticky indicator progress sidebar */}
        <ProgressSidebar />

        {/* Content Column */}
        <div className="flex-grow max-w-4xl space-y-16">
          {/* Header */}
          <section className="space-y-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-controller font-mono">
              Core Component / Controller
            </span>
            <h1 className="font-heading text-4xl font-extrabold text-text-primary tracking-tight sm:text-5xl">
              The Orchestration & Logic Layer
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              The Controller is the orchestrator. It acts as the intermediary link between the user client, 
              the database entities, and visual rendering structures. It catches HTTP requests, filters credentials, 
              queries Models, and delegates responses.
            </p>
          </section>

          {/* Definition and Responsibilities */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border pt-10">
            <div>
              <h3 className="font-heading text-xl font-bold text-text-primary">What is a Controller?</h3>
              <p className="text-text-secondary text-sm leading-relaxed mt-3">
                If the Model handles data operations and the View renders layouts, the Controller represents the **application flow**. 
                It intercepts incoming URL coordinates, handles middleware filters (auth tokens, rates), validates input body payloads, 
                invokes Model methods, and feeds the resulting JSON/HTML back down the browser connection.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-text-primary">Core Responsibilities</h3>
              <ul className="mt-3 space-y-2 text-text-secondary text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-controller font-bold">•</span>
                  <span><strong>Request Interception:</strong> Maps incoming route URLs directly to controller actions.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-controller font-bold">•</span>
                  <span><strong>Middleware Integration:</strong> Intercepts cookies, auth headers, and session tags.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-controller font-bold">•</span>
                  <span><strong>Payload Validation:</strong> Validates field formats, email checks, and body parameters.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-controller font-bold">•</span>
                  <span><strong>Orchestration Dispatch:</strong> Decides which queries to run and which views to load.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Request Router Visualizer Interactive Section */}
          <section className="space-y-6">
            <div className="border-t border-border pt-10">
              <span className="text-xs font-semibold uppercase tracking-wider text-controller font-mono">Interactive Component</span>
              <h2 className="font-heading text-2xl font-bold text-text-primary mt-1">Request Router Visualizer</h2>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              Select one of the HTTP request examples below to follow the controller pipeline as it validates inputs, 
              interacts with database layers, and prepares responsive templates:
            </p>

            {/* Request Buttons */}
            <div className="flex gap-2">
              {(["get-users", "post-login", "put-profile"] as const).map((req) => (
                <button
                  key={req}
                  onClick={() => setActiveRequest(req)}
                  className={`px-4 py-2 text-xs font-mono font-medium rounded-lg border transition-all ${
                    activeRequest === req
                      ? "border-controller bg-controller/10 text-controller"
                      : "border-border bg-card text-text-muted hover:text-text-primary"
                  }`}
                >
                  {req === "get-users" && "GET /users"}
                  {req === "post-login" && "POST /login"}
                  {req === "put-profile" && "PUT /profile"}
                </button>
              ))}
            </div>

            {/* Pipeline Visualizer */}
            <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-6">
              <div className="flex items-center justify-between border-b border-border pb-4">
                <span className="text-sm font-bold text-text-primary font-mono bg-card px-3 py-1 rounded border border-border">
                  Pipeline: {currentFlow.endpoint}
                </span>
                <Send className="h-5 w-5 text-controller" />
              </div>

              {/* Horizontal / Stacked Pipeline Layout */}
              <div className="grid grid-cols-1 md:grid-cols-6 gap-4 relative">
                {currentFlow.steps.map((step, idx) => (
                  <div
                    key={idx}
                    className="relative flex flex-col p-4 rounded-xl border border-border/85 bg-card/40 space-y-1.5 transition-all duration-300 hover:border-controller/40"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-mono font-bold text-controller uppercase">
                        {step.label}
                      </span>
                      <span className="text-[9px] text-text-muted">Step {idx + 1}</span>
                    </div>
                    <p className="text-[11px] text-text-secondary leading-relaxed mt-1">
                      {step.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Validation, Middleware, and Model Communication */}
          <section className="space-y-6 border-t border-border pt-10">
            <h2 className="font-heading text-2xl font-bold text-text-primary">Validation & Middleware</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              To keep Models focused on data integrity and Views on markup bindings, Controllers serve as the protective boundary of the application:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="rounded-xl border border-border bg-card p-5 space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-controller/10 text-controller">
                  <Shield className="h-5 w-5" />
                </div>
                <h4 className="font-heading font-bold text-text-primary text-sm">HTTP Middleware</h4>
                <p className="text-xs text-text-muted leading-relaxed">
                  Processes requests *before* reaching controller actions. Inspects cookies, checks authorization, and sets request headers.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-controller/10 text-controller">
                  <Settings className="h-5 w-5" />
                </div>
                <h4 className="font-heading font-bold text-text-primary text-sm">Input Validation</h4>
                <p className="text-xs text-text-muted leading-relaxed">
                  Checks parameters against formatting rules. If field requirements fail, it blocks query execution and redirects the client browser.
                </p>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 space-y-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-controller/10 text-controller">
                  <RefreshCw className="h-5 w-5" />
                </div>
                <h4 className="font-heading font-bold text-text-primary text-sm">Data Routing</h4>
                <p className="text-xs text-text-muted leading-relaxed">
                  Pipes validated payloads into model functions, retrieves returned items, and triggers compilation of view nodes.
                </p>
              </div>
            </div>
          </section>

          {/* Real World Example */}
          <section className="space-y-4 border-t border-border pt-10">
            <h2 className="font-heading text-2xl font-bold text-text-primary">Real-World Controller: Amazon Cart</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              When you click &quot;Add to Cart&quot; on Amazon, the Controller intercepts the request parameters (item ID, quantity). 
              It validates that quantity is a positive number. It checks session tokens to identify who is shopping, 
              invokes the Cart Model to modify database values, and redirects the browser window to display the Cart Summary page.
            </p>
          </section>

          {/* Framework Implementations (Code Snippets) */}
          <section className="space-y-4 border-t border-border pt-10">
            <h2 className="font-heading text-2xl font-bold text-text-primary">Controller Files In Code</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              Compare how standard MVC frameworks declare routing mappings and handle query execution controls:
            </p>

            <CodeTabs snippets={codeSnippets} />
          </section>

          {/* Knowledge Quiz */}
          <Quiz
            storageKey="controller-quiz"
            question="Where should user password format constraints (e.g. required, minimum 8 characters) be validated?"
            options={[
              "Inside the View template elements using CSS styles.",
              "Inside the Controller action before executing Model queries.",
              "Strictly inside the SQL tables as column type rules.",
              "Inside the route mapping definitions directly.",
            ]}
            correctIndex={1}
            explanation="Controllers are responsible for parsing incoming HTTP requests and validating parameters. Validating password formatting rules at the Controller level blocks illegal request payloads early, saving database queries and CPU cycles on invalid operations."
          />

          {/* Bottom navigation link */}
          <div className="flex justify-between items-center border-t border-border pt-8 mt-12">
            <Link
              href="/view"
              className="text-xs text-text-muted hover:text-text-primary transition-colors flex items-center gap-1"
            >
              <span>← Explore View Layer</span>
            </Link>
            <Link
              href="/workflow"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary hover:bg-primary-hover px-5 text-sm font-semibold text-text-primary shadow transition-colors"
            >
              <span>Launch Execution Simulator</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
