/**
 * Engage & Energize — Vanilla ES6+ Static Frontend Controller (v2.0.0)
 * Pure static execution for Azure Blob Storage ($web) & Azure CDN / Front Door
 */

(() => {
  'use strict';

  /* ==========================================================================
     1. CONFIGURATION: Serverless Form Endpoint (Azure Functions / Formspree)
     ==========================================================================
     To connect the Contact Form to an Azure Function HTTP Trigger or Formspree:
     Insert your production endpoint URL in FORM_ENDPOINT_URL below.
     Example: 'https://<your-func-app>.azurewebsites.net/api/submitContactForm'
     If left empty (''), the form validates inputs and opens a static confirmation
     dialog with a pre-filled mailto fallback.
     ========================================================================== */
  const FORM_ENDPOINT_URL = '';

  /* ==========================================================================
     2. THEME CONTROLLER (Dark / Light Mode with System Preference Fallback)
     ========================================================================== */
  const initTheme = () => {
    const savedTheme = localStorage.getItem('ee-theme');
    if (savedTheme === 'dark' || savedTheme === 'light') {
      document.documentElement.setAttribute('data-theme', savedTheme);
    }

    const themeBtn = document.getElementById('theme-toggle');
    if (!themeBtn) return;

    themeBtn.addEventListener('click', () => {
      const currentAttr = document.documentElement.getAttribute('data-theme');
      const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const isCurrentlyDark = currentAttr === 'dark' || (!currentAttr && systemDark);
      const nextTheme = isCurrentlyDark ? 'light' : 'dark';

      document.documentElement.setAttribute('data-theme', nextTheme);
      localStorage.setItem('ee-theme', nextTheme);
      themeBtn.setAttribute('aria-label', `Switch to ${isCurrentlyDark ? 'dark' : 'light'} mode`);
    });
  };

  /* ==========================================================================
     3. HAMBURGER NAVIGATION MENU CONTROLLER (Accessible ARIA Drawer)
     ========================================================================== */
  const initHamburgerMenu = () => {
    const navToggle = document.getElementById('nav-toggle');
    const siteNav = document.getElementById('site-nav');
    if (!navToggle || !siteNav) return;

    const closeMenu = () => {
      navToggle.setAttribute('aria-expanded', 'false');
      siteNav.classList.remove('is-open');
    };

    navToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!isExpanded));
      siteNav.classList.toggle('is-open', !isExpanded);
    });

    // Close menu when clicking a link inside it
    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });

    // Close menu on outside click or Escape key
    document.addEventListener('click', (e) => {
      if (!siteNav.contains(e.target) && !navToggle.contains(e.target)) {
        closeMenu();
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeMenu();
      }
    });
  };

  /* ==========================================================================
     4. MAIN PAGE SEARCH BAR CONTROLLER (Instant Site-Wide & Page Search)
     ========================================================================== */
  const SEARCH_INDEX = [
    {
      title: 'Move Your Body — Physical Boost',
      desc: 'Explore beginner-friendly yoga, salsa & hip-hop dance tutorials, and local nature hiking trails.',
      category: 'Activities',
      url: 'activities.html#move-your-body',
      keywords: 'yoga dance hiking physical fitness cardio movement stretch'
    },
    {
      title: 'Challenge Your Mind — Mental Recharge',
      desc: 'Sharpen cognitive focus with printable logic puzzles, Sudoku, daily writing prompts, and brain games.',
      category: 'Activities',
      url: 'activities.html#challenge-your-mind',
      keywords: 'puzzles sudoku writing prompts journaling brain games memory focus'
    },
    {
      title: 'Hobbies That Do Both — Mind-Body Balance',
      desc: 'Combine movement and mindfulness with container gardening, beginner Tai Chi forms, and climbing.',
      category: 'Activities',
      url: 'activities.html#hobbies-that-do-both',
      keywords: 'gardening tai chi climbing bouldering mindfulness balance herbs'
    },
    {
      title: 'Mindful Trails Package',
      desc: 'Guided nature walks with mindfulness and sketching sessions — perfect for unwinding creatively.',
      category: 'Package',
      url: 'packages.html#mindful-trails',
      keywords: 'mindful trails nature walk sketching package outdoor'
    },
    {
      title: 'Rhythm & Flow Package',
      desc: 'Music-fueled fitness classes blending dance, rhythm games, and mental coordination.',
      category: 'Package',
      url: 'packages.html#rhythm-flow',
      keywords: 'rhythm flow music dance coordination fitness package'
    },
    {
      title: 'Code & Climb Package',
      desc: 'Scale both rock walls and coding challenges in an adventurous mix of physical and logical agility.',
      category: 'Package',
      url: 'packages.html#code-climb',
      keywords: 'code climb rock climbing coding logic package'
    },
    {
      title: 'Puzzle Treks Package',
      desc: 'Hiking with a twist — solve trail-side brainteasers and team challenges in natural settings.',
      category: 'Package',
      url: 'packages.html#puzzle-treks',
      keywords: 'puzzle treks hiking brainteasers team challenge package'
    },
    {
      title: 'Creative Motion Package',
      desc: 'Blend yoga, storytelling, and light theatre games to unlock both movement and imagination.',
      category: 'Package',
      url: 'packages.html#creative-motion',
      keywords: 'creative motion yoga storytelling theatre imagination package'
    },
    {
      title: 'Row & Reflect Package',
      desc: 'Indoor or lakeside rowing paired with reflective journaling for goal-setters and thinkers.',
      category: 'Package',
      url: 'packages.html#row-reflect',
      keywords: 'row reflect rowing lakeside journaling package'
    },
    {
      title: 'Beginner’s Guide to Yoga (PDF Download)',
      desc: 'Step-by-step morning stretches, Cat-Cow, and Downward Dog pose instructions.',
      category: 'PDF Resource',
      url: 'assets/pdf/yoga_guide.pdf',
      keywords: 'pdf download yoga guide beginner poses stretch'
    },
    {
      title: 'Weekly Brain Game Challenge (PDF Printable)',
      desc: 'Printable cognitive workouts, logic grids, and memory exercises.',
      category: 'PDF Resource',
      url: 'assets/pdf/brain.pdf',
      keywords: 'pdf download brain game challenge printable logic'
    },
    {
      title: 'Journaling Prompts Guide (PDF Download)',
      desc: 'Themed creative reflection prompts to reduce stress and boost clarity.',
      category: 'PDF Resource',
      url: 'assets/pdf/prompts.pdf',
      keywords: 'pdf download journaling writing prompts reflection'
    },
    {
      title: 'Interactive Tools & Video Library',
      desc: 'Habitica, TickTick, Notion trackers, and 10-minute guided yoga & breathing videos.',
      category: 'Resources',
      url: 'resources.html',
      keywords: 'resources habitica ticktick notion video meditation breathing'
    },
    {
      title: 'About Engage & Energize',
      desc: 'Learn about our mission, four wellness pillars, and Active Achiever & Balanced Explorer paths.',
      category: 'About',
      url: 'about.html',
      keywords: 'about mission lifestyle community balance audience'
    },
    {
      title: 'Contact & Package Enquiry',
      desc: 'Get in touch with our Regent Street London team or book a curated hobby path.',
      category: 'Contact',
      url: 'contact.html',
      keywords: 'contact email phone london enquire booking form'
    }
  ];

  const initSearchBar = () => {
    const searchInput = document.getElementById('site-search-input');
    const clearBtn = document.getElementById('site-search-clear');
    const resultsPanel = document.getElementById('site-search-results');
    const searchForm = document.getElementById('site-search-form');
    const tagButtons = document.querySelectorAll('.search-tag-btn');

    if (!searchInput || !resultsPanel) return;

    const renderResults = (query) => {
      const cleanQuery = query.trim().toLowerCase();
      if (clearBtn) {
        clearBtn.classList.toggle('is-visible', cleanQuery.length > 0);
      }

      if (!cleanQuery) {
        resultsPanel.classList.remove('is-active');
        resultsPanel.innerHTML = '';
        return;
      }

      const terms = cleanQuery.split(/\s+/);
      const matches = SEARCH_INDEX.filter((item) => {
        const haystack = `${item.title} ${item.desc} ${item.category} ${item.keywords}`.toLowerCase();
        return terms.every((term) => haystack.includes(term));
      });

      if (matches.length === 0) {
        resultsPanel.innerHTML = `
          <div class="search-empty" role="status">
            No matching activities, packages, or resources found for "<strong>${ cleanQuery.replace(/[<>&"']/g, '') }</strong>".
          </div>
        `;
      } else {
        resultsPanel.innerHTML = matches
          .map(
            (item) => `
            <a href="${item.url}" class="search-result-item">
              <div>
                <div class="search-result-title">${item.title}</div>
                <div class="search-result-desc">${item.desc}</div>
              </div>
              <span class="search-result-badge">${item.category}</span>
            </a>
          `
          )
          .join('');
      }

      resultsPanel.classList.add('is-active');
    };

    searchInput.addEventListener('input', (e) => {
      renderResults(e.target.value);
    });

    searchInput.addEventListener('focus', () => {
      if (searchInput.value.trim().length > 0) {
        renderResults(searchInput.value);
      }
    });

    if (clearBtn) {
      clearBtn.addEventListener('click', () => {
        searchInput.value = '';
        renderResults('');
        searchInput.focus();
      });
    }

    if (searchForm) {
      searchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        renderResults(searchInput.value);
        const firstLink = resultsPanel.querySelector('.search-result-item');
        if (firstLink) {
          window.location.href = firstLink.getAttribute('href');
        }
      });
    }

    tagButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const tagQuery = btn.getAttribute('data-query') || btn.textContent;
        searchInput.value = tagQuery;
        renderResults(tagQuery);
        searchInput.focus();
      });
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.search-bar-wrapper')) {
        resultsPanel.classList.remove('is-active');
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        resultsPanel.classList.remove('is-active');
      }
    });
  };

  /* ==========================================================================
     5. ACTIVITIES PAGE: Interactive Card Click-to-Reveal Controller
     ========================================================================== */
  const initActivityCardReveals = () => {
    const triggers = document.querySelectorAll('.reveal-trigger');
    if (!triggers.length) return;

    triggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('aria-controls');
        const panel = targetId ? document.getElementById(targetId) : btn.nextElementSibling;
        if (!panel) return;

        const isExpanded = btn.getAttribute('aria-expanded') === 'true';
        const nextState = !isExpanded;

        btn.setAttribute('aria-expanded', String(nextState));
        const labelSpan = btn.querySelector('.reveal-btn-text');
        if (labelSpan) {
          labelSpan.textContent = nextState ? 'Hide Details' : 'Learn More';
        }
        panel.classList.toggle('is-open', nextState);
        panel.setAttribute('aria-hidden', String(!nextState));
      });
    });
  };

  /* ==========================================================================
     6. RESOURCES PAGE: Category Pill Filter Controller
     ========================================================================== */
  const initResourceFilters = () => {
    const filterPills = document.querySelectorAll('.filter-pill');
    const categoryBlocks = document.querySelectorAll('.resource-category-block');
    if (!filterPills.length || !categoryBlocks.length) return;

    filterPills.forEach((pill) => {
      pill.addEventListener('click', () => {
        const filterValue = pill.getAttribute('data-filter');

        filterPills.forEach((p) => {
          const active = p === pill;
          p.classList.toggle('is-active', active);
          p.setAttribute('aria-pressed', String(active));
        });

        categoryBlocks.forEach((block) => {
          const cat = block.getAttribute('data-category');
          const shouldShow = filterValue === 'all' || cat === filterValue;
          block.classList.toggle('is-hidden', !shouldShow);
        });
      });
    });
  };

  /* ==========================================================================
     7. CONTACT PAGE: Package Pre-selection & Static-Compatible Form Handler
     ========================================================================== */
  const initContactForm = () => {
    const form = document.getElementById('contact-feedback-form');
    const packageSelect = document.getElementById('package');
    const dialog = document.getElementById('contact-confirm-dialog');
    const closeDialogBtn = document.getElementById('close-dialog-btn');
    const statusBanner = document.getElementById('form-status-banner');

    // Pre-select package if ?package=... is in URL query string
    if (packageSelect) {
      const params = new URLSearchParams(window.location.search);
      const requestedPkg = params.get('package');
      if (requestedPkg) {
        Array.from(packageSelect.options).forEach((opt) => {
          if (opt.value.toLowerCase() === requestedPkg.toLowerCase()) {
            packageSelect.value = opt.value;
          }
        });
      }
    }

    if (!form) return;

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      const formData = new FormData(form);
      const payload = Object.fromEntries(formData.entries());
      const endpoint = form.getAttribute('data-endpoint') || FORM_ENDPOINT_URL;

      if (endpoint) {
        try {
          const response = await fetch(endpoint, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
            body: JSON.stringify(payload)
          });

          if (!response.ok) throw new Error(`HTTP ${response.status}`);
        } catch (err) {
          console.warn('Serverless form endpoint error, falling back to local confirmation:', err);
        }
      }

      if (statusBanner) {
        statusBanner.textContent = `Thank you, ${payload.name}! Your inquiry regarding "${payload.package}" has been prepared.`;
        statusBanner.classList.add('is-success');
      }

      if (dialog && typeof dialog.showModal === 'function') {
        const summaryEl = document.getElementById('dialog-summary-text');
        const mailtoBtn = document.getElementById('dialog-mailto-link');
        if (summaryEl) {
          summaryEl.textContent = `Thanks, ${payload.name}! We have recorded your message regarding "${payload.package}" (${payload.subject}).`;
        }
        if (mailtoBtn) {
          const subjectEnc = encodeURIComponent(`[Engage & Energize - ${payload.package}] ${payload.subject}`);
          const bodyEnc = encodeURIComponent(
            `Name: ${payload.name}\nEmail: ${payload.email}\nPackage: ${payload.package}\n\nMessage:\n${payload.message}`
          );
          mailtoBtn.setAttribute('href', `mailto:STU131674@ardenuniversity.ac.uk?subject=${subjectEnc}&body=${bodyEnc}`);
        }
        dialog.showModal();
      }

      form.reset();
    });

    if (closeDialogBtn && dialog) {
      closeDialogBtn.addEventListener('click', () => {
        dialog.close();
      });
    }
  };

  /* Initialize all modules on DOMContentLoaded */
  document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initHamburgerMenu();
    initSearchBar();
    initActivityCardReveals();
    initResourceFilters();
    initContactForm();
  });
})();
