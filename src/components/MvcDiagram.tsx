"use client";

import { useState, useCallback, useEffect } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  useNodesState,
  useEdgesState,
  MarkerType,
  Node,
  Edge,
  NodeProps,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import {
  Globe,
  Database as DbIcon,
  Cpu,
  Eye,
  Settings,
  ArrowRight,
  Sparkles,
  CheckCircle,
} from "lucide-react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

// Custom node data typing
interface CustomNodeData extends Record<string, unknown> {
  title: string;
  type: "browser" | "controller" | "model" | "database" | "view";
  url?: string;
  technologies: string[];
  responsibilities: string[];
  docPath: string;
  colorClass: string;
  codeSnippets: {
    laravel: string;
    express: string;
    spring: string;
  };
}

// Custom Node Components
const CustomNode = ({ data }: NodeProps<Node<CustomNodeData>>) => {
  const iconMap = {
    browser: <Globe className="h-5 w-5 text-blue-400" />,
    controller: <Settings className="h-5 w-5 text-controller animate-spin-slow" />,
    model: <Cpu className="h-5 w-5 text-model" />,
    database: <DbIcon className="h-5 w-5 text-text-secondary" />,
    view: <Eye className="h-5 w-5 text-view" />,
  };

  const borderClass = {
    browser: "border-blue-500 bg-blue-500/10",
    controller: "border-controller bg-controller/10",
    model: "border-model bg-model/10",
    database: "border-border bg-card",
    view: "border-view bg-view/10",
  }[data.type];

  const badgeColor = {
    browser: "bg-blue-500/20 text-blue-300 border-blue-500/30",
    controller: "bg-controller/20 text-orange-300 border-controller/30",
    model: "bg-model/20 text-green-300 border-model/30",
    database: "bg-border/20 text-text-secondary border-border/30",
    view: "bg-view/20 text-purple-300 border-view/30",
  }[data.type];

  return (
    <div
      className={`px-4 py-3.5 rounded-xl border ${borderClass} shadow-xl min-w-[220px] transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
    >
      <div className="flex items-center justify-between border-b border-border/50 pb-2 mb-2">
        <div className="flex items-center gap-2">
          {iconMap[data.type]}
          <span className="font-heading font-bold text-sm text-text-primary tracking-tight">
            {data.title}
          </span>
        </div>
        <span className={`text-[10px] px-2 py-0.5 rounded-full border font-mono ${badgeColor}`}>
          {data.type.toUpperCase()}
        </span>
      </div>

      {data.type === "browser" && data.url && (
        <div className="rounded bg-background px-2 py-1 border border-border/30 text-[10px] font-mono text-text-muted select-none truncate mb-1">
          {data.url}
        </div>
      )}

      <div className="flex flex-wrap gap-1 mt-2">
        {data.technologies.slice(0, 3).map((tech, idx) => (
          <span
            key={idx}
            className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-background/50 border border-border/40 text-text-muted"
          >
            {tech}
          </span>
        ))}
        {data.technologies.length > 3 && (
          <span className="text-[9px] font-mono text-text-muted pl-1">
            +{data.technologies.length - 3}
          </span>
        )}
      </div>
    </div>
  );
};

const nodeTypes = {
  custom: CustomNode,
};

// Flow Definitions
const initialNodes: Node<CustomNodeData>[] = [
  {
    id: "browser",
    type: "custom",
    position: { x: 40, y: 160 },
    data: {
      title: "Browser / User",
      type: "browser",
      url: "https://educate.dev/posts/42",
      technologies: ["HTML5", "CSS3", "JavaScript", "Fetch API"],
      responsibilities: [
        "Dispatches URL HTTP requests",
        "Renders response structures (HTML/JSON)",
        "Stores session cookies & cookies",
      ],
      docPath: "/",
      colorClass: "text-blue-400",
      codeSnippets: {
        laravel: `<!-- Client Browser GET Request -->\nfetch('/users/42')\n  .then(res => res.text())\n  .then(html => document.body.innerHTML = html);`,
        express: `// Fetch JSON API endpoint\nfetch('/api/users/42')\n  .then(res => res.json())\n  .then(data => console.log(data));`,
        spring: `<!-- Trigger form submit -->\n<form action="/users/save" method="post">\n  <input type="text" name="name" />\n  <button type="submit">Submit</button>\n</form>`,
      },
    },
  },
  {
    id: "controller",
    type: "custom",
    position: { x: 340, y: 40 },
    data: {
      title: "Controller",
      type: "controller",
      technologies: ["HTTP Router", "Request Validation", "Middleware", "Filters"],
      responsibilities: [
        "Intercepts incoming URL HTTP routes",
        "Checks authorization tokens & middlewares",
        "Validates input request parameters",
        "Asks Model for data & feeds to View",
      ],
      docPath: "/controller",
      colorClass: "text-controller",
      codeSnippets: {
        laravel: `// app/Http/Controllers/PostController.php\npublic function show(int $id) {\n    $post = Post::findOrFail($id); // Model query\n    return view('posts.show', ['post' => $post]); // View bind\n}`,
        express: `// controllers/postController.ts\nexport const getPost = async (req: Request, res: Response) => {\n  const post = await prisma.post.findUnique({ where: { id: req.params.id } });\n  res.render('post', { post });\n};`,
        spring: `// UserController.java\n@GetMapping("/{id}")\npublic String show(@PathVariable Long id, Model model) {\n    User user = userRepository.findById(id).orElseThrow();\n    model.addAttribute("user", user);\n    return "profile";\n}`,
      },
    },
  },
  {
    id: "model",
    type: "custom",
    position: { x: 640, y: 40 },
    data: {
      title: "Model",
      type: "model",
      technologies: ["Eloquent ORM", "Prisma", "SQL", "Entities", "Schemas"],
      responsibilities: [
        "Represents application data states",
        "Enforces business validation rules",
        "Performs table CRUD query selections",
        "Maintains primary key foreign relations",
      ],
      docPath: "/model",
      colorClass: "text-model",
      codeSnippets: {
        laravel: `// app/Models/Post.php\nclass Post extends Model {\n    protected $fillable = ['title', 'content'];\n\n    public function user() {\n        return $this->belongsTo(User::class);\n    }\n}`,
        express: `// prisma.schema\nmodel Post {\n  id        Int      @id @default(autoincrement())\n  title     String\n  content   String\n  author    User     @relation(fields: [authorId], references: [id])\n  authorId  Int\n}`,
        spring: `// User.java\n@Entity\npublic class User {\n    @Id @GeneratedValue\n    private Long id;\n    private String name;\n    @OneToMany(mappedBy = "user")\n    private List<Post> posts;\n}`,
      },
    },
  },
  {
    id: "database",
    type: "custom",
    position: { x: 920, y: 160 },
    data: {
      title: "Database",
      type: "database",
      technologies: ["PostgreSQL", "MySQL", "MongoDB", "Redis"],
      responsibilities: [
        "Persists system data record rows",
        "Runs optimized query executions",
        "Maintains constraints & ACID transactions",
      ],
      docPath: "/model",
      colorClass: "text-text-secondary",
      codeSnippets: {
        laravel: `-- SQL Table definition\nCREATE TABLE posts (\n    id INT AUTO_INCREMENT PRIMARY KEY,\n    title VARCHAR(150) NOT NULL,\n    user_id INT,\n    FOREIGN KEY (user_id) REFERENCES users(id)\n);`,
        express: `-- PostgreSQL query log\nSELECT p.*, u.name FROM posts p\nJOIN users u ON p.author_id = u.id\nWHERE p.id = 42 LIMIT 1;`,
        spring: `-- Transaction lock execute\nBEGIN TRANSACTION;\nINSERT INTO audit_logs (action, time) VALUES ('LOGIN', NOW());\nCOMMIT;`,
      },
    },
  },
  {
    id: "view",
    type: "custom",
    position: { x: 340, y: 280 },
    data: {
      title: "View",
      type: "view",
      technologies: ["Blade Templates", "Thymeleaf", "JSX", "Virtual DOM"],
      responsibilities: [
        "Interpolates dynamic data variables",
        "Resolves loops & conditional markups",
        "Compiles flat HTML for dispatch",
        "Builds the graphic presentation layouts",
      ],
      docPath: "/view",
      colorClass: "text-view",
      codeSnippets: {
        laravel: `<!-- resources/views/posts/show.blade.php -->\n<div class="post">\n    <h1>{{ $post->title }}</h1>\n    <p>Written by: {{ $post->user->name }}</p>\n</div>`,
        express: `<!-- views/post.ejs -->\n<div class="post">\n    <h1><%= post.title %></h1>\n    <p>Written by: <%= post.author.name %></p>\n</div>`,
        spring: `<!-- templates/profile.html -->\n<div class="user">\n    <h1 th:text="\dots">Name</h1>\n    <p th:text="\dots">Email</p>\n</div>`,
      },
    },
  },
];

