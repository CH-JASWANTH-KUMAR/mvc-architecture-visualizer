"use client";

import { useState } from "react";
import Link from "next/link";
import { Code, Layout, ArrowRight } from "lucide-react";
import ProgressSidebar from "@/components/ProgressSidebar";
import Quiz from "@/components/Quiz";
import CodeTabs from "@/components/CodeTabs";

export default function ViewPage() {
  const [title, setTitle] = useState("Premium Mechanical Keyboard");
  const [price, setPrice] = useState(149.99);
  const [inStock, setInStock] = useState(true);
  const [badgeTheme, setBadgeTheme] = useState<"blue" | "green" | "purple">("green");

  // CodeTabs snippets specifically mapped for the View page
  const codeSnippets = {
    laravel: {
      filename: "resources/views/posts/show.blade.php",
      language: "html",
      code: `<!-- Blade Template -->
<div class="post-card border-purple p-6">
    <h2 class="text-xl font-bold">{{ $post->title }}</h2>
    <p class="text-muted mt-2">{{ $post->content }}</p>
    
    @if($post->is_published)
        <span class="badge bg-green">Published</span>
    @else
        <span class="badge bg-amber">Draft</span>
    @endif
    
    <div class="author-info mt-4">
        Written by: <strong>{{ $post->user->name }}</strong>
    </div>
</div>`,
    },
    express: {
      filename: "views/post.ejs",
      language: "html",
      code: `<!-- EJS (Embedded JavaScript) Template -->
<div class="post-card border-purple p-6">
    <h2 class="text-xl font-bold"><%= post.title %></h2>
    <p class="text-muted mt-2"><%= post.content %></p>
    
    <% if (post.isPublished) { %>
        <span class="badge bg-green">Published</span>
    <% } else { %>
        <span class="badge bg-amber">Draft</span>
    <% } %>
    
    <div class="author-info mt-4">
        Written by: <strong><%= post.author.name %></strong>
    </div>
</div>`,
    },
    spring: {
      filename: "src/main/resources/templates/post.html",
      language: "html",
      code: `<!-- Thymeleaf Template -->
<div class="post-card border-purple p-6">
    <h2 class="text-xl font-bold" th:text="\${post.title}">Post Title</h2>
    <p class="text-muted mt-2" th:text="\${post.content}">Post content details...</p>
    
    <span th:if="\${post.isPublished}" class="badge bg-green">Published</span>
    <span th:unless="\${post.isPublished}" class="badge bg-amber">Draft</span>
    
    <div class="author-info mt-4">
        Written by: <strong th:text="\${post.user.name}">Author Name</strong>
    </div>
</div>`,
    },
    dotnet: {
      filename: "Views/Post/Show.cshtml",
      language: "html",
      code: `@model MvcApp.Models.Post
<!-- Razor View Template -->
<div class="post-card border-purple p-6">
    <h2 class="text-xl font-bold">@Model.Title</h2>
    <p class="text-muted mt-2">@Model.Content</p>
    
    @if (Model.IsPublished)
    {
        <span class="badge bg-green">Published</span>
    }
    else
    {
        <span class="badge bg-amber">Draft</span>
    }
    
    <div class="author-info mt-4">
        Written by: <strong>@Model.User.Name</strong>
    </div>
</div>`,
    },
    django: {
      filename: "blog/templates/post_detail.html",
      language: "html",
      code: `<!-- Django Template -->
<div class="post-card border-purple p-6">
    <h2 class="text-xl font-bold">{{ post.title }}</h2>
    <p class="text-muted mt-2">{{ post.content }}</p>
    
    {% if post.is_published %}
        <span class="badge bg-green">Published</span>
    {% else %}
        <span class="badge bg-amber">Draft</span>
    {% endif %}
    
    <div class="author-info mt-4">
        Written by: <strong>{{ post.user.username }}</strong>
    </div>
</div>`,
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
            <span className="text-xs font-semibold uppercase tracking-wider text-view font-mono">
              Core Component / View
            </span>
            <h1 className="font-heading text-4xl font-extrabold text-text-primary tracking-tight sm:text-5xl">
              The Presentation & UI Layer
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              The View handles what the user sees. It compiles templates, binds raw model variables to elements, 
              creates structures, and outputs layouts. It contains zero SQL database operations and zero routing logic.
            </p>
          </section>

          {/* Definition and Responsibilities */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border pt-10">
            <div>
              <h3 className="font-heading text-xl font-bold text-text-primary">What is a View?</h3>
              <p className="text-text-secondary text-sm leading-relaxed mt-3">
                In MVC, the View is responsible for translating Model records into structured layouts for screen readers, 
                browsers, and visual clients. It receives data from the Controller, interpolates variables within template markups, 
                and sends final compilation structures (HTML, XML, JSON, PDF) down the network.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-text-primary">Core Responsibilities</h3>
              <ul className="mt-3 space-y-2 text-text-secondary text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-view font-bold">•</span>
                  <span><strong>Template Compilation:</strong> Resolves placeholders and merges raw data.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-view font-bold">•</span>
                  <span><strong>Presentation Formatting:</strong> Formats dates, numbers, and currencies.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-view font-bold">•</span>
                  <span><strong>Conditional Layouts:</strong> Hides or displays panels based on authorization states.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-view font-bold">•</span>
                  <span><strong>State Binding:</strong> Renders visual elements reflecting active data records.</span>
                </li>
              </ul>
            </div>
          </section>

          {/* State -> HTML Binder Interactive Visualizer */}
          <section className="space-y-6">
            <div className="border-t border-border pt-10">
              <span className="text-xs font-semibold uppercase tracking-wider text-view font-mono">Interactive Component</span>
              <h2 className="font-heading text-2xl font-bold text-text-primary mt-1">State → HTML Binder</h2>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              Alter the state variables on the left. Observe how the server template engine compiles variables into raw HTML nodes, 
              and see how the browser renders the output inside the UI preview:
            </p>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
              
              {/* Column 1: Controller State Inputs */}
              <div className="rounded-2xl border border-border bg-surface p-5 space-y-4">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted border-b border-border/40 pb-2">
                  1. Controller State
                </h4>

                <div className="space-y-3 text-xs">
                  <div className="space-y-1">
                    <label className="text-text-secondary font-medium">Product Title:</label>
                    <input
                      type="text"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      className="w-full bg-card border border-border rounded px-3 py-1.5 text-text-primary focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-text-secondary font-medium">Price ($):</label>
                    <input
                      type="number"
                      value={price}
                      onChange={(e) => setPrice(parseFloat(e.target.value) || 0)}
                      className="w-full bg-card border border-border rounded px-3 py-1.5 text-text-primary focus:outline-none focus:border-primary"
                    />
                  </div>

                  <div className="flex items-center justify-between py-2 border-t border-border/30">
                    <label className="text-text-secondary font-medium">In Stock Status:</label>
                    <input
                      type="checkbox"
                      checked={inStock}
                      onChange={(e) => setInStock(e.target.checked)}
                      className="h-4.5 w-4.5 bg-card border border-border rounded text-primary focus:ring-0"
                    />
                  </div>

                  <div className="space-y-1.5 border-t border-border/30 pt-2">
                    <label className="text-text-secondary font-medium">Badge Color Theme:</label>
                    <div className="flex gap-2">
                      {(["green", "blue", "purple"] as const).map((color) => (
                        <button
                          key={color}
                          onClick={() => setBadgeTheme(color)}
                          className={`flex-1 py-1 rounded text-[10px] font-bold capitalize border transition-all ${
                            badgeTheme === color
                              ? {
                                  green: "bg-model/15 border-model text-model",
                                  blue: "bg-primary/15 border-primary text-primary",
                                  purple: "bg-view/15 border-view text-view",
                                }[color]
                              : "bg-card border-border text-text-muted hover:text-text-primary"
                          }`}
                        >
                          {color}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Column 2: Template Code */}
              <div className="rounded-2xl border border-border bg-card flex flex-col overflow-hidden font-mono text-[11px] shadow-md min-h-[300px]">
                <div className="bg-[#0c1222] px-4 py-2 border-b border-border flex items-center justify-between text-text-muted">
                  <span>2. View Template File</span>
                  <Code className="h-4.5 w-4.5 text-view" />
                </div>
                <div className="p-4 bg-[#0c1222] flex-1 text-text-secondary overflow-x-auto leading-relaxed">
                  <div>{"<div class=\"product-card\">"}</div>
                  <div className="pl-4">
                    {"<h1>"}
                    <span className="text-primary font-bold">{title}</span>
                    {"</h1>"}
                  </div>
                  <div className="pl-4">
                    {"<span class=\"price\">"}
                    <span className="text-primary font-bold">${price.toFixed(2)}</span>
                    {"</span>"}
                  </div>
                  <div className="pl-4 mt-2">
                    {"@if (inStock)"}
                    <div className="pl-4">
                      {"<span class=\"badge bg-"}
                      <span className="text-view font-bold">{badgeTheme}</span>
                      {"\">"}
                      <span className="text-model font-bold">In Stock</span>
                      {"</span>"}
                    </div>
                    {"@else"}
                    <div className="pl-4 text-text-muted opacity-50">
                      {"<span class=\"badge bg-red\">Out of Stock</span>"}
                    </div>
                    {"@endif"}
                  </div>
                  <div>{"</div>"}</div>
                </div>
              </div>

              {/* Column 3: UI Output */}
              <div className="rounded-2xl border border-border bg-surface p-5 flex flex-col justify-between shadow-lg">
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted border-b border-border/40 pb-2 flex items-center justify-between">
                    <span>3. Browser UI Output</span>
                    <Layout className="h-4 w-4 text-primary" />
                  </h4>

                  {/* Rendered Card */}
                  <div className="mt-8 rounded-xl border border-border bg-card p-5 space-y-4">
                    <h3 className="font-heading font-bold text-text-primary text-base leading-tight break-words">
                      {title}
                    </h3>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-bold text-text-secondary font-mono">
                        ${price.toFixed(2)}
                      </span>
                      {inStock ? (
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                            {
                              green: "bg-model/15 border-model/30 text-model",
                              blue: "bg-primary/15 border-primary/30 text-primary",
                              purple: "bg-view/15 border-view/30 text-view",
                            }[badgeTheme]
                          }`}
                        >
                          In Stock
                        </span>
                      ) : (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded border bg-red-500/10 border-red-500/20 text-red-400">
                          Out of Stock
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                <div className="text-[10px] text-text-muted italic border-t border-border/30 pt-3 text-center">
                  This HTML compilation is generated server-side or rendered on the virtual DOM.
                </div>
              </div>

            </div>
          </section>

          {/* Frontend Technologies & Templates */}
          <section className="space-y-6 border-t border-border pt-10">
            <h2 className="font-heading text-2xl font-bold text-text-primary">Frontend Technologies & Patterns</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              How the View renders on the screen varies based on the application architecture. 
              Modern architectures operate under two core patterns:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-border bg-card p-5 space-y-2">
                <span className="text-xs font-bold text-primary uppercase font-mono">Server-Side Rendering (SSR)</span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  The Controller feeds data straight into a server-side template engine (Blade, EJS, Thymeleaf). 
                  The engine compiles the final markup as a flat string, and returns it to the browser.
                </p>
                <div className="text-[10px] text-text-muted mt-2 italic">
                  E.g. Blade compiling template tokens directly on PHP server threads before network dispatch.
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 space-y-2">
                <span className="text-xs font-bold text-primary uppercase font-mono">Client-Side Rendering (CSR)</span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  The Controller handles raw data outputs (JSON API structures), which are then read by browser scripts 
                  (React, Vue, client-side templates) which reconcile and re-render visual components in the browser window.
                </p>
                <div className="text-[10px] text-text-muted mt-2 italic">
                  E.g. Controller returns JSON -&gt; React Virtual DOM binds properties -&gt; browser updates.
                </div>
              </div>
            </div>
          </section>

          {/* Real World Example */}
          <section className="space-y-4 border-t border-border pt-10">
            <h2 className="font-heading text-2xl font-bold text-text-primary">Real-World View: Netflix</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              When Netflix loads the Stranger Things description page, a data structure (JSON) is retrieved from the stream model. 
              The View is responsible for arranging this title, rating, play buttons, and background banner art into a neat 
              grid structure. The View layout doesn&apos;t know details about your subscription level, it only draws the play button 
              or shows a subscription lock overlay depending on variables sent by the controller.
            </p>
          </section>

          {/* Framework Implementations (Code Snippets) */}
          <section className="space-y-4 border-t border-border pt-10">
            <h2 className="font-heading text-2xl font-bold text-text-primary">Template Files In Code</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              Compare how standard MVC frameworks represent conditional templating and data bindings:
            </p>

            <CodeTabs snippets={codeSnippets} />
          </section>

          {/* Knowledge Quiz */}
          <Quiz
            storageKey="view-quiz"
            question="Which of the following operations is appropriate to execute inside a View template file?"
            options={[
              "Hashing a user's password before sending it to the database table.",
              "Validating if user credentials match database storage rows.",
              "Iterating through a list of post objects and rendering them into list structures.",
              "Parsing query route strings and matching them to controller middleware.",
            ]}
            correctIndex={2}
            explanation="Iterating data entities to map them into HTML markup is a core presentation concern. Views should only compile layouts and format output data. Passwords, validation checks, and routing configurations should be strictly processed in Models and Controllers."
          />

          {/* Bottom navigation link */}
          <div className="flex justify-between items-center border-t border-border pt-8 mt-12">
            <Link
              href="/model"
              className="text-xs text-text-muted hover:text-text-primary transition-colors flex items-center gap-1"
            >
              <span>← Explore Model Layer</span>
            </Link>
            <Link
              href="/controller"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary hover:bg-primary-hover px-5 text-sm font-semibold text-text-primary shadow transition-colors"
            >
              <span>Explore Controller Layer</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
