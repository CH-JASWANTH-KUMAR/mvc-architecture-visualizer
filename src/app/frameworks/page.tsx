"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProgressSidebar from "@/components/ProgressSidebar";
import Quiz from "@/components/Quiz";
import CodeTabs from "@/components/CodeTabs";

export default function FrameworksPage() {
  const codeSnippets = {
    laravel: {
      filename: "routes/web.php & UserController.php",
      language: "php",
      code: `// routes/web.php
Route::get('/users/{id}', [UserController::class, 'show']);

// app/Http/Controllers/UserController.php
class UserController extends Controller
{
    public function show(int $id)
    {
        // 1. Fetch Model data from database
        $user = User::findOrFail($id); 

        // 2. Validate business roles (e.g. is user profile public?)
        if ($user->is_private && !auth()->user()->isFollowing($user)) {
            abort(403, 'Unauthorized Profile View');
        }

        // 3. Delegate to View blade template with parameter array
        return view('users.profile', ['user' => $user]);
    }
}`,
    },
    express: {
      filename: "routes/userRoutes.ts & userController.ts",
      language: "typescript",
      code: `// routes/userRoutes.ts
router.get('/users/:id', authMiddleware, UserController.show);

// controllers/userController.ts
export const UserController = {
  show: async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      // 1. Fetch Model using prisma client
      const user = await prisma.user.findUnique({ where: { id: Number(id) } });
      if (!user) return res.status(404).send("User Not Found");

      // 2. Business check rules
      if (user.isPrivate && !req.currentUser.isFollowing(user.id)) {
        return res.status(403).json({ error: "Profile is private" });
      }

      // 3. Pass data variables to render template engine
      res.render('users/profile', { user });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  }
};`,
    },
    spring: {
      filename: "UserController.java",
      language: "java",
      code: `// UserController.java
@Controller
@RequestMapping("/users")
public class UserController {
    private final UserRepository userRepository;

    public UserController(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @GetMapping("/{id}")
    public String show(@PathVariable("id") Long id, Model model) {
        // 1. Load data via Repository Model
        User user = userRepository.findById(id)
                                  .orElseThrow(() -> new UserNotFoundException(id));

        // 2. Business rule evaluation
        if (user.isPrivate() && !CurrentUser.isFollowing(user)) {
            throw new AccessDeniedException("Private profile");
        }

        // 3. Bind variable elements & resolve to thymeleaf template name
        model.addAttribute("user", user);
        return "users/profile"; // resolves to src/main/resources/templates/users/profile.html
    }
}`,
    },
    dotnet: {
      filename: "Controllers/UserController.cs",
      language: "csharp",
      code: `// UserController.cs
using Microsoft.AspNetCore.Mvc;

public class UserController : Controller
{
    private readonly AppDbContext _context;

    public UserController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("users/{id}")]
    public IActionResult Show(int id)
    {
        // 1. Fetch Model row via Entity Framework
        var user = _context.Users.FirstOrDefault(u => u.Id == id);
        if (user == null) return NotFound();

        // 2. Business security check
        if (user.IsPrivate && !User.Identity.IsFollowing(user.Id))
        {
            return Forbid("Private profile access denied");
        }

        // 3. Resolve to Razor View template Index.cshtml
        return View("Profile", user);
    }
}`,
    },
    django: {
      filename: "urls.py & views.py",
      language: "python",
      code: `# urls.py
path('users/<int:id>/', views.user_profile, name='user_profile')

# views.py (Django views act as Controllers in MTV)
from django.shortcuts import render, get_object_or_404
from django.core.exceptions import PermissionDenied
from .models import UserProfile

def user_profile(request, id):
    # 1. Fetch Model data
    user = get_object_or_404(UserProfile, pk=id)

    # 2. Enforce logic checks
    if user.is_private and not request.user.profile.is_following(user):
        raise PermissionDenied("Profile is private")

    # 3. Render MTV Template (acts as the View)
    return render(request, 'users/profile.html', {'user': user})`,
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
            <span className="text-xs font-semibold uppercase tracking-wider text-primary font-mono">
              Ecosystems / Frameworks
            </span>
            <h1 className="font-heading text-4xl font-extrabold text-text-primary tracking-tight sm:text-5xl">
              Framework Mapping
            </h1>
            <p className="text-lg text-text-secondary leading-relaxed">
              Explore how Model-View-Controller patterns are implemented across major programming languages. 
              While file names and architectures differ, separation of concerns remains the universal design guide.
            </p>
          </section>

          {/* Detailed Framework Categorization */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-8 border-t border-border pt-10">
            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold text-text-primary">Classic MVC Implementations</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Frameworks like <strong>Laravel</strong>, <strong>Spring MVC</strong>, and <strong>ASP.NET MVC</strong> 
                feature heavy structural alignments. They compile HTML templates directly on server processes, and encapsulate 
                database structures inside specific ActiveRecord or DataMapper models.
              </p>
            </div>
            <div className="space-y-4">
              <h3 className="font-heading text-xl font-bold text-text-primary">Django&apos;s MTV Architecture</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                Python&apos;s Django uses <strong>Model-Template-View (MTV)</strong> terminology. The Model defines data formats, 
                the Template represents the markup (MVC View), and the View coordinates routing actions (MVC Controller). 
                The core Django framework coordinates routing underneath.
              </p>
            </div>
          </section>

          {/* Framework Code Tabs Section */}
          <section className="space-y-4 border-t border-border pt-10">
            <h2 className="font-heading text-2xl font-bold text-text-primary">Ecosystem Code Comparisons</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              Compare how each framework implements the same action: fetching a user profile, checking security rules, 
              and rendering the template:
            </p>

            <CodeTabs snippets={codeSnippets} />
          </section>

          {/* Client-Side Views Nuance */}
          <section className="space-y-4 border-t border-border pt-10">
            <h2 className="font-heading text-2xl font-bold text-text-primary">Modern Frontends as Decoupled Views</h2>
            <p className="text-text-secondary text-sm leading-relaxed">
              In headless setups (Node.js with Next.js/React or mobile apps), the backend MVC operates only on the Model and Controller layers. 
              The Controller outputs JSON strings rather than flat HTML layouts. 
              The entire View layer is decoupled, rendering components using the Virtual DOM in the browser client:
            </p>

            <div className="rounded-xl border border-border bg-card p-5 space-y-2">
              <span className="text-xs font-bold text-primary uppercase font-mono">Headless API Flow</span>
              <p className="text-xs text-text-secondary leading-relaxed">
                Client (React View) sends GET request → Express (Controller) asks Prisma (Model) → database returns row → 
                Controller responds with JSON array → React components bind variables and update DOM.
              </p>
              <div className="bg-background p-3 rounded font-mono text-[10px] text-text-muted border border-border/40 mt-2">
                {"// Express API Controller\nres.json({ id: 42, username: 'dev' });\n\n// React client View\nreturn <h1>{user.username}</h1>;"}
              </div>
            </div>
          </section>

          {/* Knowledge Quiz */}
          <Quiz
            storageKey="frameworks-quiz"
            question="How does Django's MTV pattern map back to standard Model-View-Controller terminology?"
            options={[
              "Model maps to Controller, Template maps to Model, View maps to View.",
              "Model maps to Model, Template maps to View, and View maps to Controller.",
              "Django does not use database structures, so Model maps to View.",
              "Template maps to Controller, View maps to Model, Model is unused.",
            ]}
            correctIndex={1}
            explanation="Django maps Model to Model. The Django Template represents presentation layout (the MVC View), and the Django View represents the request-routing logic (the MVC Controller). The core Django engine handles default router configs behind the scenes."
          />

          {/* Bottom navigation link */}
          <div className="flex justify-between items-center border-t border-border pt-8 mt-12">
            <Link
              href="/workflow"
              className="text-xs text-text-muted hover:text-text-primary transition-colors flex items-center gap-1"
            >
              <span>← Explore Request Workflow</span>
            </Link>
            <Link
              href="/playground"
              className="inline-flex h-10 items-center justify-center gap-1.5 rounded-lg bg-primary hover:bg-primary-hover px-5 text-sm font-semibold text-text-primary shadow transition-colors"
            >
              <span>Go to Interactive Playground</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
