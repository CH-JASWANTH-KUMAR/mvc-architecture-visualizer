"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProgressSidebar from "@/components/ProgressSidebar";
import Quiz from "@/components/Quiz";
import CodeTabs from "@/components/CodeTabs";

export default function ModelPage() {
  const [activeRelation, setActiveRelation] = useState<"user-posts" | "order-customer" | "product-categories">("user-posts");

  const relationDetails = {
    "user-posts": {
      title: "One-to-Many (User has many Posts)",
      schema: {
        parentTable: "users",
        parentCols: [
          { name: "id", type: "INT (PK)" },
          { name: "name", type: "VARCHAR" },
          { name: "email", type: "VARCHAR" },
        ],
        childTable: "posts",
        childCols: [
          { name: "id", type: "INT (PK)" },
          { name: "user_id", type: "INT (FK -> users.id)" },
          { name: "title", type: "VARCHAR" },
          { name: "content", type: "TEXT" },
        ],
      },
      orm: {
        laravel: `// User.php\nclass User extends Model {\n    public function posts() {\n        return $this->hasMany(Post::class);\n    }\n}\n\n// Usage\n$user = User::find(1);\n$posts = $user->posts;`,
        express: `// prisma.schema\nmodel User {\n  id    Int    @id @default(autoincrement())\n  posts Post[]\n}\n\nmodel Post {\n  id       Int  @id @default(autoincrement())\n  userId   Int\n  author   User @relation(fields: [userId], references: [id])\n}\n\n// Usage\nconst user = await prisma.user.findUnique({\n  where: { id: 1 },\n  include: { posts: true }\n});`,
        spring: `// User.java\n@Entity\npublic class User {\n    @Id @GeneratedValue\n    private Long id;\n    \n    @OneToMany(mappedBy = "user")\n    private List<Post> posts;\n}\n\n// Usage\nUser user = userRepository.findById(1L).orElseThrow();\nList<Post> posts = user.getPosts();`,
        dotnet: `// User.cs\npublic class User {\n    public int Id { get; set; }\n    public List<Post> Posts { get; set; } = new();\n}\n\n// Usage\nvar user = context.Users\n                  .Include(u => u.Posts)\n                  .FirstOrDefault(u => u.Id == 1);`,
        django: `# models.py\nclass User(models.Model):\n    name = models.CharField(max_length=100)\n\nclass Post(models.Model):\n    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='posts')\n    title = models.CharField(max_length=200)\n\n# Usage\nuser = User.objects.get(id=1)\nposts = user.posts.all()`,
      },
      sql: `SELECT * FROM users WHERE id = 1;\nSELECT * FROM posts WHERE user_id = 1;`,
      json: `{\n  "id": 1,\n  "name": "Alex Mercer",\n  "email": "alex@mercer.dev",\n  "posts": [\n    { "id": 101, "title": "Understanding MVC Models", "content": "..." },\n    { "id": 102, "title": "ORM vs SQL Performance", "content": "..." }\n  ]\n}`,
    },
    "order-customer": {
      title: "Many-to-One (Order belongs to Customer)",
      schema: {
        parentTable: "customers",
        parentCols: [
          { name: "id", type: "INT (PK)" },
          { name: "company", type: "VARCHAR" },
        ],
        childTable: "orders",
        childCols: [
          { name: "id", type: "INT (PK)" },
          { name: "customer_id", type: "INT (FK -> customers.id)" },
          { name: "total_amount", type: "DECIMAL" },
        ],
      },
      orm: {
        laravel: `// Order.php\nclass Order extends Model {\n    public function customer() {\n        return $this->belongsTo(Customer::class);\n    }\n}\n\n// Usage\n$order = Order::find(500);\n$customer = $order->customer;`,
        express: `// prisma.schema\nmodel Customer {\n  id     Int     @id @default(autoincrement())\n  orders Order[]\n}\n\nmodel Order {\n  id         Int      @id @default(autoincrement())\n  customerId Int\n  customer   Customer @relation(fields: [customerId], references: [id])\n}\n\n// Usage\nconst order = await prisma.order.findUnique({\n  where: { id: 500 },\n  include: { customer: true }\n});`,
        spring: `// Order.java\n@Entity\npublic class Order {\n    @Id @GeneratedValue\n    private Long id;\n    \n    @ManyToOne\n    @JoinColumn(name = "customer_id")\n    private Customer customer;\n}\n\n// Usage\nOrder order = orderRepository.findById(500L).orElseThrow();\nCustomer customer = order.getCustomer();`,
        dotnet: `// Order.cs\npublic class Order {\n    public int Id { get; set; }\n    public int CustomerId { get; set; }\n    public Customer Customer { get; set; }\n}\n\n// Usage\nvar order = context.Orders\n                    .Include(o => o.Customer)\n                    .FirstOrDefault(o => o.Id == 500);`,
        django: `# models.py\nclass Customer(models.Model):\n    company = models.CharField(max_length=100)\n\nclass Order(models.Model):\n    customer = models.ForeignKey(Customer, on_delete=models.CASCADE)\n    total_amount = models.DecimalField(max_digits=10, decimal_places=2)\n\n# Usage\norder = Order.objects.get(id=500)\ncustomer = order.customer`,
      },
      sql: `SELECT * FROM orders WHERE id = 500;\nSELECT * FROM customers WHERE id = (SELECT customer_id FROM orders WHERE id = 500);`,
      json: `{\n  "id": 500,\n  "total_amount": 189.50,\n  "customer": {\n    "id": 88,\n    "company": "Stripe Inc."\n  }\n}`,
    },
    "product-categories": {
      title: "Many-to-Many (Product belongs to many Categories)",
      schema: {
        parentTable: "products",
        parentCols: [
          { name: "id", type: "INT (PK)" },
          { name: "title", type: "VARCHAR" },
        ],
        childTable: "categories",
        childCols: [
          { name: "id", type: "INT (PK)" },
          { name: "name", type: "VARCHAR" },
        ],
        pivotTable: "category_product",
        pivotCols: [
          { name: "product_id", type: "INT (FK -> products.id)" },
          { name: "category_id", type: "INT (FK -> categories.id)" },
        ],
      },
      orm: {
        laravel: `// Product.php\nclass Product extends Model {\n    public function categories() {\n        return $this->belongsToMany(Category::class);\n    }\n}\n\n// Usage\n$product = Product::find(77);\n$categories = $product->categories;`,
        express: `// prisma.schema (Implicit Pivot Table)\nmodel Product {\n  id         Int        @id @default(autoincrement())\n  categories Category[]\n}\n\nmodel Category {\n  id       Int       @id @default(autoincrement())\n  products Product[]\n}\n\n// Usage\nconst product = await prisma.product.findUnique({\n  where: { id: 77 },\n  include: { categories: true }\n});`,
        spring: `// Product.java\n@Entity\npublic class Product {\n    @Id @GeneratedValue\n    private Long id;\n    \n    @ManyToMany\n    @JoinTable(\n        name = "category_product",\n        joinColumns = @JoinColumn(name = "product_id"),\n        inverseJoinColumns = @JoinColumn(name = "category_id")\n    )\n    private List<Category> categories;\n}\n\n// Usage\nProduct product = productRepository.findById(77L).orElseThrow();\nList<Category> categories = product.getCategories();`,
        dotnet: `// Product.cs\npublic class Product {\n    public int Id { get; set; }\n    public List<Category> Categories { get; set; } = new();\n}\n\n// Usage\nvar product = context.Products\n                      .Include(p => p.Categories)\n                      .FirstOrDefault(p => p.Id == 77);`,
        django: `# models.py\nclass Category(models.Model):\n    name = models.CharField(max_length=50)\n\nclass Product(models.Model):\n    title = models.CharField(max_length=100)\n    categories = models.ManyToManyField(Category)\n\n# Usage\nproduct = Product.objects.get(id=77)\ncategories = product.categories.all()`,
      },
      sql: `SELECT * FROM products WHERE id = 77;\nSELECT c.* FROM categories c \nJOIN category_product cp ON c.id = cp.category_id \nWHERE cp.product_id = 77;`,
      json: `{\n  "id": 77,\n  "title": "USB-C Hub Adaptor",\n  "categories": [\n    { "id": 3, "name": "Electronics" },\n    { "id": 14, "name": "Accessories" }\n  ]\n}`,
    },
  };

  const current = relationDetails[activeRelation];

  // CodeTabs snippets specifically mapped for the Model page
  const codeSnippets = {
    laravel: {
      filename: "app/Models/Post.php",
      language: "php",
      code: `<?php

namespace App\\Models;

use Illuminate\\Database\\Eloquent\\Model;
use Illuminate\\Database\\Eloquent\\Relations\\BelongsTo;

class Post extends Model
{
    // Define fillable columns for security (Mass Assignment protection)
    protected $fillable = ['title', 'content', 'user_id', 'status'];

    // Enforce business validation logic in model mutators
    public function setTitleAttribute(string $value)
    {
        $this->attributes['title'] = trim($value);
        $this->attributes['slug'] = str_slug($value);
    }

    // Relationship: Post belongs to a User
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}`,
    },
    express: {
      filename: "models/post.ts",
      language: "typescript",
      code: `import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

// Data access operations logic encapsulated in Model class
export class PostModel {
  static async createPost(data: { title: string; content: string; userId: number }) {
    // Validate business logic boundaries before inserting
    if (data.title.trim().length === 0) {
      throw new Error("Title cannot be empty");
    }

    // Model triggers the DB save operation
    return await prisma.post.create({
      data: {
        title: data.title.trim(),
        content: data.content,
        userId: data.userId
      }
    });
  }

  static async getByAuthor(userId: number) {
    return await prisma.post.findMany({
      where: { userId },
      include: { author: true }
    });
  }
}`,
    },
    spring: {
      filename: "src/main/java/com/example/Post.java",
      language: "java",
      code: `package com.example.models;

import jakarta.persistence.*;
import java.io.Serializable;

@Entity
@Table(name = "posts")
public class Post implements Serializable {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 150)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String content;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    // Enforces validation rules inside setter methods
    public void setTitle(String title) {
        if (title == null || title.trim().isEmpty()) {
            throw new IllegalArgumentException("Title cannot be empty");
        }
        this.title = title.trim();
    }
}`,
    },
    dotnet: {
      filename: "Models/Post.cs",
      language: "csharp",
      code: `using System.ComponentModel.DataAnnotations;

namespace MvcApp.Models;

public class Post 
{
    public int Id { get; set; }

    [Required]
    [StringLength(100, MinimumLength = 3)]
    public string Title { get; set; } = string.Empty;

    public string Content { get; set; } = string.Empty;

    public int UserId { get; set; }
    
    // Model relationship navigation property
    public User? User { get; set; }

    // Enforces state safety validation checks
    public bool IsPublishable()
    {
        return !string.IsNullOrEmpty(Title) && !string.IsNullOrEmpty(Content);
    }
}`,
    },
    django: {
      filename: "blog/models.py",
      language: "python",
      code: `from django.db import models
from django.core.exceptions import ValidationError

class Post(models.Model):
    title = models.CharField(max_length=200)
    content = models.TextField()
    user = models.ForeignKey('auth.User', on_delete=models.CASCADE, related_name='posts')
    created_at = models.DateTimeField(auto_now_add=True)

    # Business Validation Logic
    def clean(self):
        if not self.title.strip():
            raise ValidationError("Title cannot contain only whitespace.")
            
    def save(self, *args, **kwargs):
        self.full_clean()  # Force execution of validations
        super().save(*args, **kwargs)`,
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
            <span className="text-xs font-semibold uppercase tracking-wider text-model font-mono">
              Core Component / Model
            </span>
            <h1 className="font-heading text-4xl font-extrabold text-text-primary tracking-tight sm:text-5xl">
              The Data & Business Logic Layer
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              The Model is the brain of your application. It holds the source of truth, governs how data interacts, 
              enforces relational integrity, and communicates with database storage. It has zero knowledge of HTML layout.
            </p>
          </section>

          {/* Definition and Responsibilities */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border pt-10">
            <div>
              <h3 className="font-heading text-xl font-bold text-text-primary">What is a Model?</h3>
              <p className="text-text-secondary text-sm leading-relaxed mt-3">
                In MVC, the Model encapsulates the **state** and **core behaviors** of the system. 
                Instead of simple data storage records, a properly structured Model manages database operations, 
                validation logic, business policies (e.g. calculation models, tax algorithms), and security states.
              </p>
            </div>
            <div>
              <h3 className="font-heading text-xl font-bold text-text-primary">Core Responsibilities</h3>
              <ul className="mt-3 space-y-2 text-text-secondary text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-model font-bold">•</span>
                  <span><strong>Database Persistence:</strong> Fetches, creates, and saves database rows.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-model font-bold">•</span>
                  <span><strong>Business Rules:</strong> Calculates pricing, discounts, and state actions.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-model font-bold">•</span>
                  <span><strong>Input Sanitization & Constraints:</strong> Assures data values obey boundary guidelines.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-model font-bold">•</span>
                  <span><strong>Relationship Management:</strong> Maps tables to other tables (User has many Posts).</span>
                </li>
              </ul>
            </div>
          </section>

          {/* Schema -> Query Visualizer Section */}
          <section className="space-y-6">
            <div className="border-t border-border pt-10">
              <span className="text-xs font-semibold uppercase tracking-wider text-model font-mono">Interactive Component</span>
              <h2 className="font-heading text-2xl font-bold text-text-primary mt-1">Schema → Query Visualizer</h2>
            </div>
            <p className="text-text-secondary text-sm leading-relaxed">
              Toggle different entity relationships below. Watch how tables map to each other through primary/foreign keys, 
              and explore the generated ORM definitions, raw SQL queries, and the returned Model object states:
            </p>

            {/* Selector Buttons */}
            <div className="flex flex-wrap gap-2">
              {(["user-posts", "order-customer", "product-categories"] as const).map((rel) => (
                <button
                  key={rel}
                  onClick={() => setActiveRelation(rel)}
                  className={`px-4 py-2 text-xs font-medium rounded-lg border transition-all ${
                    activeRelation === rel
                      ? "border-model bg-model/10 text-model"
                      : "border-border bg-card text-text-muted hover:text-text-primary"
                  }`}
                >
                  {rel === "user-posts" && "User has many Posts"}
                  {rel === "order-customer" && "Order belongs to Customer"}
                  {rel === "product-categories" && "Product belongs to many Categories"}
                </button>
              ))}
            </div>

            {/* Visualizer Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              
              {/* Left Column: Visual Schema Map */}
              <div className="rounded-2xl border border-border bg-surface p-6 flex flex-col justify-center space-y-6 min-h-[350px]">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-text-muted border-b border-border/40 pb-2">
                  Database Schema Layout
                </h4>
                
                <div className="space-y-4 font-mono text-xs">
                  {/* Parent Table */}
                  <div className="border border-border bg-card rounded-lg overflow-hidden shadow-md">
                    <div className="bg-[#0c1222] px-3 py-1.5 border-b border-border font-bold text-text-primary flex justify-between">
                      <span>Table: {current.schema.parentTable}</span>
                      <span className="text-model">Parent</span>
                    </div>
                    <div className="p-3 space-y-1">
                      {current.schema.parentCols.map((col, idx) => (
                        <div key={idx} className="flex justify-between text-text-secondary">
                          <span>{col.name}</span>
                          <span className="text-text-muted text-[10px]">{col.type}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Pivot Table (If many-to-many) */}
                  {"pivotTable" in current.schema && (
                    <div className="border border-border bg-card rounded-lg overflow-hidden shadow-md">
                      <div className="bg-[#0c1222] px-3 py-1.5 border-b border-border font-bold text-text-primary flex justify-between">
                        <span>Table: {current.schema.pivotTable}</span>
                        <span className="text-primary">Pivot</span>
                      </div>
                      <div className="p-3 space-y-1">
                        {"pivotCols" in current.schema &&
                          (current.schema.pivotCols as Array<{ name: string; type: string }>).map((col, idx) => (
                            <div key={idx} className="flex justify-between text-text-secondary">
                              <span>{col.name}</span>
                              <span className="text-text-muted text-[10px]">{col.type}</span>
                            </div>
                          ))}
                      </div>
                    </div>
                  )}

                  {/* Child Table */}
                  <div className="border border-border bg-card rounded-lg overflow-hidden shadow-md">
                    <div className="bg-[#0c1222] px-3 py-1.5 border-b border-border font-bold text-text-primary flex justify-between">
                      <span>Table: {current.schema.childTable}</span>
                      <span className="text-view">Child</span>
                    </div>
                    <div className="p-3 space-y-1">
                      {current.schema.childCols.map((col, idx) => (
                        <div key={idx} className="flex justify-between text-text-secondary">
                          <span>{col.name}</span>
                          <span className="text-text-muted text-[10px]">{col.type}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Code Outputs */}
              <div className="flex flex-col gap-4">
                {/* Tab selector for output type */}
                <div className="rounded-2xl border border-border bg-card flex-1 flex flex-col overflow-hidden font-mono text-xs shadow-md">
                  <div className="bg-background/80 px-4 py-2.5 border-b border-border font-semibold text-text-primary">
                    ORM Model Definition (Laravel)
                  </div>
                  <pre className="p-4 bg-[#0c1222] flex-1 text-text-secondary overflow-x-auto">
                    <code>{current.orm.laravel}</code>
                  </pre>
                </div>

                <div className="rounded-2xl border border-border bg-card flex-1 flex flex-col overflow-hidden font-mono text-xs shadow-md">
                  <div className="bg-background/80 px-4 py-2.5 border-b border-border font-semibold text-text-primary">
                    Raw SQL Database Queries
                  </div>
                  <pre className="p-4 bg-[#0c1222] flex-1 text-text-secondary overflow-x-auto text-primary">
                    <code>{current.sql}</code>
                  </pre>
                </div>

                <div className="rounded-2xl border border-border bg-card flex-1 flex flex-col overflow-hidden font-mono text-xs shadow-md">
                  <div className="bg-background/80 px-4 py-2.5 border-b border-border font-semibold text-text-primary">
                    Hydrated Model Object (JSON State)
                  </div>
                  <pre className="p-4 bg-[#0c1222] flex-1 text-text-secondary overflow-x-auto text-model">
                    <code>{current.json}</code>
                  </pre>
                </div>
              </div>

            </div>
          </section>

          {/* Database Communication & Business Logic */}
          <section className="space-y-6 border-t border-border pt-10">
            <h2 className="font-heading text-2xl font-bold text-text-primary">Database Communication</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              In early programming patterns, SQL statements were frequently injected directly into HTML files. 
              Modern MVC frameworks separate this by placing database access code exclusively inside the Model. 
              They typically use one of two main database connection patterns:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-border bg-card p-5 space-y-2">
                <span className="text-xs font-bold text-primary uppercase font-mono">Active Record Pattern</span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  A class represents a database table, and an *instance* of that class represents a single table row. 
                  Saving that object runs database modifications directly. (Used in Laravel Eloquent and Django ORM).
                </p>
                <div className="bg-background p-3 rounded font-mono text-[10px] text-text-muted border border-border/40 mt-2">
                  {"$post = new Post();\n$post->title = 'Hello';\n$post->save();"}
                </div>
              </div>

              <div className="rounded-xl border border-border bg-card p-5 space-y-2">
                <span className="text-xs font-bold text-primary uppercase font-mono">Data Mapper Pattern</span>
                <p className="text-xs text-text-secondary leading-relaxed">
                  Decouples database structure from memory structure. A separate repository class performs query inserts, 
                  leaving the Entity class purely as a data structure. (Used in Hibernate, EF Core, and Prisma).
                </p>
                <div className="bg-background p-3 rounded font-mono text-[10px] text-text-muted border border-border/40 mt-2">
                  {"const post = new Post('Hello');\nawait prisma.post.create({ data: post });"}
                </div>
              </div>
            </div>
          </section>

          {/* Real World Example */}
          <section className="space-y-4 border-t border-border pt-10">
            <h2 className="font-heading text-2xl font-bold text-text-primary">Real-World Model: Instagram</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              When you double-tap to like a photo on Instagram, the UI triggers a network packet. 
              The backend Model verifies that this User exists, that they haven&apos;t already liked this photo, 
              and then updates the likes count. The Model doesn&apos;t know about UI icons, it handles only table relations 
              and counting validations.
            </p>
          </section>

          {/* Framework Implementations (Code Snippets) */}
          <section className="space-y-4 border-t border-border pt-10">
            <h2 className="font-heading text-2xl font-bold text-text-primary">Framework Declarations</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              See how standard MVC frameworks represent Model business constraints and database validation mapping in code:
            </p>

            <CodeTabs snippets={codeSnippets} />
          </section>

          {/* Knowledge Quiz */}
          <Quiz
            storageKey="model-quiz"
            question="Why should database queries be confined strictly to the Model layer in an MVC architecture?"
            options={[
              "To make the browser load HTML views faster.",
              "To isolate the database logic, enabling database refactoring without modifying controllers or user interfaces.",
              "Because SQL statements cannot be processed by controller action logic.",
              "To prevent styling variables from overwriting table row data.",
            ]}
            correctIndex={1}
            explanation="Confining database statements to the Model ensures that your application schema remains decoupled. If you change columns or swap database engines (e.g. from MySQL to PostgreSQL), you only update the Model files. The Controllers and Views remain completely untouched."
          />

          {/* Bottom navigation link */}
          <div className="flex justify-between items-center border-t border-border pt-8 mt-12">
            <Link
              href="/"
              className="text-xs text-text-muted hover:text-text-primary transition-colors flex items-center gap-1"
            >
              <span>← Back to Architecture</span>
            </Link>
            <Link
              href="/view"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary hover:bg-primary-hover px-5 text-sm font-semibold text-text-primary shadow transition-colors"
            >
              <span>Explore View Layer</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
