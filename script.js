(function () {
  'use strict';

  const MENU_ITEMS = [
    {
      id: 'taco-chipotle-paneer',
      name: 'Smoky Chipotle Paneer Tacos',
      category: 'Signature Tacos',
      price: 220,
      isVeg: true,
      tag: 'Bestseller',
      desc: 'Soft & crunchy double-shell tortillas loaded with charred chipotle cottage cheese, pico de gallo, pickled onions, and cilantro crema.',
      image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'taco-birria-chicken',
      name: 'Slow-Roasted Tinga Chicken Tacos',
      category: 'Signature Tacos',
      price: 250,
      isVeg: false,
      tag: 'Chef Special',
      desc: 'Juicy pulled chicken simmered in roasted tomato-guajillo salsa, topped with fresh radish, lime, and house habanero drizzle.',
      image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'taco-crispy-bean',
      name: 'Baja Crispy Black Bean Tacos',
      category: 'Signature Tacos',
      price: 195,
      isVeg: true,
      tag: 'Viman Nagar Fav',
      desc: 'Spiced Mexican black beans, sweet corn salsa, shredded lettuce, and zesty avocado-lime dressing in warm toasted tortillas.',
      image: 'https://images.unsplash.com/photo-1552332386-f8dd00dc2f85?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'quesadilla-prawns',
      name: 'Garlic Butter Prawns Quesadilla',
      category: 'Quesadillas & Burritos',
      price: 320,
      isVeg: false,
      tag: 'Must Try',
      desc: 'Griddled flour tortilla folded with chili-garlic prawns, melted mozzarella-cheddar blend, sour cream, and chunky guacamole.',
      image: 'https://images.unsplash.com/photo-1618040996337-56904b7850b9?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'quesadilla-veggie',
      name: 'Roasted Fajita Veggie Quesadilla',
      category: 'Quesadillas & Burritos',
      price: 240,
      isVeg: true,
      tag: 'Popular',
      desc: 'Char-grilled bell peppers, caramelized onions, jalapeños, and oozing cheese served with roasted tomato salsa.',
      image: 'https://images.unsplash.com/photo-1599974579688-8dbdd335c77f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'burrito-alfresco',
      name: 'The Alfresco Loaded Burrito',
      category: 'Quesadillas & Burritos',
      price: 270,
      isVeg: true,
      tag: 'Hearty',
      desc: 'Cilantro-lime rice, refried pinto beans, fajita veggies, sour cream, and salsa roja wrapped tight and toasted golden.',
      image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'nachos-supreme',
      name: 'Viman Nagar Loaded Nachos',
      category: 'Loaded Nachos & Sides',
      price: 230,
      isVeg: true,
      tag: 'Sharing Plate',
      desc: 'House-fried corn tortilla chips drenched in warm queso, black beans, jalapeños, olives, pico de gallo, and fresh guacamole.',
      image: 'https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'drink-hot-chocolate',
      name: 'Signature Thick Hot Chocolate',
      category: 'Hot Chocolate & Smoothies',
      price: 180,
      isVeg: true,
      tag: 'Crowd Favorite',
      desc: 'Velvety, rich dark cocoa infused with a hint of Mexican cinnamon and topped with toasted marshmallow.',
      image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&w=800&q=80'
    },
    {
      id: 'drink-avocado-smoothie',
      name: 'Creamy Banana Avocado Smoothie',
      category: 'Hot Chocolate & Smoothies',
      price: 190,
      isVeg: true,
      tag: 'Refreshing',
      desc: 'Ripe Hass avocado blended with sweet banana, chilled milk, and a touch of wildflower honey.',
      image: 'https://images.unsplash.com/photo-1638176066666-ffb2f013c7dd?auto=format&fit=crop&w=800&q=80'
    }
  ];

  let activeCategory = 'All';
  let vegOnly = false;
  let searchQuery = '';
  let cart = [];
  let currentSlide = 0;
  let heroInterval = null;

  function showToast(message) {
    const toast = document.getElementById('toast-notification');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.remove('hidden');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => {
      toast.classList.add('hidden');
    }, 2800);
  }

  // 1. Auto-Cycling Hero Slider (2000ms interval)
  function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    const dots = document.querySelectorAll('.hero-dot');
    if (!slides.length) return;

    function goToSlide(index) {
      currentSlide = (index + slides.length) % slides.length;
      slides.forEach((slide, idx) => {
        slide.classList.toggle('active', idx === currentSlide);
      });
      dots.forEach((dot, idx) => {
        if (idx === currentSlide) {
          dot.classList.remove('w-2', 'bg-white/40');
          dot.classList.add('w-5', 'bg-white');
        } else {
          dot.classList.remove('w-5', 'bg-white');
          dot.classList.add('w-2', 'bg-white/40');
        }
      });
    }

    function startTimer() {
      clearInterval(heroInterval);
      heroInterval = setInterval(() => {
        goToSlide(currentSlide + 1);
      }, 2000);
    }

    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = parseInt(dot.getAttribute('data-slide'), 10);
        if (!Number.isNaN(idx)) {
          goToSlide(idx);
          startTimer();
        }
      });
    });

    startTimer();
  }

  // 2. Live-Action Comal Cooking Filmstrip & Realistic Rising Steam Overlay
  function initCookingFilmstrip() {
    const clips = document.querySelectorAll('.comal-clip');
    const canvas = document.getElementById('comal-steam-canvas');
    const wrapper = document.getElementById('cooking-video-wrapper');
    const section = document.getElementById('editorial-blush');
    const videoCard = document.getElementById('cooking-video-card');
    if (!clips.length) return;

    let activeClipIdx = 0;
    let clipTimer = null;
    let hasEmerged = false;

    function startClipCycle() {
      if (clipTimer) return;
      clipTimer = setInterval(() => {
        activeClipIdx = (activeClipIdx + 1) % clips.length;
        clips.forEach((clip, idx) => {
          clip.classList.toggle('active', idx === activeClipIdx);
        });
      }, 2400);
    }

    function emergeAndStartVideo() {
      if (!hasEmerged) {
        hasEmerged = true;
        if (wrapper) wrapper.classList.add('is-emerged');
        startClipCycle();
      }
    }

    // Trigger emergence immediately when scrolling into or touching/entering the second section
    if (section) {
      section.addEventListener('pointerenter', emergeAndStartVideo, { passive: true });
      section.addEventListener('touchstart', emergeAndStartVideo, { passive: true });
      section.addEventListener('mousemove', emergeAndStartVideo, { once: true, passive: true });
    }

    // Floating card: glides after the cursor / touch point inside the section
    const anchor = document.getElementById('cooking-video-anchor');
    if (section && videoCard && anchor) {
      const GAP_X = 20;
      const GAP_Y = 16;
      const EDGE = 16;
      const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

      let pointerX = 0;
      let pointerY = 0;
      let currentX = 0;
      let currentY = 0;
      let isInside = false;

      function setPointer(x, y) {
        pointerX = x;
        pointerY = y;
        emergeAndStartVideo();
        if (!isInside) {
          isInside = true;
          section.classList.add('is-tracking');
        }
      }

      function releasePointer() {
        isInside = false;
        section.classList.remove('is-tracking');
      }

      section.addEventListener('mousemove', (e) => setPointer(e.clientX, e.clientY), { passive: true });
      section.addEventListener('mouseleave', releasePointer);
      section.addEventListener('touchstart', (e) => {
        if (e.touches[0]) setPointer(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      section.addEventListener('touchmove', (e) => {
        if (e.touches[0]) setPointer(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      section.addEventListener('touchend', releasePointer);

      function animateCardSlide() {
        let targetX = 0;
        let targetY = 0;

        if (isInside) {
          const sec = section.getBoundingClientRect();
          const home = anchor.getBoundingClientRect();
          const w = anchor.offsetWidth;
          const h = anchor.offsetHeight;

          // Sit just below-right of the pointer; flip to the other side near edges
          let left = pointerX + GAP_X;
          let top = pointerY + GAP_Y;
          if (left + w > sec.right - EDGE) left = pointerX - GAP_X - w;
          if (top + h > sec.bottom - EDGE) top = pointerY - GAP_Y - h;

          left = clamp(left, sec.left + EDGE, sec.right - w - EDGE);
          top = clamp(top, sec.top + EDGE, sec.bottom - h - EDGE);

          targetX = left - home.left;
          targetY = top - home.top;
        }

        currentX += (targetX - currentX) * 0.14;
        currentY += (targetY - currentY) * 0.14;
        const tilt = clamp((targetX - currentX) * 0.04, -5, 5);
        videoCard.style.transform = `translate3d(${currentX.toFixed(2)}px, ${currentY.toFixed(2)}px, 0) rotate(${tilt.toFixed(2)}deg)`;
        requestAnimationFrame(animateCardSlide);
      }

      animateCardSlide();
    }

    if (!canvas || !wrapper) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const wisps = Array.from({ length: 14 }, (_, i) => ({
      x: 24 + ((i * 19) % 180),
      y: 260 - ((i * 22) % 210),
      r: 10 + (i % 4) * 5,
      speed: 0.45 + (i % 3) * 0.22,
      drift: (i % 2 === 0 ? 1 : -1) * (0.2 + (i % 3) * 0.12),
      phase: i * 0.9
    }));

    let animRunning = false;
    function renderSteam() {
      if (!animRunning) return;
      const w = (canvas.width = 224);
      const h = (canvas.height = 298);
      ctx.clearRect(0, 0, w, h);

      wisps.forEach((p) => {
        p.y -= p.speed;
        p.phase += 0.03;
        const drawX = p.x + Math.sin(p.phase) * 8;
        if (p.y < 30) {
          p.y = h - 38;
        }
        const progress = 1 - p.y / h;
        const alpha = Math.sin(progress * Math.PI) * 0.2;
        const grad = ctx.createRadialGradient(drawX, p.y, 1, drawX, p.y, p.r);
        grad.addColorStop(0, `rgba(255, 252, 245, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, 'rgba(255, 252, 245, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(drawX, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      });

      requestAnimationFrame(renderSteam);
    }

    if ('IntersectionObserver' in window && section) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            emergeAndStartVideo();
            if (!animRunning) {
              animRunning = true;
              renderSteam();
            }
          } else {
            animRunning = false;
          }
        });
      }, { threshold: 0.12 });
      observer.observe(section);
    } else {
      emergeAndStartVideo();
      animRunning = true;
      renderSteam();
    }
  }

  // 3. Adaptive Smart Navbar & Active Page Indicator
  function initNavbar() {
    const navbar = document.getElementById('main-navbar');
    const heroEl = document.getElementById('hero');
    const crimsonEl = document.getElementById('editorial-crimson');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileDrawer = document.getElementById('mobile-nav-drawer');
    const navItems = document.querySelectorAll('.nav-item');

    function setActiveNav(targetName) {
      navItems.forEach((item) => {
        const isMatch = item.getAttribute('data-nav-target') === targetName;
        item.classList.toggle('is-active', isMatch);
        item.querySelectorAll('.nav-star').forEach((star) => {
          star.classList.toggle('hidden', !isMatch);
        });
      });
    }

    function handleScroll() {
      if (!navbar) return;
      const scrollY = window.scrollY;
      const heroBottom = heroEl ? heroEl.offsetHeight - 80 : 500;
      const crimsonTop = crimsonEl ? crimsonEl.offsetTop - 80 : 1200;
      const crimsonBottom = crimsonEl ? crimsonEl.offsetTop + crimsonEl.offsetHeight - 80 : 2100;

      navbar.classList.remove('nav-hero', 'nav-blush', 'nav-crimson');
      if (scrollY < heroBottom) {
        navbar.classList.add('nav-hero');
      } else if (scrollY >= crimsonTop && scrollY < crimsonBottom) {
        navbar.classList.add('nav-crimson');
      } else {
        navbar.classList.add('nav-blush');
      }

      // Update active nav item based on scroll position
      const sections = ['contact', 'locations', 'about', 'fiestas', 'menu', 'hero'];
      for (const id of sections) {
        const sec = document.getElementById(id);
        if (sec && scrollY >= sec.offsetTop - 180) {
          setActiveNav(id === 'hero' ? 'home' : id);
          break;
        }
      }
    }

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    document.querySelectorAll('.nav-route-link').forEach((link) => {
      link.addEventListener('click', () => {
        const target = link.getAttribute('data-nav-target');
        if (target) setActiveNav(target);
        if (mobileDrawer) mobileDrawer.classList.add('hidden');
      });
    });

    if (mobileBtn && mobileDrawer) {
      mobileBtn.addEventListener('click', () => {
        mobileDrawer.classList.toggle('hidden');
      });
    }
  }

  // 4. Live IST Status Indicator
  function updateLiveStatus() {
    const dot = document.getElementById('live-status-dot');
    const text = document.getElementById('live-status-text');
    if (!dot || !text) return;

    try {
      const istString = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
      const hour = new Date(istString).getHours();
      if (hour >= 11 && hour <= 23) {
        dot.className = 'w-2 h-2 rounded-full bg-cilantro animate-pulse';
        text.textContent = 'Open Now · Closes 12:00 AM';
      } else {
        dot.className = 'w-2 h-2 rounded-full bg-marigold';
        text.textContent = 'Opens 11:00 AM Today';
      }
    } catch (e) {
      text.textContent = 'Open · 11:00 AM – 12:00 AM';
    }
  }

  // 5. Render Menu & Category/Veg/Search Filters
  function renderMenu() {
    const grid = document.getElementById('menu-grid');
    if (!grid) return;

    const q = searchQuery.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'All' || item.category === activeCategory;
      const matchesVeg = !vegOnly || item.isVeg;
      const matchesSearch = !q || item.name.toLowerCase().includes(q) || item.desc.toLowerCase().includes(q) || item.category.toLowerCase().includes(q);
      return matchesCategory && matchesVeg && matchesSearch;
    });

    if (!filtered.length) {
      grid.innerHTML = '<div class="col-span-full text-center py-12 text-charcoal font-medium bg-white border-2 border-crimson p-8">No dishes match this filter. Try clearing your search, switching off Veg Only, or selecting All Favorites.</div>';
      return;
    }

    grid.innerHTML = filtered.map((item) => `
      <article class="bg-white border-2 border-crimson shadow-md hover:shadow-xl transition-all duration-300 flex flex-col justify-between group">
        <div>
          <div class="relative aspect-[16/10] overflow-hidden bg-charcoal/10 border-b-2 border-crimson">
            <img
              src="${item.image}"
              onerror="this.onerror=null;this.src='https://placehold.co/600x400/FCE4E6/E62328?text=${encodeURIComponent(item.name)}';"
              alt="${item.name}"
              class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <span class="absolute top-3 left-3 px-2.5 py-1 bg-crimson text-white text-[10px] font-block uppercase tracking-wider">
              ${item.tag}
            </span>
            <span title="${item.isVeg ? 'Vegetarian' : 'Non-Vegetarian'}" class="absolute top-3 right-3 w-5 h-5 bg-white flex items-center justify-center border ${item.isVeg ? 'border-cilantro' : 'border-crimson'}">
              <span class="w-2.5 h-2.5 rounded-full ${item.isVeg ? 'bg-cilantro' : 'bg-crimson'}"></span>
            </span>
          </div>

          <div class="p-5">
            <div class="flex items-start justify-between gap-3">
              <h3 class="font-display text-xl font-bold text-charcoal leading-snug">${item.name}</h3>
              <span class="font-block text-base text-crimson shrink-0">₹${item.price}</span>
            </div>
            <p class="mt-2 text-xs sm:text-sm text-charcoal/75 leading-relaxed">${item.desc}</p>
          </div>
        </div>

        <div class="px-5 pb-5 pt-2 flex items-center justify-between">
          <span class="text-[11px] font-bold uppercase tracking-wider text-charcoal/55">${item.category}</span>
          <button
            type="button"
            data-add-id="${item.id}"
            class="add-to-cart-btn px-4 py-2 bg-crimson hover:bg-charcoal text-white font-block text-[11px] uppercase tracking-wider transition-colors"
          >
            + Add to Bag
          </button>
        </div>
      </article>
    `).join('');

    grid.querySelectorAll('.add-to-cart-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        addToCart(btn.getAttribute('data-add-id'));
      });
    });
  }

  function initMenuFilters() {
    const tabs = document.querySelectorAll('.menu-tab');
    const vegToggle = document.getElementById('veg-only-toggle');
    const searchInput = document.getElementById('menu-search-input');

    tabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        activeCategory = tab.getAttribute('data-category');
        tabs.forEach((t) => {
          t.classList.remove('bg-crimson', 'text-white');
          t.classList.add('bg-white', 'text-crimson');
        });
        tab.classList.add('bg-crimson', 'text-white');
        tab.classList.remove('bg-white', 'text-crimson');
        renderMenu();
      });
    });

    if (vegToggle) {
      vegToggle.addEventListener('change', (e) => {
        vegOnly = Boolean(e.target.checked);
        renderMenu();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value || '';
        renderMenu();
      });
    }
  }

  // 6. Slide-Over Taco Order Bag
  function addToCart(itemId) {
    const product = MENU_ITEMS.find((m) => m.id === itemId);
    if (!product) return;
    const existing = cart.find((c) => c.id === itemId);
    if (existing) {
      existing.qty += 1;
    } else {
      cart.push({ ...product, qty: 1 });
    }
    updateCartUI();
    showToast(`Added "${product.name}" to Taco Bag`);
  }

  function changeCartQty(itemId, delta) {
    const idx = cart.findIndex((c) => c.id === itemId);
    if (idx === -1) return;
    cart[idx].qty += delta;
    if (cart[idx].qty <= 0) cart.splice(idx, 1);
    updateCartUI();
  }

  function updateCartUI() {
    const badge = document.getElementById('cart-badge');
    const list = document.getElementById('cart-items-list');
    const subtotalEl = document.getElementById('cart-subtotal');

    const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
    const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (badge) badge.textContent = String(totalQty);
    if (subtotalEl) subtotalEl.textContent = `₹${subtotal}`;
    if (!list) return;

    if (!cart.length) {
      list.innerHTML = `
        <div class="text-center py-16 px-4">
          <div class="text-4xl mb-3">🌮</div>
          <p class="font-block text-lg text-charcoal uppercase">Your Taco Bag is empty</p>
          <p class="mt-1 text-xs text-charcoal/70">Add your favorite tacos, quesadillas, or thick hot chocolate from the menu.</p>
        </div>
      `;
      return;
    }

    list.innerHTML = cart.map((item) => `
      <div class="bg-white p-4 border-2 border-crimson flex items-center justify-between gap-3">
        <div>
          <h4 class="font-bold text-sm text-charcoal">${item.name}</h4>
          <span class="text-xs font-bold text-crimson">₹${item.price} × ${item.qty} = ₹${item.price * item.qty}</span>
        </div>
        <div class="flex items-center gap-2 bg-blush px-2 py-1 border border-crimson">
          <button type="button" data-qty-id="${item.id}" data-delta="-1" class="cart-qty-btn w-6 h-6 flex items-center justify-center font-bold text-crimson">−</button>
          <span class="text-xs font-bold min-w-[16px] text-center">${item.qty}</span>
          <button type="button" data-qty-id="${item.id}" data-delta="1" class="cart-qty-btn w-6 h-6 flex items-center justify-center font-bold text-crimson">+</button>
        </div>
      </div>
    `).join('');

    list.querySelectorAll('.cart-qty-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        changeCartQty(btn.getAttribute('data-qty-id'), parseInt(btn.getAttribute('data-delta'), 10));
      });
    });
  }

  function initCartDrawer() {
    const openBtn = document.getElementById('open-cart-btn');
    const closeBtn = document.getElementById('close-cart-btn');
    const backdrop = document.getElementById('cart-backdrop');
    const drawer = document.getElementById('cart-drawer');
    const waBtn = document.getElementById('whatsapp-order-btn');

    function openDrawer() {
      if (!backdrop || !drawer) return;
      backdrop.classList.remove('hidden');
      requestAnimationFrame(() => {
        backdrop.classList.remove('opacity-0');
        drawer.classList.remove('translate-x-full');
      });
    }

    function closeDrawer() {
      if (!backdrop || !drawer) return;
      backdrop.classList.add('opacity-0');
      drawer.classList.add('translate-x-full');
      setTimeout(() => backdrop.classList.add('hidden'), 300);
    }

    if (openBtn) openBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    if (waBtn) {
      waBtn.addEventListener('click', () => {
        if (!cart.length) {
          showToast('Please add at least one item to your Taco Bag first.');
          return;
        }
        const lines = cart.map((item) => `• ${item.qty}x ${item.name} (₹${item.price * item.qty})`);
        const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
        const notesInput = document.getElementById('cart-notes');
        const notes = notesInput && notesInput.value.trim() ? `\nNotes: ${notesInput.value.trim()}` : '';
        const message = `Hola Taco Alfresco (Viman Nagar)! I'd like to order:\n\n${lines.join('\n')}${notes}\n\nTotal: ₹${total}`;
        window.open(`https://wa.me/919001699595?text=${encodeURIComponent(message)}`, '_blank', 'noopener');
      });
    }
  }

  // 7. Table Reservation Modal, Copy Address & Contact Form
  window.openBookingModal = function (presetSeating) {
    const modal = document.getElementById('booking-modal');
    const seatingSelect = document.getElementById('book-seating');
    const dateInput = document.getElementById('book-date');
    if (!modal) return;

    if (dateInput && !dateInput.value) {
      dateInput.value = new Date().toISOString().split('T')[0];
    }
    if (presetSeating && seatingSelect) {
      seatingSelect.value = presetSeating;
    }

    modal.classList.remove('hidden');
    modal.classList.add('flex');
  };

  function initFormsAndModals() {
    const openBtn = document.getElementById('open-booking-btn');
    const closeBtn = document.getElementById('close-booking-btn');
    const modal = document.getElementById('booking-modal');
    const bookingForm = document.getElementById('booking-form');
    const contactForm = document.getElementById('contact-form');

    function closeModal() {
      if (!modal) return;
      modal.classList.add('hidden');
      modal.classList.remove('flex');
    }

    if (openBtn) openBtn.addEventListener('click', () => window.openBookingModal());
    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
      });
    }

    if (bookingForm) {
      bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('book-name').value.trim();
        const phone = document.getElementById('book-phone').value.trim();
        const guests = document.getElementById('book-guests').value;
        const date = document.getElementById('book-date').value;
        const time = document.getElementById('book-time').value;
        const seating = document.getElementById('book-seating').value;

        const msg = `Hola Taco Alfresco! I'd like to reserve a table in Viman Nagar:\n• Name: ${name}\n• Phone: ${phone}\n• Guests: ${guests}\n• Date: ${date}\n• Time: ${time}\n• Seating: ${seating}`;
        closeModal();
        showToast(`Table requested for ${name} (${guests}) — opening WhatsApp...`);
        window.open(`https://wa.me/919001699595?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
      });
    }

    const copyBtn = document.getElementById('copy-address-btn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        const addr = 'Taco Alfresco, Lane No.- 6, 1, Anand Vidya Niketan High School Rd, near Ganpati Chowk, Viman Nagar, Pune, Maharashtra 411014';
        const tempInput = document.createElement('textarea');
        tempInput.value = addr;
        tempInput.setAttribute('readonly', '');
        tempInput.style.position = 'absolute';
        tempInput.style.left = '-9999px';
        document.body.appendChild(tempInput);
        tempInput.select();
        try {
          document.execCommand('copy');
          showToast('Viman Nagar address copied to clipboard!');
        } catch (err) {
          showToast('Address: Lane No. 6, Viman Nagar, Pune 411014');
        }
        document.body.removeChild(tempInput);
      });
    }

    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('contact-name').value.trim();
        const topic = document.getElementById('contact-topic').value;
        const message = document.getElementById('contact-message').value.trim();
        const waText = `Hola Taco Alfresco (Viman Nagar)!\n• Name: ${name}\n• Topic: ${topic}\n• Message: ${message}`;
        showToast('Connecting you via WhatsApp...');
        window.open(`https://wa.me/919001699595?text=${encodeURIComponent(waText)}`, '_blank', 'noopener');
        contactForm.reset();
      });
    }
  }

  // 8. Custom Red Chili Pepper Cursor Tracking
  function initChiliCursor() {
    const chiliCursor = document.getElementById('chili-cursor');
    if (!chiliCursor) return;

    const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!isFinePointer) return;

    let visible = false;

    document.addEventListener('mousemove', (e) => {
      if (!visible) {
        chiliCursor.style.opacity = '1';
        visible = true;
      }
      chiliCursor.style.transform = `translate3d(${e.clientX - 2}px, ${e.clientY - 3}px, 0)`;

      const interactive = e.target && e.target.closest('a, button, input, select, textarea, label, [role="button"], .menu-tab');
      chiliCursor.classList.toggle('is-hovering', Boolean(interactive));
    }, { passive: true });

    document.addEventListener('mousedown', () => chiliCursor.classList.add('is-clicking'));
    document.addEventListener('mouseup', () => chiliCursor.classList.remove('is-clicking'));
    document.documentElement.addEventListener('mouseleave', () => {
      chiliCursor.style.opacity = '0';
      visible = false;
    });
  }

  // 9. Scroll Reveal Observer
  function initScrollReveals() {
    const elements = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      elements.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });
    elements.forEach((el) => observer.observe(el));
  }

  document.addEventListener('DOMContentLoaded', () => {
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    initHeroSlider();
    initCookingFilmstrip();
    initNavbar();
    updateLiveStatus();
    initMenuFilters();
    renderMenu();
    updateCartUI();
    initCartDrawer();
    initFormsAndModals();
    initChiliCursor();
    initScrollReveals();
  });
})();