const initialEdges: Edge[] = [
  {
    id: "e-browser-controller",
    source: "browser",
    target: "controller",
    label: "1. HTTP Request (GET)",
    labelStyle: { fill: "#CBD5E1", fontSize: 10, fontFamily: "monospace" },
    style: { stroke: "#3B82F6", strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#3B82F6" },
  },
  {
    id: "e-controller-model",
    source: "controller",
    target: "model",
    label: "2. Fetch Data",
    labelStyle: { fill: "#CBD5E1", fontSize: 10, fontFamily: "monospace" },
    style: { stroke: "#334155" },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#334155" },
  },
  {
    id: "e-model-database",
    source: "model",
    target: "database",
    label: "3. SQL Query",
    labelStyle: { fill: "#CBD5E1", fontSize: 10, fontFamily: "monospace" },
    style: { stroke: "#334155" },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#334155" },
  },
  {
    id: "e-database-model",
    source: "database",
    target: "model",
    label: "4. Return Rows",
    labelStyle: { fill: "#CBD5E1", fontSize: 10, fontFamily: "monospace" },
    style: { stroke: "#334155" },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#334155" },
  },
  {
    id: "e-model-controller",
    source: "model",
    target: "controller",
    label: "5. Return Object",
    labelStyle: { fill: "#CBD5E1", fontSize: 10, fontFamily: "monospace" },
    style: { stroke: "#334155" },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#334155" },
  },
  {
    id: "e-controller-view",
    source: "controller",
    target: "view",
    label: "6. Render View(data)",
    labelStyle: { fill: "#CBD5E1", fontSize: 10, fontFamily: "monospace" },
    style: { stroke: "#334155" },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#334155" },
  },
  {
    id: "e-view-browser",
    source: "view",
    target: "browser",
    label: "7. Send HTML",
    labelStyle: { fill: "#CBD5E1", fontSize: 10, fontFamily: "monospace" },
    style: { stroke: "#8B5CF6", strokeWidth: 2 },
    markerEnd: { type: MarkerType.ArrowClosed, color: "#8B5CF6" },
  },
];

export default function MvcDiagram() {
  const [isMounted, setIsMounted] = useState(false);
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges] = useEdgesState(initialEdges);
  const [selectedNode, setSelectedNode] = useState<Node<CustomNodeData> | null>(null);
  const [activeCodeTab, setActiveCodeTab] = useState<"laravel" | "express" | "spring">("laravel");

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsMounted(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const onNodeClick = useCallback(
    (_event: React.MouseEvent, node: Node) => {
      const customNode = node as Node<CustomNodeData>;
      setSelectedNode(customNode);

      // Highlight corresponding paths
      const newEdges = edges.map((edge) => {
        let isHighlighted = false;
        let strokeColor = "#334155";
        let strokeWidth = 1;

        if (customNode.id === "controller") {
          isHighlighted =
            edge.id === "e-browser-controller" ||
            edge.id === "e-controller-model" ||
            edge.id === "e-model-controller" ||
            edge.id === "e-controller-view";
          strokeColor = "#F59E0B";
        } else if (customNode.id === "model") {
          isHighlighted =
            edge.id === "e-controller-model" ||
            edge.id === "e-model-database" ||
            edge.id === "e-database-model" ||
            edge.id === "e-model-controller";
          strokeColor = "#22C55E";
        } else if (customNode.id === "view") {
          isHighlighted = edge.id === "e-controller-view" || edge.id === "e-view-browser";
          strokeColor = "#8B5CF6";
        } else if (customNode.id === "database") {
          isHighlighted = edge.id === "e-model-database" || edge.id === "e-database-model";
          strokeColor = "#CBD5E1";
        } else if (customNode.id === "browser") {
          isHighlighted = edge.id === "e-browser-controller" || edge.id === "e-view-browser";
          strokeColor = "#3B82F6";
        }

        if (isHighlighted) {
          strokeWidth = 2.5;
        }

        return {
          ...edge,
          animated: isHighlighted,
          style: {
            ...edge.style,
            stroke: isHighlighted ? strokeColor : "#1E293B",
            strokeWidth,
          },
        };
      });

      setEdges(newEdges);
    },
    [edges, setEdges]
  );

  if (!isMounted) {
    return (
      <div className="w-full rounded-2xl border border-border bg-[#0B1120] h-[540px] flex items-center justify-center">
        <div className="text-text-muted text-sm font-mono animate-pulse">
          Loading interactive centerpiece diagram...
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full rounded-2xl border border-border bg-background overflow-hidden h-[540px] shadow-2xl">
      {/* Canvas */}
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        onNodesChange={onNodesChange}
        onNodeClick={onNodeClick}
        fitView
        fitViewOptions={{ padding: 0.15 }}
        minZoom={0.5}
        maxZoom={1.5}
        className="w-full h-full"
      >
        <Background color="#334155" gap={20} size={1} />
        <Controls showInteractive={false} className="!bg-card !border-border !text-text-primary" />
      </ReactFlow>

      {/* Floating Instructions */}
      <div className="absolute top-4 left-4 z-10 pointer-events-none max-w-xs">
        <div className="rounded-lg border border-border bg-surface/90 backdrop-blur-md p-3.5 shadow-lg flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-primary shrink-0 animate-pulse" />
          <p className="text-xs text-text-secondary">
            <strong>Centerpiece Map:</strong> Click any node to open its interactive side drawer.
          </p>
        </div>
      </div>

      {/* Sidebar Panel Overlay */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, x: 200 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 200 }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            className="absolute top-4 right-4 bottom-4 w-[420px] max-w-[calc(100vw-2rem)] z-20 border border-border bg-surface/95 backdrop-blur-md rounded-xl p-5 shadow-2xl flex flex-col justify-between overflow-y-auto"
          >
            <div className="space-y-6">
              {/* Header */}
              <div className="flex items-center justify-between border-b border-border pb-3">
                <div>
                  <h3 className="font-heading text-lg font-bold text-text-primary leading-tight">
                    {selectedNode.data.title}
                  </h3>
                  <span className={`text-[9px] font-mono uppercase font-bold text-primary`}>
                    Component Drawer
                  </span>
                </div>
                <button
                  onClick={() => {
                    setSelectedNode(null);
                    setEdges(initialEdges); // reset edges animation
                  }}
                  className="text-xs font-semibold px-2.5 py-1 rounded bg-card hover:bg-border text-text-muted hover:text-text-primary transition-colors border border-border/80"
                >
                  Close
                </button>
              </div>

              {/* Responsibilities list with checklists */}
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                  Core Responsibilities
                </span>
                <ul className="mt-2.5 space-y-2">
                  {selectedNode.data.responsibilities.map((resp, i) => (
                    <li key={i} className="text-xs text-text-secondary flex items-start gap-2 bg-card/40 p-2 rounded border border-border/30">
                      <CheckCircle className="h-4 w-4 text-model shrink-0 mt-0.5" />
                      <span>{resp}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Associated Technologies */}
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                  Technology Stack
                </span>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {selectedNode.data.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="text-xs font-mono px-2 py-0.5 rounded bg-card border border-border/80 text-text-secondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Framework Code Tabs */}
              <div className="space-y-2 border-t border-border pt-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                    Code Context
                  </span>
                  <div className="flex gap-1 bg-background/80 rounded p-0.5 border border-border">
                    {(["laravel", "express", "spring"] as const).map((tab) => (
                      <button
                        key={tab}
                        onClick={() => setActiveCodeTab(tab)}
                        className={`px-1.5 py-0.5 rounded text-[9px] font-bold capitalize transition-colors ${
                          activeCodeTab === tab
                            ? "bg-primary text-text-primary"
                            : "text-text-muted hover:text-text-primary"
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="rounded-lg border border-border overflow-hidden bg-[#0c1222]">
                  <pre className="p-3 overflow-x-auto text-[10px] leading-relaxed font-mono text-text-secondary">
                    <code>{selectedNode.data.codeSnippets[activeCodeTab]}</code>
                  </pre>
                </div>
              </div>
            </div>

            {selectedNode.data.docPath !== "/" && (
              <Link
                href={selectedNode.data.docPath}
                className="mt-6 inline-flex w-full h-10 items-center justify-center gap-1.5 rounded-lg bg-primary hover:bg-primary-hover px-4 text-xs font-bold text-text-primary shadow transition-colors border border-primary-hover"
              >
                <span>Read detailed {selectedNode.data.title} Docs</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
