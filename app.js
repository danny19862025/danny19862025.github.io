(() => {
  "use strict";

  // Embedded fallback dataset (kept in sync with data/repos.json so local file:// previews also work)
  const FALLBACK_CATALOG = {
    owner: "danny19862025",
    profileUrl: "https://github.com/danny19862025",
    categories: [
      {
        id: "shells",
        short: "Shells",
        name: "Desktop Shells, Launchers & Widgets",
        tagline: "Floating sidebars, radial launchers, Dynamic Island notches, quiet clocks, and cursor optics for Windows 11 and Linux.",
        surface: "red",
        order: 1
      },
      {
        id: "files",
        short: "Files",
        name: "Files, Downloads & Converters",
        tagline: "Native Rust, C#, and Tauri file managers, radial drag-and-drop converters, and polite multi-stream downloaders.",
        surface: "olive",
        order: 2
      },
      {
        id: "linux",
        short: "Linux",
        name: "Linux Ricing, Distros & Dotfiles",
        tagline: "One-click Hyprland and Fastfetch studios, Arch software browsing, Gentoo GUI installers, and declarative NixOS flakes.",
        surface: "cream",
        order: 3
      },
      {
        id: "system",
        short: "System",
        name: "System Utilities & Security",
        tagline: "Hardware telemetry overlays, safe app cache cleaners, offline encrypted vaults, and local desktop planners.",
        surface: "red",
        order: 4
      },
      {
        id: "agents",
        short: "Agents",
        name: "AI Coding Agents & Design Tools",
        tagline: "Curated MCP and skill shelves, anti-slop design DNA scouts, and automated bug scanners for modern AI workflows.",
        surface: "olive",
        order: 5
      },
      {
        id: "audio",
        short: "Audio",
        name: "Music & Media Players",
        tagline: "Standalone cross-service desktop music players uniting local libraries, Jellyfin, Spotify, YouTube Music, and live EQ.",
        surface: "cream",
        order: 6
      }
    ],
    repositories: [
      {
        name: "glass-dashboard",
        displayName: "Glass Dashboard",
        category: "shells",
        language: "Rust",
        stars: 15,
        pushedAt: "2026-12-26",
        platforms: ["Windows"],
        url: "https://github.com/danny19862025/glass-dashboard",
        homepage: "https://danny19862025.github.io/glass-dashboard/",
        description: "Floating glass sidebar for Windows, written in Rust: tasks, notes, focus mode, calendars, weather, AI chats, messages and music controls."
      },
      {
        name: "still-clock",
        displayName: "Still Clock",
        category: "shells",
        language: "C#",
        stars: 7,
        pushedAt: "2026-12-25",
        platforms: ["Windows 11", "Linux"],
        url: "https://github.com/danny19862025/still-clock",
        homepage: "https://danny19862025.github.io/still-clock/",
        description: "Still: a quiet, customizable desktop clock widget with 16 presets and 8 layouts for Windows 11 and Linux."
      },
      {
        name: "spotlight",
        displayName: "Spotlight",
        category: "shells",
        language: "Rust",
        stars: 6,
        pushedAt: "2026-12-25",
        platforms: ["Linux"],
        url: "https://github.com/danny19862025/spotlight",
        homepage: "https://danny19862025.github.io/spotlight/",
        description: "Fast native Rust + GTK 4 Linux launcher for apps, files, clipboard vault, WASM workflows, and local AI."
      },
      {
        name: "easy-notch",
        displayName: "Easy Notch",
        category: "shells",
        language: "C#",
        stars: 5,
        pushedAt: "2026-12-25",
        platforms: ["Windows", "Linux"],
        url: "https://github.com/danny19862025/easy-notch",
        homepage: "https://danny19862025.github.io/easy-notch/",
        description: "A Dynamic Island-style notch for Windows and Linux: live themes, transparency, clock, weather, music, focus timer, notes, clipboard, and volume mixer."
      },
      {
        name: "sidestage",
        displayName: "SideStage",
        category: "shells",
        language: "Rust",
        stars: 5,
        pushedAt: "2026-12-25",
        platforms: ["Windows 11", "Linux"],
        url: "https://github.com/danny19862025/sidestage",
        homepage: "https://danny19862025.github.io/sidestage/",
        description: "Favourite apps and minimized windows in one edge sidebar for Windows 11 and Linux (KDE, GNOME)."
      },
      {
        name: "lumen-cursor-fx",
        displayName: "Lumen Cursor FX",
        category: "shells",
        language: "JavaScript",
        stars: 3,
        pushedAt: "2026-12-25",
        platforms: ["Windows", "Linux"],
        url: "https://github.com/danny19862025/lumen-cursor-fx",
        homepage: "https://danny19862025.github.io/lumen-cursor-fx/",
        description: "System-wide cursor effects for Windows and Linux: click bursts, glowing trails, ambient particles, companions, spotlight and magnifier drawn over every app."
      },
      {
        name: "focus-widget",
        displayName: "Focus Widget",
        category: "shells",
        language: "JavaScript",
        stars: 1,
        pushedAt: "2026-12-25",
        platforms: ["Windows"],
        url: "https://github.com/danny19862025/focus-widget",
        homepage: "https://danny19862025.github.io/focus-widget/",
        description: "Soft-UI deep-work focus widget for the Windows desktop built with Electron."
      },
      {
        name: "spoke",
        displayName: "Spoke",
        category: "shells",
        language: "Rust",
        stars: 0,
        pushedAt: "2026-12-25",
        platforms: ["Windows"],
        url: "https://github.com/danny19862025/spoke",
        homepage: "https://danny19862025.github.io/spoke/",
        description: "Low-memory Rust radial launcher for Windows built around your open windows."
      },
      {
        name: "FileWheel",
        displayName: "FileWheel",
        category: "files",
        language: "Rust",
        stars: 30,
        pushedAt: "2026-12-25",
        platforms: ["Linux", "Windows"],
        url: "https://github.com/danny19862025/FileWheel",
        homepage: "https://danny19862025.github.io/FileWheel/",
        description: "Native Rust + GTK 4 radial drag-and-drop file converter and tool wheel for Linux and Windows."
      },
      {
        name: "orbit-file-manager",
        displayName: "Orbit File Manager",
        category: "files",
        language: "C#",
        stars: 15,
        pushedAt: "2026-12-25",
        platforms: ["Windows", "Linux"],
        url: "https://github.com/danny19862025/orbit-file-manager",
        homepage: "https://danny19862025.github.io/orbit-file-manager/",
        description: "A fast, modern file manager for Windows (WPF, .NET 10) and Linux (Avalonia 12)."
      },
      {
        name: "download-fast",
        displayName: "Download Fast",
        category: "files",
        language: "Rust",
        stars: 3,
        pushedAt: "2026-12-25",
        platforms: ["Windows"],
        url: "https://github.com/danny19862025/download-fast",
        homepage: "https://danny19862025.github.io/download-fast/",
        description: "A fast, polite download manager for Windows, paired with a companion browser extension."
      },
      {
        name: "easy-file",
        displayName: "Easy File",
        category: "files",
        language: "TypeScript",
        stars: 0,
        pushedAt: "2026-12-25",
        platforms: ["Linux"],
        url: "https://github.com/danny19862025/easy-file",
        homepage: "https://danny19862025.github.io/easy-file/",
        description: "High-performance Rust + Tauri v2 Linux file manager with 5 view modes, split panes, 9 themes, PTY terminal, SMB/SFTP/FTP/WebDAV, and Google Drive/Dropbox sync."
      },
      {
        name: "fastfetch-studio",
        displayName: "Fastfetch Studio",
        category: "linux",
        language: "Python",
        stars: 7,
        pushedAt: "2026-12-25",
        platforms: ["Linux"],
        url: "https://github.com/danny19862025/fastfetch-studio",
        homepage: "https://danny19862025.github.io/fastfetch-studio/",
        description: "One-click Fastfetch config studio with live PTY preview, 5 community collections, custom PNG/SVG logo upload & resize, and automatic backups."
      },
      {
        name: "hyprland-studio",
        displayName: "Hyprland Studio",
        category: "linux",
        language: "Rust",
        stars: 5,
        pushedAt: "2026-12-25",
        platforms: ["Linux"],
        url: "https://github.com/danny19862025/hyprland-studio",
        homepage: "https://danny19862025.github.io/hyprland-studio/",
        description: "Universal one-click Hyprland ricing & multi-distro setup studio across Arch, NixOS, Fedora, Gentoo, openSUSE, Debian, Ubuntu, Void, Alpine, Solus & Nix."
      },
      {
        name: "ArchEasy",
        displayName: "ArchEasy",
        category: "linux",
        language: "Rust",
        stars: 3,
        pushedAt: "2026-12-25",
        platforms: ["Arch Linux"],
        url: "https://github.com/danny19862025/ArchEasy",
        homepage: "https://danny19862025.github.io/ArchEasy/",
        description: "Rust and GTK 4 software browser for Arch Linux: Pacman, AUR, Flatpak, GitHub builds, config presets and backups."
      },
      {
        name: "GentooEasy",
        displayName: "Gentoo Easy",
        category: "linux",
        language: "Rust",
        stars: 0,
        pushedAt: "2026-12-27",
        platforms: ["Gentoo Linux"],
        url: "https://github.com/danny19862025/GentooEasy",
        homepage: "https://danny19862025.github.io/GentooEasy/",
        description: "Unofficial Rust and GTK 4 software app for Gentoo Linux: search, preview, install and update packages. Early test version."
      },
      {
        name: "gentoo-gui-installer",
        displayName: "Gentoo GUI Installer",
        category: "linux",
        language: "Shell",
        stars: 1,
        pushedAt: "2026-12-26",
        platforms: ["Gentoo Linux"],
        url: "https://github.com/danny19862025/gentoo-gui-installer",
        homepage: "https://danny19862025.github.io/gentoo-gui-installer/",
        description: "Unofficial script that adds the Calamares graphical installer to a running Gentoo LiveGUI USB."
      },
      {
        name: "dotfiles",
        displayName: "Dotfiles (NixOS)",
        category: "linux",
        language: "Nix",
        stars: 1,
        pushedAt: "2026-12-25",
        platforms: ["NixOS"],
        url: "https://github.com/danny19862025/dotfiles",
        homepage: "https://danny19862025.github.io/dotfiles/",
        description: "Declarative NixOS Flakes, Home Manager, Hyprland & GNOME desktop configs, and k3s homelab setup."
      },
      {
        name: "danny-dotfile",
        displayName: "Danny Dotfile",
        category: "linux",
        language: "Shell",
        stars: 1,
        pushedAt: "2026-11-21",
        platforms: ["NixOS", "Linux"],
        url: "https://github.com/danny19862025/danny-dotfile",
        homepage: "",
        description: "NixOS and terminal dotfiles covering Alacritty, Kitty, Ghostty, Fish, Zsh, Starship, and custom Fastfetch profiles."
      },
      {
        name: "nixos-omnibook",
        displayName: "NixOS OmniBook",
        category: "linux",
        language: "Nix",
        stars: 1,
        pushedAt: "2026-10-19",
        platforms: ["NixOS"],
        url: "https://github.com/danny19862025/nixos-omnibook",
        homepage: "",
        description: "Declarative NixOS Flake, hardware configuration, and Home Manager setup tailored for HP OmniBook laptops."
      },
      {
        name: "prism-monitor",
        displayName: "Prism Monitor",
        category: "system",
        language: "Python",
        stars: 6,
        pushedAt: "2026-12-26",
        platforms: ["Windows", "Linux"],
        url: "https://github.com/danny19862025/prism-monitor",
        homepage: "https://danny19862025.github.io/prism-monitor/",
        description: "Always-on-top widget showing fan speed, game FPS and Bluetooth battery on Windows and Linux."
      },
      {
        name: "AppCleaner",
        displayName: "AppCleaner",
        category: "system",
        language: "Rust",
        stars: 2,
        pushedAt: "2026-10-25",
        platforms: ["Linux"],
        url: "https://github.com/danny19862025/AppCleaner",
        homepage: "",
        description: "Native Rust / GTK 4 Linux desktop utility for reviewing and safely moving application settings, caches, and local data to the Trash."
      },
      {
        name: "dailycheck",
        displayName: "Daily Check",
        category: "system",
        language: "Python",
        stars: 2,
        pushedAt: "2026-10-23",
        platforms: ["Linux"],
        url: "https://github.com/danny19862025/dailycheck",
        homepage: "",
        description: "Local Linux desktop planner with flexible reminders, checklists, time tracking, iCalendar sync, and completion check-ins powered by SQLite."
      },
      {
        name: "pocket-vault",
        displayName: "Pocket Vault (KeyKite)",
        category: "system",
        language: "Python",
        stars: 1,
        pushedAt: "2026-11-18",
        platforms: ["Linux"],
        url: "https://github.com/danny19862025/pocket-vault",
        homepage: "",
        description: "Open-source Python/Tkinter encrypted password manager with live offline strength estimation, 20s clipboard timeout, auto-lock, and custom themes."
      },
      {
        name: "toolshelf",
        displayName: "ToolShelf",
        category: "agents",
        language: "HTML",
        stars: 4,
        pushedAt: "2026-12-25",
        platforms: ["Web", "AI Agents"],
        url: "https://github.com/danny19862025/toolshelf",
        homepage: "https://danny19862025.github.io/toolshelf/",
        description: "Searchable directory of plugins, skills and MCP servers for AI coding agents, with copy-ready install commands per agent."
      },
      {
        name: "design-scout",
        displayName: "Design Scout",
        category: "agents",
        language: "JavaScript",
        stars: 1,
        pushedAt: "2026-12-25",
        platforms: ["CLI", "AI Agents"],
        url: "https://github.com/danny19862025/design-scout",
        homepage: "https://danny19862025.github.io/design-scout/",
        description: "Cross-platform AI skill and zero-dependency CLI that deep-searches curated web galleries, extracts live reference design DNA, and audits AI slop across 11 AI platforms."
      },
      {
        name: "clean-review",
        displayName: "Clean Review",
        category: "agents",
        language: "JavaScript",
        stars: 1,
        pushedAt: "2026-12-25",
        platforms: ["CLI", "AI Agents"],
        url: "https://github.com/danny19862025/clean-review",
        homepage: "https://danny19862025.github.io/clean-review/",
        description: "CodeRabbit-style bug finder, anti-vibe-code scanner, and fix-rerun kit for Claude Code and Antigravity."
      },
      {
        name: "video-to-skill",
        displayName: "Video-to-Skill",
        category: "agents",
        language: "Python",
        stars: 0,
        pushedAt: "2026-12-26",
        platforms: ["AI Agents"],
        url: "https://github.com/danny19862025/video-to-skill",
        homepage: "",
        description: "Skill that turns a video link into a reusable AI agent skill: a daily-task workflow, or a video style with its effects and animations. For Antigravity, Claude Code, Codex and Cursor."
      },
      {
        name: "release-update",
        displayName: "Release Update",
        category: "agents",
        language: "Python",
        stars: 0,
        pushedAt: "2026-12-27",
        platforms: ["AI Agents"],
        url: "https://github.com/danny19862025/release-update",
        homepage: "https://danny19862025.github.io/release-update/",
        description: "AI agent skill that finishes an app release: Windows .exe, Linux .tar.gz, Microsoft Store package, website and README. For Antigravity, Claude Code, Codex and Cursor."
      },
      {
        name: "agent-eyes",
        displayName: "Agent-Eyes",
        category: "agents",
        language: "Python",
        stars: 0,
        pushedAt: "2026-12-27",
        platforms: ["AI Agents"],
        url: "https://github.com/danny19862025/agent-eyes",
        homepage: "https://danny19862025.github.io/agent-eyes/",
        description: "AI agent skill that auto-inspects web apps (screenshots, DOM, console, network) and captures desktop or app windows across Linux, macOS, and Windows/WSL. For Antigravity, Claude Code, Codex and Cursor."
      },
      {
        name: "Pulse",
        displayName: "Pulse",
        category: "audio",
        language: "JavaScript",
        stars: 0,
        pushedAt: "2026-12-25",
        platforms: ["Windows", "Linux"],
        url: "https://github.com/danny19862025/Pulse",
        homepage: "https://danny19862025.github.io/Pulse/",
        description: "Pulse (v1.1.0) — Standalone desktop music player for YouTube Music (API & Web modes), Spotify, Apple Music, and SoundCloud with live 10-band EQ."
      },
      {
        name: "pulse-music-player",
        displayName: "Pulse Music Player (Tauri)",
        category: "audio",
        language: "Rust",
        stars: 0,
        pushedAt: "2026-12-25",
        platforms: ["Windows", "Linux"],
        url: "https://github.com/danny19862025/pulse-music-player",
        homepage: "https://danny19862025.github.io/pulse-music-player/",
        description: "Customisable desktop music player supporting local libraries, Jellyfin/Navidrome, Spotify, YouTube, Apple Music, and SoundCloud. Built with Tauri + Rust + Svelte."
      }
    ]
  };

  const HIGHLIGHTS = [
    {
      quote: "Drag any file onto the radial wheel and convert formats, compress media, or run quick desktop tools in native Rust + GTK 4.",
      repo: "FileWheel",
      meta: "Files & Converters · ★30 · Linux & Windows",
      url: "https://danny19862025.github.io/FileWheel/"
    },
    {
      quote: "Tasks, notes, focus mode, calendars, weather, AI chats, and music controls unified in one floating Rust glass sidebar.",
      repo: "Glass Dashboard",
      meta: "Desktop Shells · ★15 · Windows",
      url: "https://danny19862025.github.io/glass-dashboard/"
    },
    {
      quote: "Native WPF on Windows (.NET 10) paired with Avalonia 12 on Linux for zero-compromise speed across both operating systems.",
      repo: "Orbit File Manager",
      meta: "Files & Transfers · ★15 · Windows & Linux",
      url: "https://danny19862025.github.io/orbit-file-manager/"
    },
    {
      quote: "One-click Hyprland ricing across eleven Linux distributions — Arch, NixOS, Fedora, Gentoo, Debian, Void, Alpine and beyond.",
      repo: "Hyprland Studio",
      meta: "Linux Ricing · ★5 · 11 Distros",
      url: "https://danny19862025.github.io/hyprland-studio/"
    },
    {
      quote: "Live PTY terminal preview, five community collections, custom PNG/SVG logo sizing, and automatic backups for Fastfetch.",
      repo: "Fastfetch Studio",
      meta: "Linux Ricing · ★7 · Python + GTK 4",
      url: "https://danny19862025.github.io/fastfetch-studio/"
    },
    {
      quote: "Deep-search curated web galleries, extract real design DNA, and eliminate generic AI templates across eleven AI coding platforms.",
      repo: "Design Scout",
      meta: "AI & Dev Tools · Zero-dependency CLI",
      url: "https://danny19862025.github.io/design-scout/"
    },
    {
      quote: "Dynamic Island-style desktop notch bringing live themes, clock, weather, music, focus timer, notes, and volume mixer to Windows & Linux.",
      repo: "Easy Notch",
      meta: "Desktop Shells · ★5 · C#",
      url: "https://danny19862025.github.io/easy-notch/"
    }
  ];

  const state = {
    catalog: FALLBACK_CATALOG,
    category: "all",
    language: "all",
    query: "",
    sort: "category",
    liveOnly: false
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function formatDateParts(isoDate) {
    const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const parts = isoDate.split("-");
    const day = parts[2] || "01";
    const monthIdx = Math.max(0, Math.min(11, parseInt(parts[1], 10) - 1));
    return { day, month: months[monthIdx] || "" };
  }

  function animateHeroWord() {
    const word = document.getElementById("hero-wordmark");
    if (!word) return;
    const text = word.textContent.trim();
    word.innerHTML = [...text]
      .map((ch, i) => {
        const rot = (i % 2 === 0 ? -4 : 4) + "deg";
        const delay = (i * 55) + "ms";
        return `<span class="char" style="--rot:${rot}; transition-delay:${delay};">${escapeHtml(ch)}</span>`;
      })
      .join("");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        document.body.classList.remove("is-loading");
      });
    });
  }

  function setupScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const pct = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      bar.style.transform = `scaleX(${pct})`;
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function setupRevealObserver() {
    const els = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  function renderCategoryRail() {
    const rail = document.getElementById("category-rail");
    if (!rail) return;
    const { categories, repositories } = state.catalog;

    rail.innerHTML = categories
      .map((cat) => {
        const repos = repositories
          .filter((r) => r.category === cat.id)
          .sort((a, b) => b.stars - a.stars);
        const totalStars = repos.reduce((sum, r) => sum + r.stars, 0);
        const liveCount = repos.filter((r) => Boolean(r.homepage)).length;
        const preview = repos.slice(0, 3);

        return `
          <button type="button" class="cover cover--${cat.surface}" data-select-cat="${cat.id}" role="listitem" aria-label="Filter directory by ${escapeHtml(cat.name)} (${repos.length} repositories)">
            <div class="cover__word">${escapeHtml(cat.short)}</div>

            <div class="cover__ui" aria-hidden="true">
              <div class="cover__ui-bar">
                <span>0${cat.order} · ${repos.length} repos</span>
                <span>${liveCount} live</span>
              </div>
              ${preview
                .map(
                  (r) => `
                  <div class="cover__ui-chip">
                    <b>${escapeHtml(r.displayName)}</b>
                    <small>${escapeHtml(r.language)}${r.stars > 0 ? ` · ★${r.stars}` : ""}</small>
                  </div>`
                )
                .join("")}
            </div>

            <div>
              <div class="cover__meta">
                <span class="cover__count">${repos.length} repos</span>
                <span style="font-size:13px; font-weight:700; opacity:.82;">★ ${totalStars}</span>
              </div>
              <p class="cover__desc">${escapeHtml(cat.tagline)}</p>
            </div>
          </button>
        `;
      })
      .join("");

    rail.querySelectorAll("[data-select-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setCategory(btn.getAttribute("data-select-cat"), true);
      });
    });

    const prevBtn = document.getElementById("rail-prev");
    const nextBtn = document.getElementById("rail-next");
    if (prevBtn) prevBtn.addEventListener("click", () => rail.scrollBy({ left: -380, behavior: "smooth" }));
    if (nextBtn) nextBtn.addEventListener("click", () => rail.scrollBy({ left: 380, behavior: "smooth" }));
  }

  function renderFilterPills() {
    const catWrap = document.getElementById("category-pills");
    const langWrap = document.getElementById("language-pills");
    const { categories, repositories } = state.catalog;

    if (catWrap) {
      const catButtons = [
        `<button type="button" class="pill ${state.category === "all" ? "is-active" : ""}" data-cat="all">All (${repositories.length})</button>`
      ];
      categories.forEach((c) => {
        const count = repositories.filter((r) => r.category === c.id).length;
        catButtons.push(
          `<button type="button" class="pill ${state.category === c.id ? "is-active" : ""}" data-cat="${c.id}">${escapeHtml(c.short)} (${count})</button>`
        );
      });
      catWrap.innerHTML = catButtons.join("");
      catWrap.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => setCategory(btn.getAttribute("data-cat"), false));
      });
    }

    if (langWrap) {
      const langCounts = {};
      repositories.forEach((r) => {
        langCounts[r.language] = (langCounts[r.language] || 0) + 1;
      });
      const langs = Object.entries(langCounts).sort((a, b) => b[1] - a[1]);
      const langButtons = [
        `<button type="button" class="pill ${state.language === "all" ? "is-active" : ""}" data-lang="all">All</button>`
      ];
      langs.forEach(([lang, count]) => {
        langButtons.push(
          `<button type="button" class="pill ${state.language === lang ? "is-active" : ""}" data-lang="${escapeHtml(lang)}">${escapeHtml(lang)} (${count})</button>`
        );
      });
      langWrap.innerHTML = langButtons.join("");
      langWrap.querySelectorAll("[data-lang]").forEach((btn) => {
        btn.addEventListener("click", () => {
          state.language = btn.getAttribute("data-lang");
          renderFilterPills();
          renderDirectory();
        });
      });
    }
  }

  function getFilteredRepos() {
    const q = state.query.trim().toLowerCase();
    return state.catalog.repositories.filter((r) => {
      if (state.category !== "all" && r.category !== state.category) return false;
      if (state.language !== "all" && r.language !== state.language) return false;
      if (state.liveOnly && !r.homepage) return false;
      if (q) {
        const haystack = [
          r.name,
          r.displayName,
          r.description,
          r.language,
          ...(r.platforms || [])
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }

  function renderSummaryPanel(filtered) {
    const kpiRepos = document.getElementById("kpi-repos");
    const kpiLive = document.getElementById("kpi-live");
    const kpiStars = document.getElementById("kpi-stars");
    const activeLabel = document.getElementById("dir-active-label");
    const langBars = document.getElementById("lang-bars");

    if (kpiRepos) kpiRepos.textContent = String(filtered.length);
    if (kpiLive) kpiLive.textContent = String(filtered.filter((r) => Boolean(r.homepage)).length);
    if (kpiStars) kpiStars.textContent = String(filtered.reduce((s, r) => s + r.stars, 0));

    if (activeLabel) {
      if (state.category === "all") {
        activeLabel.textContent = state.language === "all" ? "All categories" : `All · ${state.language}`;
      } else {
        const cat = state.catalog.categories.find((c) => c.id === state.category);
        activeLabel.textContent = cat ? cat.short : state.category;
      }
    }

    if (langBars) {
      const counts = {};
      filtered.forEach((r) => {
        counts[r.language] = (counts[r.language] || 0) + 1;
      });
      const sorted = Object.entries(counts)
        .sort((a, b) => b[1] - a[1])
        .slice(0, 5);
      const maxVal = sorted[0] ? sorted[0][1] : 1;

      langBars.innerHTML = sorted
        .map(([lang, count]) => {
          const pct = Math.round((count / maxVal) * 100);
          return `
            <div class="lang-bar">
              <span>${escapeHtml(lang)}</span>
              <div class="lang-bar__track"><div class="lang-bar__fill" style="width:${pct}%;"></div></div>
              <span style="text-align:right; opacity:.8;">${count}</span>
            </div>
          `;
        })
        .join("");
    }
  }

  function renderRepoRow(r) {
    const platforms = (r.platforms || [])
      .map((p) => `<span class="tag">${escapeHtml(p)}</span>`)
      .join("");
    const liveLink = r.homepage
      ? `<a class="chip-link chip-link--live" href="${escapeHtml(r.homepage)}" target="_blank" rel="noopener">Live site ↗</a>`
      : "";

    return `
      <li class="repo-row">
        <div class="repo-row__main">
          <div class="repo-row__top">
            <a class="repo-row__name" href="${escapeHtml(r.url)}" target="_blank" rel="noopener">${escapeHtml(r.displayName)}</a>
            <span class="tag tag--lang">${escapeHtml(r.language)}</span>
            ${platforms}
          </div>
          <p class="repo-row__desc">${escapeHtml(r.description)}</p>
        </div>
        <div class="repo-row__right">
          <span class="repo-row__stars" title="${r.stars} GitHub stars">★ ${r.stars} <small>${escapeHtml(r.pushedAt.slice(0, 7))}</small></span>
          <div class="repo-row__actions">
            ${liveLink}
            <a class="chip-link chip-link--repo" href="${escapeHtml(r.url)}" target="_blank" rel="noopener">GitHub ↗</a>
          </div>
        </div>
      </li>
    `;
  }

  function renderDirectory() {
    const container = document.getElementById("dir-groups");
    if (!container) return;

    const filtered = getFilteredRepos();
    renderSummaryPanel(filtered);

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="empty-state">
          <h3 class="h3">No matching repositories</h3>
          <p class="lead">Try clearing a filter or broadening your search term.</p>
          <button type="button" class="btn btn--solid-cream btn--sm" id="reset-filters-btn">Reset all filters</button>
        </div>
      `;
      const resetBtn = document.getElementById("reset-filters-btn");
      if (resetBtn) {
        resetBtn.addEventListener("click", resetFilters);
      }
      return;
    }

    if (state.sort === "category") {
      const blocks = state.catalog.categories
        .map((cat) => {
          const items = filtered
            .filter((r) => r.category === cat.id)
            .sort((a, b) => b.stars - a.stars || a.displayName.localeCompare(b.displayName));
          if (!items.length) return "";
          return `
            <div class="repo-group">
              <div class="repo-group__head">
                <div class="repo-group__title">
                  <span class="repo-group__num">0${cat.order}</span>
                  <h3 class="repo-group__name">${escapeHtml(cat.name)}</h3>
                </div>
                <span class="repo-group__count">${items.length} ${items.length === 1 ? "repo" : "repos"}</span>
              </div>
              <ul class="repo-list">
                ${items.map(renderRepoRow).join("")}
              </ul>
            </div>
          `;
        })
        .filter(Boolean);
      container.innerHTML = blocks.join("");
    } else {
      const sorted = [...filtered];
      if (state.sort === "stars") {
        sorted.sort((a, b) => b.stars - a.stars || a.displayName.localeCompare(b.displayName));
      } else if (state.sort === "recent") {
        sorted.sort((a, b) => b.pushedAt.localeCompare(a.pushedAt) || b.stars - a.stars);
      } else if (state.sort === "alpha") {
        sorted.sort((a, b) => a.displayName.localeCompare(b.displayName));
      }
      const labelMap = {
        stars: "Sorted by GitHub Stars",
        recent: "Sorted by Latest Push",
        alpha: "Sorted Alphabetically (A–Z)"
      };
      container.innerHTML = `
        <div class="repo-group">
          <div class="repo-group__head">
            <div class="repo-group__title">
              <span class="repo-group__num">ALL</span>
              <h3 class="repo-group__name">${labelMap[state.sort]}</h3>
            </div>
            <span class="repo-group__count">${sorted.length} repos</span>
          </div>
          <ul class="repo-list">
            ${sorted.map(renderRepoRow).join("")}
          </ul>
        </div>
      `;
    }
  }

  function renderRecentLog() {
    const list = document.getElementById("recent-list");
    if (!list) return;
    const featuredRecentNames = [
      "gentoo-gui-installer",
      "glass-dashboard",
      "prism-monitor",
      "FileWheel",
      "orbit-file-manager",
      "hyprland-studio"
    ];
    const items = featuredRecentNames
      .map((n) => state.catalog.repositories.find((r) => r.name === n))
      .filter(Boolean);

    list.innerHTML = items
      .map((r) => {
        const { day, month } = formatDateParts(r.pushedAt);
        const actionHref = r.homepage || r.url;
        const actionLabel = r.homepage ? "Live site" : "View repo";
        const pillClass = r.homepage ? "drop__tag" : "drop__tag drop__tag--outline";
        return `
          <li class="drop-row">
            <div class="drop__date">
              <strong>${escapeHtml(day)}</strong>
              <span>${escapeHtml(month)}</span>
            </div>
            <div class="drop__info">
              <h3>${escapeHtml(r.displayName)}</h3>
              <p>${escapeHtml(r.description)}</p>
            </div>
            <a class="${pillClass}" href="${escapeHtml(actionHref)}" target="_blank" rel="noopener">${actionLabel}</a>
          </li>
        `;
      })
      .join("");
  }

  function renderHighlightsMarquee() {
    const track = document.getElementById("highlights-track");
    if (!track) return;
    const cardsHtml = HIGHLIGHTS.map(
      (h) => `
      <a class="voice-card" href="${escapeHtml(h.url)}" target="_blank" rel="noopener">
        <span class="voice-card__mark" aria-hidden="true">“</span>
        <p>${escapeHtml(h.quote)}</p>
        <div class="voice-card__by">
          <strong>${escapeHtml(h.repo)} ↗</strong>
          <span>${escapeHtml(h.meta)}</span>
        </div>
      </a>
    `
    ).join("");
    // Duplicate for seamless marquee loop
    track.innerHTML = cardsHtml + cardsHtml;
  }

  function setupCloneHelper() {
    const select = document.getElementById("clone-select");
    const output = document.getElementById("clone-output");
    const copyBtn = document.getElementById("copy-clone-btn");
    const openLink = document.getElementById("clone-open-link");
    const feedback = document.getElementById("copy-feedback");
    if (!select || !output) return;

    const sorted = [...state.catalog.repositories].sort(
      (a, b) => b.stars - a.stars || a.displayName.localeCompare(b.displayName)
    );
    select.innerHTML = sorted
      .map(
        (r) =>
          `<option value="${escapeHtml(r.name)}">${escapeHtml(r.displayName)} (${escapeHtml(r.language)} · ★${r.stars})</option>`
      )
      .join("");

    const updateCmd = () => {
      const repoName = select.value;
      const repo = sorted.find((r) => r.name === repoName) || sorted[0];
      const cmd = `git clone https://github.com/danny19862025/${repo.name}.git`;
      output.textContent = cmd;
      if (openLink) openLink.href = repo.url;
      if (feedback) feedback.textContent = "";
    };

    select.addEventListener("change", updateCmd);
    updateCmd();

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const text = output.textContent;
        try {
          await navigator.clipboard.writeText(text);
          if (feedback) feedback.textContent = "Copied to clipboard.";
        } catch {
          const ta = document.createElement("textarea");
          ta.value = text;
          document.body.appendChild(ta);
          ta.select();
          document.execCommand("copy");
          document.body.removeChild(ta);
          if (feedback) feedback.textContent = "Copied to clipboard.";
        }
      });
    }
  }

  function setCategory(catId, scrollToDir) {
    state.category = catId || "all";
    renderFilterPills();
    renderDirectory();
    if (scrollToDir) {
      const dir = document.getElementById("directory");
      if (dir) dir.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function resetFilters() {
    state.category = "all";
    state.language = "all";
    state.query = "";
    state.liveOnly = false;
    state.sort = "category";

    const search = document.getElementById("repo-search");
    const sort = document.getElementById("repo-sort");
    const liveBtn = document.getElementById("toggle-live-only");
    if (search) search.value = "";
    if (sort) sort.value = "category";
    if (liveBtn) {
      liveBtn.classList.remove("is-active");
      liveBtn.setAttribute("aria-pressed", "false");
    }

    renderFilterPills();
    renderDirectory();
  }

  function bindControls() {
    const search = document.getElementById("repo-search");
    const sort = document.getElementById("repo-sort");
    const liveBtn = document.getElementById("toggle-live-only");

    if (search) {
      search.addEventListener("input", (e) => {
        state.query = e.target.value;
        renderDirectory();
      });
    }

    if (sort) {
      sort.addEventListener("change", (e) => {
        state.sort = e.target.value;
        renderDirectory();
      });
    }

    if (liveBtn) {
      liveBtn.addEventListener("click", () => {
        state.liveOnly = !state.liveOnly;
        liveBtn.classList.toggle("is-active", state.liveOnly);
        liveBtn.setAttribute("aria-pressed", String(state.liveOnly));
        renderDirectory();
      });
    }

    document.querySelectorAll(".stack-filter-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.category = "all";
        state.language = btn.getAttribute("data-lang") || "all";
        renderFilterPills();
        renderDirectory();
        const dir = document.getElementById("directory");
        if (dir) dir.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    document.querySelectorAll(".quick-cat").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        setCategory(link.getAttribute("data-cat"), true);
      });
    });

    const stackReset = document.getElementById("stack-reset-btn");
    if (stackReset) {
      stackReset.addEventListener("click", () => {
        resetFilters();
      });
    }
  }

  async function init() {
    animateHeroWord();
    setupScrollProgress();
    setupRevealObserver();

    // Prefer fresh data/repos.json when served over HTTP(S), fallback gracefully on file://
    if (window.location.protocol.startsWith("http")) {
      try {
        const res = await fetch("data/repos.json", { cache: "no-store" });
        if (res.ok) {
          const json = await res.json();
          if (json && Array.isArray(json.repositories) && json.repositories.length > 0) {
            state.catalog = json;
          }
        }
      } catch {
        // Keep embedded FALLBACK_CATALOG
      }
    }

    renderCategoryRail();
    renderFilterPills();
    renderDirectory();
    renderRecentLog();
    renderHighlightsMarquee();
    setupCloneHelper();
    bindControls();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
