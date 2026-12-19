// Everything the site shows (menu, chefs, offers, FAQs...) lives in this object.
// To change the content, edit it here.
const BAKERY_JSON_DATA = {
    heroSlides: [
        {
            badge: "Signature Patisserie • Clifton Block 4",
            subtitle: "Handcrafted Luxury",
            title: "Velvet Belgian Truffle Cakes",
            tagline: "Baked fresh at dawn with 70% dark couverture",
            description: "Indulge in multi-layered dark chocolate sponge, silky ganache, and edible 24k gold leaf crafted for unforgettable celebrations.",
            ctaText: "Explore Cakes",
            ctaLink: "#products",
            image: "assets/images/products/belgian-chocolate-truffle-cake.jpg",
            floatLabel: "70% Single-Origin Belgian Cocoa"
        },
        {
            badge: "Morning Viennoiserie • 5:00 AM Batch",
            subtitle: "27-Layer Flaky Perfection",
            title: "French Cultured Butter Croissants",
            tagline: "Crisp golden honeycomb crust, cloud-soft crumb",
            description: "Laminated over three days with imported Normandy butter and baked every morning for our Clifton cafe and delivery guests.",
            ctaText: "Order Viennoiserie",
            ctaLink: "#products",
            image: "assets/images/products/french-butter-croissant.jpg",
            floatLabel: "Fresh Out of Stone Deck Ovens"
        },
        {
            badge: "Artisan Cookies & Macarons",
            subtitle: "Parisian Elegance",
            title: "Pistachio & Rosewater Macaron Box",
            tagline: "Delicate almond shells with velvety ganache",
            description: "Hand-piped French macarons infused with Iranian green pistachios, Damascus rosewater, salted caramel, and Madagascar vanilla.",
            ctaText: "Customize a Gift Box",
            ctaLink: "#cake-builder",
            image: "assets/images/products/pistachio-cream-tartlet.jpg",
            floatLabel: "Luxury Gift Packaging Included"
        }
    ],
    categories: [
        { id: "Cakes", name: "Artisan Cakes", count: "14 Varieties", image: "assets/images/products/celebration-cake.jpg" },
        { id: "Pastries", name: "French Pastries", count: "12 Varieties", image: "assets/images/products/cinnamon-swirl-roll.jpg" },
        { id: "Cookies", name: "Gourmet Cookies", count: "10 Varieties", image: "assets/images/products/chunky-dark-chocolate-cookie.jpg" },
        { id: "Pies", name: "Tarts & Pies", count: "8 Varieties", image: "assets/images/products/spiced-orchard-apple-pie.jpg" }
    ],
    products: [
        {
            id: 101,
            name: "Royal Belgian Truffle Cake",
            category: "Cakes",
            price: 3800,
            image: "assets/images/products/belgian-chocolate-truffle-cake.jpg",
            description: "Three tiers of moist dark cocoa sponge layered with whipped 70% Belgian chocolate ganache.",
            specs: "2 lbs • Serves 8-10 • Contains Dairy, Gluten, Eggs"
        },
        {
            id: 102,
            name: "Classic Almond Butter Croissant",
            category: "Pastries",
            price: 680,
            image: "assets/images/products/almond-croissant.jpg",
            description: "Flaky laminated French pastry filled with toasted almond frangipane and dusted with icing sugar.",
            specs: "140g • Baked Fresh Hourly • Contains Almonds, Dairy, Gluten"
        },
        {
            id: 103,
            name: "Sea Salt Dark Choco Chunk Cookie",
            category: "Cookies",
            price: 550,
            image: "assets/images/products/sea-salt-chocolate-cookie.jpg",
            description: "Crisp golden edges with a gooey molten chocolate center topped with Maldon sea salt flakes.",
            specs: "Box of 2 • Browned Butter • Contains Dairy, Gluten"
        },
        {
            id: 104,
            name: "Caramelized Pecan & Bourbon Tart",
            category: "Pies",
            price: 2450,
            image: "assets/images/products/pecan-pie.jpg",
            description: "Buttery shortcrust pastry filled with roasted Georgia pecans and silky salted caramel custard.",
            specs: "8-Inch Whole Tart • Serves 6-8 • Contains Tree Nuts, Dairy"
        },
        {
            id: 105,
            name: "Madagascar Vanilla Berry Gateau",
            category: "Cakes",
            price: 4200,
            image: "assets/images/products/wild-berry-cream-layer-cake.jpg",
            description: "Light chiffon sponge layered with vanilla bean mascarpone cream and fresh seasonal strawberries.",
            specs: "2.2 lbs • Serves 10 • Contains Dairy, Eggs, Gluten"
        },
        {
            id: 106,
            name: "Parisian Raspberry Mille-Feuille",
            category: "Pastries",
            price: 890,
            image: "assets/images/products/chocolate-eclair.jpg",
            description: "Caramelized puff pastry layers alternating with vanilla diplomat cream and tart raspberries.",
            specs: "160g • Chilled Patisserie • Contains Dairy, Gluten"
        },
        {
            id: 107,
            name: "Assorted French Macaron Gift Box",
            category: "Cookies",
            price: 2200,
            image: "assets/images/products/vanilla-bean-celebration-cupcake.jpg",
            description: "Twelve handcrafted macarons in Pistachio, Rose, Salted Caramel, Espresso, and Dark Ganache.",
            specs: "12 Pieces • Gluten-Free Almond Flour • Contains Nuts, Dairy"
        },
        {
            id: 108,
            name: "Sicilian Lemon Meringue Pie",
            category: "Pies",
            price: 2600,
            image: "assets/images/products/lemon-meringue-pie.jpg",
            description: "Zesty Sicilian lemon curd nestled in crisp pâte sucrée and crowned with torched Swiss meringue.",
            specs: "8-Inch Pie • Serves 6-8 • Contains Eggs, Dairy, Gluten"
        }
    ],
    cakeBuilder: {
        flavors: [
            { name: "Belgian Dark Truffle", price: 3200, img: "assets/images/products/belgian-chocolate-truffle-cake.jpg" },
            { name: "Red Velvet Mascarpone", price: 3400, img: "assets/images/products/red-velvet-layer-cake.jpg" },
            { name: "Madagascar Vanilla Berry", price: 3100, img: "assets/images/products/wild-berry-cream-layer-cake.jpg" },
            { name: "Lotus Biscoff Caramel", price: 3500, img: "assets/images/products/dark-chocolate-celebration-cake.jpg" }
        ],
        weights: [
            { label: "2 Pounds", multiplier: 1 },
            { label: "3 Pounds", multiplier: 1.45 },
            { label: "4 Pounds", multiplier: 1.9 }
        ],
        toppings: [
            { label: "24K Gold Leaf & Berries", extra: 600 },
            { label: "Ferrero & Ganache Drip", extra: 500 },
            { label: "Fresh Edible Roses", extra: 450 }
        ]
    },
    chefs: [
        {
            name: "Chef Bella Rossi",
            role: "Executive Pastry Chef (Milan)",
            bio: "15 years specializing in artisanal laminated doughs, Italian tiramisu entremets, and chocolate sculpture.",
            image: "assets/images/chefs/chef-pierre-herme.webp"
        },
        {
            name: "Chef Lucas Moreau",
            role: "Head Viennoiserie & Boulanger (Lyon)",
            bio: "Trained in Lyon, France; master of wild-yeast sourdough fermentation and 27-layer cultured butter croissants.",
            image: "assets/images/chefs/chef-dominique-ansel.jpg"
        },
        {
            name: "Chef Kenji Takahashi",
            role: "Bespoke Cake Architect (Tokyo)",
            bio: "Renowned for delicate chiffon sponge precision, botanical sugar florals, and minimalist luxury wedding tiers.",
            image: "assets/images/chefs/chef-cedric-grolet.jpg"
        }
    ],
    merchandise: [
        { id: 201, name: "Signature Gold-Rim Espresso Mug", price: 1450, image: "assets/images/products/ceramic-mug.jpg" },
        { id: 202, name: "Artisan Linen Baker's Apron", price: 2200, image: "assets/images/products/canvas-tote-bag.jpg" },
        { id: 203, name: "Clifton Blend Arabica Beans (250g)", price: 1850, image: "assets/images/products/handcrafted-latte-art.jpg" },
        { id: 204, name: "Brass Pastry Server & Cake Knife", price: 2900, image: "assets/images/products/serving-tray.jpg" }
    ],
    offers: [
        {
            id: 301,
            title: "Royal High-Tea Platter for Two",
            badge: "SAVE 20%",
            description: "Includes 4 mini pastries, 2 warm scones with clotted cream, savory croissants, and a pot of single-estate tea.",
            price: 2990,
            image: "assets/images/products/carrot-walnut-cake.jpg"
        },
        {
            id: 302,
            title: "Weekend Family Celebration Bundle",
            badge: "BESTSELLER",
            description: "1 Royal Belgian Truffle Cake (2 lbs) + Box of 6 Assorted Gourmet Cookies + 4 Fresh Croissants.",
            price: 5400,
            image: "assets/images/products/celebration-cake.jpg"
        }
    ],
    gallery: [
        { title: "24K Gold Chocolate Entremet", image: "assets/images/products/dark-chocolate-celebration-cake.jpg" },
        { title: "Morning Croissant Lamination", image: "assets/images/products/french-butter-croissant.jpg" },
        { title: "Parisian Macaron Tower", image: "assets/images/products/vanilla-bean-celebration-cupcake.jpg" },
        { title: "Fresh Berry Chantilly Gateau", image: "assets/images/products/wild-berry-cream-layer-cake.jpg" },
        { title: "Artisan Sourdough Boules", image: "assets/images/products/fresh-bakery-counter.jpg" },
        { title: "Caramel Pecan Tartlets", image: "assets/images/products/sticky-pecan-roll.jpg" },
        { title: "Evening at the Cafe Bar", image: "assets/images/products/cafe-glass.jpg" },
        { title: "Chocolate Ganache Cupcakes", image: "assets/images/products/chocolate-ganache-cupcake.jpg" },
        { title: "Double Chocolate Fudge Brownie", image: "assets/images/products/double-chocolate-fudge-brownie.jpg" },
        { title: "Iced Cinnamon Rolls", image: "assets/images/products/iced-cinnamon-roll.jpg" },
        { title: "Oatmeal Raisin Cookie Stack", image: "assets/images/products/oatmeal-raisin-cookie.jpg" },
        { title: "Red Velvet Cupcake", image: "assets/images/products/red-velvet-cupcake.jpg" },
        { title: "Walnut Fudge Brownie", image: "assets/images/products/walnut-fudge-brownie.jpg" },
        { title: "Fresh Bakery Display", image: "assets/images/products/artisan-bakery-kitchen.jpg" },
        { title: "Torched Lemon Meringue Pie", image: "assets/images/products/lemon-meringue-pie.jpg" }
    ],
    faqs: [
        { q: "Do you offer same-day cake delivery in Karachi?", a: "Yes! All signature cakes and pastries ordered before 7:00 PM are delivered chilled across Clifton, DHA, PECHS, and Gulshan within 90 minutes." },
        { q: "How far in advance should I order a custom cake?", a: "Standard custom cakes from our Cake Studio require 24 hours notice. Multi-tier wedding cakes require 5–7 days." },
        { q: "Are your baked goods made with 100% pure butter?", a: "Absolutely. We strictly use 100% pure cultured dairy butter and never use margarine or hydrogenated shortenings." }
    ],
    initialReviews: [
        { name: "Zara Ahmed", rating: 5, text: "The Royal Belgian Truffle Cake is unmatched in Karachi. Moist, rich, and not overly sweet!" },
        { name: "Bilal Siddiqui", rating: 5, text: "Their almond croissants at 8 AM with an espresso feel straight out of Paris." }
    ]
};

// Page behaviour
$(document).ready(function() {
    // Escape text before it goes into HTML, so nothing typed by a visitor can run as code.
    function esc(value) {
        return String(value).replace(/[&<>"']/g, function(c) {
            return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
        });
    }

    // localStorage can be blocked (private mode, strict settings), so wrap it.
    const store = {
        get: function(key) { try { return window.localStorage.getItem(key); } catch (e) { return null; } },
        set: function(key, value) { try { window.localStorage.setItem(key, value); } catch (e) {} },
        remove: function(key) { try { window.localStorage.removeItem(key); } catch (e) {} }
    };

    const PROMO_CODE = "ROYAL15";
    const PROMO_RATE = 0.15;

    let currentUser = null;
    try { currentUser = JSON.parse(store.get("bakerzMemberUser") || "null"); } catch (e) { currentUser = null; }
    if (!currentUser || typeof currentUser.name !== "string" || typeof currentUser.email !== "string") currentUser = null;

    // The bag survives a page refresh.
    let cart = [];
    try {
        const saved = JSON.parse(store.get("bakerzCart") || "[]");
        if (Array.isArray(saved)) {
            cart = saved.filter(function(i) { return i && typeof i.name === "string" && Number(i.price) >= 0 && Number(i.qty) > 0; })
                        .map(function(i) { return { name: i.name, price: Number(i.price), qty: Math.floor(Number(i.qty)) }; });
        }
    } catch (e) { cart = []; }
    let promoApplied = false;
    let selectedStar = 5;

    let builderState = {
        flavorIndex: 0,
        weightIndex: 0,
        toppingIndex: 0
    };

    // loading screen
    $("#loaderBarFill").css("width", "100%");
    setTimeout(function() {
        $("#pagePreloader").addClass("loaded");
        $("body").removeClass("is-loading");
        triggerScrollReveal();
    }, 650);

    // clock and visitor counter
    function updateClock() {
        const now = new Date();
        $("#topbarClock").text(now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', timeZone: "Asia/Karachi" }));
    }
    updateClock();
    setInterval(updateClock, 1000);

    setInterval(function() {
        const base = 1475 + Math.floor(Math.random() * 25);
        const formatted = base.toLocaleString();
        $("#visitorCount, #sidebarVisitorCount").text(formatted);
    }, 6000);

    // left sidebar
    function openLeftSidebar() {
        $("#leftSidebar, #sidebarBackdrop").addClass("open");
    }
    function closeLeftSidebar() {
        $("#leftSidebar, #sidebarBackdrop").removeClass("open");
    }

    $("#openSidebarBtn").on("click", openLeftSidebar);
    $("#closeSidebarBtn, #sidebarBackdrop").on("click", closeLeftSidebar);

    $(document).on("click", ".sidebar-nav-trigger", function() {
        closeLeftSidebar();
        showMainBakerySite();
    });

    $("#sidebarSearchBtn").on("click", function() {
        const q = $("#sidebarSearchInput").val().trim();
        closeLeftSidebar();
        showMainBakerySite();
        $("#filterSearch").val(q).trigger("input");
        $("html, body").animate({ scrollTop: $("#products").offset().top - 64 }, 450);
    });

    // switching between the site and the login page
    function showLoginPortal() {
        closeLeftSidebar();
        $("#mainBakerySite").hide();
        $("#loginPageSection").fadeIn(250);
        window.scrollTo({ top: 0, behavior: "smooth" });
        syncAuthUI();
    }

    function showMainBakerySite() {
        $("#loginPageSection").hide();
        $("#mainBakerySite").fadeIn(250);
        updateNavSliderPill();
    }

    // Any in-page link (navbar, dock, buttons, footer) leaves the login view first.
    $(document).on("click", 'a[href^="#"]', function() {
        if ($("#loginPageSection").is(":visible")) showMainBakerySite();
    });

    $(document).on("click", ".open-login-view", function(e) {
        e.preventDefault();
        showLoginPortal();
    });

    $("#backToBakeryBtn, #continueShoppingBtn, #brandHomeLink").on("click", function() {
        showMainBakerySite();
    });

    // switch between the sign in and register tabs
    $(".auth-tab-btn").on("click", function() {
        $(".auth-tab-btn").removeClass("active");
        $(this).addClass("active");
        const target = $(this).data("auth-tab");
        $("#loginFormPane, #registerFormPane").addClass("d-none");
        $("#" + target).removeClass("d-none");
    });

    // show / hide password
    $("#toggleLoginPass").on("click", function() {
        const $input = $("#loginPassword");
        const isPass = $input.attr("type") === "password";
        $input.attr("type", isPass ? "text" : "password");
        $(this).find("i").toggleClass("bi-eye bi-eye-slash");
    });

    // fill in demo login details
    $("#demoFillLoginBtn").on("click", function() {
        $("#loginEmail").val("vip.member@bakerzbite.pk");
        $("#loginPassword").val("Bakerz2026");
    });

    // sign in
    $("#memberLoginForm").on("submit", function(e) {
        e.preventDefault();
        const email = $("#loginEmail").val().trim();
        const namePart = email.split("@")[0].replace(/[._]/g, " ");
        const formattedName = namePart.replace(/\b\w/g, l => l.toUpperCase());

        currentUser = { name: formattedName, email: email };
        if ($("#rememberMe").is(":checked")) store.set("bakerzMemberUser", JSON.stringify(currentUser));
        syncAuthUI();
    });

    // create account
    $("#memberRegisterForm").on("submit", function(e) {
        e.preventDefault();
        const name = $("#regName").val().trim();
        const email = $("#regEmail").val().trim();

        currentUser = { name: name, email: email };
        store.set("bakerzMemberUser", JSON.stringify(currentUser));
        syncAuthUI();
    });

    // sign out
    $("#logoutMemberBtn").on("click", function() {
        currentUser = null;
        promoApplied = false;
        store.remove("bakerzMemberUser");
        syncAuthUI();
        renderCart();
    });

    function syncAuthUI() {
        if (currentUser) {
            $("#headerLoginBtn").addClass("logged-in");
            $("#headerLoginLabel").text(currentUser.name.split(" ")[0]);
            $("#sidebarAuthBadge").text("VIP Member");
            $("#sidebarUserGreeting").text("Signed in as " + currentUser.name);
            $("#sidebarLoginBtnText").text("Manage Member Account");

            $("#guestAuthForms").addClass("d-none");
            $("#loggedInDashboard").removeClass("d-none");
            $("#dashboardUserName").text("Welcome, " + currentUser.name + "!");
            $("#dashboardUserEmail").text(currentUser.email);
        } else {
            $("#headerLoginBtn").removeClass("logged-in");
            $("#headerLoginLabel").text("Login");
            $("#sidebarAuthBadge").text("Guest");
            $("#sidebarUserGreeting").text("Sign in to save orders, custom cakes & rewards.");
            $("#sidebarLoginBtnText").text("Open Login / Sign Up Page");

            $("#loggedInDashboard").addClass("d-none");
            $("#guestAuthForms").removeClass("d-none");
        }
    }
    syncAuthUI();

    // hero slider
    function renderHeroFromJSON() {
        let indicatorsHtml = "";
        let slidesHtml = "";

        $.each(BAKERY_JSON_DATA.heroSlides, function(i, slide) {
            const activeClass = i === 0 ? "active" : "";
            indicatorsHtml += `<button type="button" data-bs-target="#heroSlider" data-bs-slide-to="${i}" class="${activeClass}"></button>`;
            slidesHtml += `
                <div class="carousel-item ${activeClass}">
                    <div class="hero-slide">
                        <div class="container">
                            <div class="row align-items-center">
                                <div class="col-lg-6 hero-content">
                                    <span class="hero-badge"><i class="bi bi-stars"></i> ${slide.badge}</span>
                                    <h2>${slide.subtitle}</h2>
                                    <h1>${slide.title}</h1>
                                    <div class="script-tagline">${slide.tagline}</div>
                                    <p>${slide.description}</p>
                                    <div class="d-flex flex-wrap gap-3">
                                        <a href="${slide.ctaLink}" class="main-btn"><i class="bi bi-cake2-fill"></i> ${slide.ctaText}</a>
                                        <a href="#reserve" class="outline-gold-btn"><i class="bi bi-calendar-heart"></i> Book High-Tea</a>
                                    </div>
                                </div>
                                <div class="col-lg-6">
                                    <div class="hero-frame-wrap">
                                        <div class="hero-img-box">
                                            <img src="${slide.image}" alt="${slide.title}">
                                            <div class="hero-float-badge">
                                                <i class="bi bi-patch-check-fill"></i>
                                                <span>${slide.floatLabel}</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });

        $("#heroIndicators").html(indicatorsHtml);
        $("#heroSlidesContainer").html(slidesHtml);

        // Autoplay every 3 seconds, unless the visitor's device asks for reduced motion.
        if (typeof bootstrap !== "undefined") {
            const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            bootstrap.Carousel.getOrCreateInstance(document.getElementById("heroSlider"), {
                interval: 3000,
                pause: false,
                ride: reduceMotion ? false : "carousel"
            });
        }
    }

    // category cards
    function renderCategoriesFromJSON() {
        let catHtml = "";
        let selectOptions = `<option value="All">All Categories</option>`;

        $.each(BAKERY_JSON_DATA.categories, function(_, cat) {
            selectOptions += `<option value="${cat.id}">${cat.name}</option>`;
            catHtml += `
                <div class="col-6 col-md-3 reveal">
                    <div class="category-card">
                        <div class="img-wrap">
                            <img src="${cat.image}" alt="${cat.name}">
                        </div>
                        <h5>${cat.name}</h5>
                        <p class="small text-muted mb-2">${cat.count}</p>
                        <button type="button" class="dark-btn quick-cat-filter" data-cat="${cat.id}">
                            Browse ${cat.id}
                        </button>
                    </div>
                </div>
            `;
        });

        $("#categoriesGrid").html(catHtml);
        $("#filterCategory").html(selectOptions);
    }

    $(document).on("click", ".quick-cat-filter", function() {
        const chosenCat = $(this).data("cat");
        $("#filterCategory").val(chosenCat);
        filterAndRenderProducts();
        $("html, body").animate({ scrollTop: $("#products").offset().top - 64 }, 450);
    });

    // menu: draw the cards and apply the filters
    function filterAndRenderProducts() {
        const cat = $("#filterCategory").val();
        const maxPrice = parseInt($("#filterPrice").val(), 10);
        const sort = $("#filterSort").val();
        const keyword = $("#filterSearch").val().toLowerCase().trim();

        $("#priceVal").text("PKR " + maxPrice.toLocaleString());

        let filtered = BAKERY_JSON_DATA.products.filter(function(item) {
            const matchCat = (cat === "All" || item.category === cat);
            const matchPrice = item.price <= maxPrice;
            const matchKey = !keyword || item.name.toLowerCase().includes(keyword) || item.description.toLowerCase().includes(keyword);
            return matchCat && matchPrice && matchKey;
        });

        if (sort === "low") filtered.sort((a, b) => a.price - b.price);
        if (sort === "high") filtered.sort((a, b) => b.price - a.price);
        if (sort === "name") filtered.sort((a, b) => a.name.localeCompare(b.name));

        $("#productResultCount").text(`Showing ${filtered.length} of ${BAKERY_JSON_DATA.products.length} handcrafted items`);

        if (filtered.length === 0) {
            $("#productsGrid").html(`
                <div class="col-12">
                    <div class="p-5 text-center bg-white rounded-4 border">
                        <i class="bi bi-search fs-1 text-warning"></i>
                        <h5 class="mt-2">No matching treats found</h5>
                        <p class="small text-muted">Try adjusting your price slider or clearing your search keyword.</p>
                    </div>
                </div>
            `);
            return;
        }

        let html = "";
        $.each(filtered, function(_, p) {
            html += `
                <div class="col-sm-6 col-xl-4">
                    <div class="product-card">
                        <div class="product-img-wrap open-spec-modal" data-id="${p.id}">
                            <span class="category-pill">${p.category}</span>
                            <img src="${p.image}" alt="${p.name}">
                        </div>
                        <div class="product-info">
                            <h5 class="open-spec-modal" data-id="${p.id}">${p.name}</h5>
                            <p class="small text-muted mb-2">${p.description}</p>
                            <div class="d-flex justify-content-between align-items-center mb-3">
                                <span class="price">PKR ${p.price.toLocaleString()}</span>
                                <button type="button" class="btn btn-sm btn-outline-secondary rounded-pill open-spec-modal" data-id="${p.id}">Specs</button>
                            </div>
                            <button type="button" class="product-btn add-to-cart-btn" data-name="${esc(p.name)}" data-price="${p.price}">
                                <i class="bi bi-bag-plus me-1"></i> Add to Cart
                            </button>
                        </div>
                    </div>
                </div>
            `;
        });

        $("#productsGrid").html(html);
    }

    $("#filterCategory, #filterSort").on("change", filterAndRenderProducts);
    $("#filterPrice, #filterSearch").on("input", filterAndRenderProducts);

    $("#resetFiltersBtn").on("click", function() {
        $("#filterCategory").val("All");
        $("#filterPrice").val($("#filterPrice").attr("max"));
        $("#filterSort").val("default");
        $("#filterSearch").val("");
        filterAndRenderProducts();
    });

    // search box in the header
    $("#headerSearchForm").on("submit", function(e) {
        e.preventDefault();
        const query = $("#headerSearchInput").val().trim();
        showMainBakerySite();
        $("#filterSearch").val(query);
        filterAndRenderProducts();
        $("html, body").animate({ scrollTop: $("#products").offset().top - 64 }, 450);
    });

    // product details popup
    $(document).on("click", ".open-spec-modal", function() {
        const id = $(this).data("id");
        const prod = BAKERY_JSON_DATA.products.find(x => x.id === id);
        if (!prod) return;

        $("#modalProdTitle").text(prod.name);
        $("#modalProdImg").attr({"src": prod.image, "alt": prod.name});
        $("#modalProdCat").text(prod.category);
        $("#modalProdPrice").text("PKR " + prod.price.toLocaleString());
        $("#modalProdDesc").text(prod.description);
        $("#modalProdSpecs").text(prod.specs);
        $("#modalAddCartBtn").data("name", prod.name).data("price", prod.price);

        bootstrap.Modal.getOrCreateInstance(document.getElementById("productModal")).show();
    });

    $("#modalAddCartBtn").on("click", function() {
        addToCart($(this).data("name"), $(this).data("price"));
        bootstrap.Modal.getOrCreateInstance(document.getElementById("productModal")).hide();
    });

    // custom cake builder
    function initCakeBuilder() {
        const cb = BAKERY_JSON_DATA.cakeBuilder;
        let fHtml = "", wHtml = "", tHtml = "";

        $.each(cb.flavors, function(i, f) {
            fHtml += `<button type="button" class="option-pill builder-opt ${i===0?'selected':''}" data-type="flavor" data-idx="${i}">${f.name}</button>`;
        });
        $.each(cb.weights, function(i, w) {
            wHtml += `<button type="button" class="option-pill builder-opt ${i===0?'selected':''}" data-type="weight" data-idx="${i}">${w.label}</button>`;
        });
        $.each(cb.toppings, function(i, t) {
            tHtml += `<button type="button" class="option-pill builder-opt ${i===0?'selected':''}" data-type="topping" data-idx="${i}">${t.label} (+PKR ${t.extra})</button>`;
        });

        $("#builderFlavors").html(fHtml);
        $("#builderWeights").html(wHtml);
        $("#builderToppings").html(tHtml);
        updateCakeBuilderPrice();
    }

    function updateCakeBuilderPrice() {
        const cb = BAKERY_JSON_DATA.cakeBuilder;
        const flavor = cb.flavors[builderState.flavorIndex];
        const weight = cb.weights[builderState.weightIndex];
        const topping = cb.toppings[builderState.toppingIndex];

        const total = Math.round(flavor.price * weight.multiplier + topping.extra);
        $("#builderCakeImg").attr("src", flavor.img);
        $("#builderWeightTag").text(weight.label);
        $("#builderTotalPrice").text("PKR " + total.toLocaleString());
        $("#addCustomCakeBtn").data("total", total);
    }

    $(document).on("click", ".builder-opt", function() {
        const type = $(this).data("type");
        const idx = $(this).data("idx");
        $(this).siblings().removeClass("selected");
        $(this).addClass("selected");

        if (type === "flavor") builderState.flavorIndex = idx;
        if (type === "weight") builderState.weightIndex = idx;
        if (type === "topping") builderState.toppingIndex = idx;
        updateCakeBuilderPrice();
    });

    $("#addCustomCakeBtn").on("click", function() {
        const cb = BAKERY_JSON_DATA.cakeBuilder;
        const flavor = cb.flavors[builderState.flavorIndex].name;
        const weight = cb.weights[builderState.weightIndex].label;
        const msg = $("#cakeMessageInput").val().trim();
        const total = $(this).data("total");
        const label = `Custom Cake: ${flavor} (${weight})${msg ? ' - "' + msg + '"' : ''}`;
        addToCart(label, total);
    });

    // chefs, merch, offers, gallery, FAQs and reviews
    function renderSecondaryJSONSections() {
        // chefs
        let chefsHtml = "";
        $.each(BAKERY_JSON_DATA.chefs, function(_, c) {
            chefsHtml += `
                <div class="col-md-4 reveal">
                    <div class="chef-card">
                        <div class="chef-img-wrap">
                            <img src="${c.image}" alt="${c.name}">
                        </div>
                        <div class="p-4">
                            <h5>${c.name}</h5>
                            <span class="badge bg-warning text-dark mb-2">${c.role}</span>
                            <p class="small text-muted mb-0">${c.bio}</p>
                        </div>
                    </div>
                </div>
            `;
        });
        $("#chefsGrid").html(chefsHtml);

        // merchandise
        let merchHtml = "";
        $.each(BAKERY_JSON_DATA.merchandise, function(_, m) {
            merchHtml += `
                <div class="col-6 col-md-3 reveal">
                    <div class="merch-card d-flex flex-column">
                        <div class="merch-img-wrap mb-3">
                            <img src="${m.image}" alt="${m.name}">
                        </div>
                        <h6 class="fw-bold mb-1">${m.name}</h6>
                        <div class="price mb-2">PKR ${m.price.toLocaleString()}</div>
                        <button type="button" class="product-btn add-to-cart-btn mt-auto" data-name="${esc(m.name)}" data-price="${m.price}">
                            Add Gift Item
                        </button>
                    </div>
                </div>
            `;
        });
        $("#merchGrid").html(merchHtml);

        // offers
        let offerHtml = "";
        $.each(BAKERY_JSON_DATA.offers, function(_, o) {
            offerHtml += `
                <div class="col-md-6 reveal">
                    <div class="offer-card">
                        <div class="offer-img-wrap position-relative">
                            <span class="category-pill bg-danger text-white">${o.badge}</span>
                            <img src="${o.image}" alt="${o.title}">
                        </div>
                        <div class="offer-content">
                            <h5>${o.title}</h5>
                            <p class="small text-muted">${o.description}</p>
                            <div class="d-flex justify-content-between align-items-center mt-auto pt-2">
                                <span class="price">PKR ${o.price.toLocaleString()}</span>
                                <button type="button" class="main-btn add-to-cart-btn" data-name="${esc(o.title)}" data-price="${o.price}">
                                    Claim Offer
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            `;
        });
        $("#offersGrid").html(offerHtml);

        // gallery
        let galHtml = "";
        $.each(BAKERY_JSON_DATA.gallery, function(_, g) {
            galHtml += `
                <div class="col-6 col-md-4 reveal">
                    <div class="gallery-wrap open-gallery-modal" data-title="${esc(g.title)}" data-img="${esc(g.image)}">
                        <img src="${g.image}" alt="${g.title}" class="gallery-img">
                    </div>
                </div>
            `;
        });
        $("#galleryGrid").html(galHtml);

        // FAQ accordion
        let faqHtml = "";
        $.each(BAKERY_JSON_DATA.faqs, function(i, f) {
            faqHtml += `
                <div class="accordion-item">
                    <h2 class="accordion-header">
                        <button class="accordion-button ${i!==0?'collapsed':''}" type="button" data-bs-toggle="collapse" data-bs-target="#faqCollapse${i}">
                            ${f.q}
                        </button>
                    </h2>
                    <div id="faqCollapse${i}" class="accordion-collapse collapse ${i===0?'show':''}" data-bs-parent="#faqAccordion">
                        <div class="accordion-body small">${f.a}</div>
                    </div>
                </div>
            `;
        });
        $("#faqAccordion").html(faqHtml);

        // reviews
        renderReviews();
    }

    $(document).on("click", ".open-gallery-modal", function() {
        $("#galleryModalTitle").text($(this).data("title"));
        $("#galleryModalImg").attr({"src": $(this).data("img"), "alt": $(this).attr("alt") || $(this).find("img").attr("alt") || "Bakerz Bite gallery photo"});
        bootstrap.Modal.getOrCreateInstance(document.getElementById("galleryModal")).show();
    });

    // shopping bag
    function addToCart(name, price) {
        const existing = cart.find(item => item.name === name);
        if (existing) {
            existing.qty += 1;
        } else {
            cart.push({ name: name, price: Number(price), qty: 1 });
        }
        renderCart();
    }

    function renderCart() {
        let totalQty = 0;
        let subtotal = 0;
        let html = "";

        if (cart.length === 0) {
            html = `<p class="text-center text-muted py-4 mb-0">Your shopping bag is currently empty. Add some freshly baked delights!</p>`;
        } else {
            $.each(cart, function(idx, item) {
                totalQty += item.qty;
                subtotal += item.price * item.qty;
                html += `
                    <div class="cart-item d-flex justify-content-between align-items-center gap-2">
                        <div>
                            <strong class="d-block">${esc(item.name)}</strong>
                            <small class="text-muted">PKR ${item.price.toLocaleString()} × ${item.qty}</small>
                        </div>
                        <div class="d-flex align-items-center gap-2">
                            <button type="button" class="btn btn-sm btn-outline-dark cart-qty-btn" data-idx="${idx}" data-delta="-1" aria-label="One less ${esc(item.name)}">-</button>
                            <span class="fw-bold">${item.qty}</span>
                            <button type="button" class="btn btn-sm btn-outline-dark cart-qty-btn" data-idx="${idx}" data-delta="1" aria-label="One more ${esc(item.name)}">+</button>
                            <button type="button" class="btn btn-sm btn-outline-danger cart-remove-btn" data-idx="${idx}" aria-label="Remove ${esc(item.name)}"><i class="bi bi-trash"></i></button>
                        </div>
                    </div>
                `;
            });
        }

        // The member code only counts while someone is signed in and the bag has items.
        if (!currentUser || cart.length === 0) promoApplied = false;
        const discount = promoApplied ? Math.round(subtotal * PROMO_RATE) : 0;
        const total = subtotal - discount;

        $("#cartCount").text(totalQty);
        $("#cartItemsContainer").html(html);
        $("#cartDiscountRow").toggleClass("d-none", !promoApplied);
        $("#cartDiscountAmount").text("- PKR " + discount.toLocaleString());
        $("#cartTotalAmount").text("PKR " + total.toLocaleString());
        store.set("bakerzCart", JSON.stringify(cart));
        return total;
    }

    $("#applyPromoBtn").on("click", function() {
        const code = $("#promoInput").val().trim().toUpperCase();
        const $msg = $("#promoStatus").removeClass("text-success text-danger");
        if (!code) { $msg.addClass("text-danger").text("Type a promo code first."); return; }
        if (code !== PROMO_CODE) { $msg.addClass("text-danger").text("That code isn't valid."); return; }
        if (!currentUser) { $msg.addClass("text-danger").text("Sign in to a member account to use " + PROMO_CODE + "."); return; }
        if (cart.length === 0) { $msg.addClass("text-danger").text("Add something to your bag first."); return; }
        promoApplied = true;
        renderCart();
        $msg.addClass("text-success").text("Code applied: 15% off your order.");
    });

    $(document).on("click", ".add-to-cart-btn", function() {
        addToCart($(this).data("name"), $(this).data("price"));
        const $btn = $(this);
        if ($btn.data("flashing")) return; // a quick second click must not overwrite the saved label
        $btn.data("flashing", true);
        const orig = $btn.html();
        $btn.html('<i class="bi bi-check2"></i> Added!').addClass("bg-success text-white");
        setTimeout(function() {
            $btn.html(orig).removeClass("bg-success text-white").data("flashing", false);
        }, 900);
    });

    $(document).on("click", ".cart-qty-btn", function() {
        const idx = $(this).data("idx");
        const delta = $(this).data("delta");
        cart[idx].qty += delta;
        if (cart[idx].qty <= 0) cart.splice(idx, 1);
        renderCart();
    });

    $(document).on("click", ".cart-remove-btn", function() {
        cart.splice($(this).data("idx"), 1);
        renderCart();
    });

    $("#checkoutBtn").on("click", function() {
        if (cart.length === 0) { alert("Your cart is empty!"); return; }
        $("#checkoutTotal").text("PKR " + renderCart().toLocaleString());
        if (currentUser && currentUser.name) $("#checkoutName").val(currentUser.name);
        const today = new Date();
        const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0,10);
        $("#checkoutDate").attr("min", localToday).val(localToday);
        bootstrap.Modal.getOrCreateInstance(document.getElementById("cartModal")).hide();
        bootstrap.Modal.getOrCreateInstance(document.getElementById("checkoutModal")).show();
    });

    $("input[name='paymentMethod']").on("change", function() {
        const method = this.value;
        const notes = {
            "Cash on Delivery": "You will pay in cash when your order is delivered.",
            "JazzCash": "Select JazzCash. After confirming, the order will be marked payment pending. The bakery must provide and verify its official JazzCash account details.",
            "Easypaisa": "Select Easypaisa. After confirming, the order will be marked payment pending. The bakery must provide and verify its official Easypaisa account details.",
            "Bank Transfer": "Select Bank Transfer. After confirming, the order will be marked payment pending. The bakery must provide and verify its official bank account details."
        };
        $("#paymentNote").text(notes[method] || "");
    });

    $("#checkoutForm").on("submit", function(e) {
        e.preventDefault();
        if (!cart.length) return;
        const total = renderCart();
        const method = $("input[name='paymentMethod']:checked").val();
        const order = {
            id: "BB-" + Date.now().toString().slice(-8),
            customer: $("#checkoutName").val().trim(),
            phone: $("#checkoutPhone").val().trim(),
            address: $("#checkoutAddress").val().trim(),
            deliveryDate: $("#checkoutDate").val(),
            notes: $("#checkoutNotes").val().trim(),
            paymentMethod: method,
            paymentStatus: method === "Cash on Delivery" ? "Pay on delivery" : "Pending manual verification",
            items: cart.map(item => ({name:item.name, price:item.price, qty:item.qty})),
            total: total,
            status: "Order received",
            createdAt: new Date().toISOString()
        };
        const orders = store.get("bakerzOrders") ? JSON.parse(store.get("bakerzOrders")) : [];
        orders.push(order);
        store.set("bakerzOrders", JSON.stringify(orders));
        cart = []; promoApplied = false;
        $("#promoInput").val(""); $("#promoStatus").text("");
        renderCart(); this.reset();
        bootstrap.Modal.getOrCreateInstance(document.getElementById("checkoutModal")).hide();
        alert(`Thank you, ${order.customer}! Your order ${order.id} has been saved. Total: PKR ${total.toLocaleString()}. Payment: ${order.paymentStatus}. The bakery will contact you to confirm delivery.`);
    });

    // Smart local assistant: answers from the site's actual menu and published FAQ data.
    function assistantReply(raw) {
        const q = raw.toLowerCase();
        const products = BAKERY_JSON_DATA.products || [];
        if (/hi|hello|hey|salam/.test(q)) return "Hello! Welcome to Bakerz Bite. I can suggest cakes and pastries, explain custom cakes, or guide you through checkout.";
        if (/payment|pay|jazzcash|easypaisa|bank|cash on delivery|cod/.test(q)) return "Checkout currently offers Cash on Delivery, JazzCash, Easypaisa and Bank Transfer. Wallet/bank options are recorded as pending manual verification; a live payment gateway and verified merchant details must be connected before accepting automatic online payments.";
        if (/order|checkout|buy|purchase|cart/.test(q)) return "Add your favourite items to the cart, open Cart, then choose Place Order Now. Enter your phone and delivery address, select a payment method and confirm. Your order is saved in this browser for this demo.";
        if (/custom|design|birthday|wedding/.test(q)) return "For a personalised celebration cake, visit the Custom Cake section in the navigation. Standard custom cakes require advance notice; add your requirements in the order notes so the bakery can confirm details.";
        if (/delivery|deliver|area|karachi/.test(q)) return "The bakery information on this site mentions Clifton, DHA, PECHS and Gulshan in Karachi. Please confirm your exact address and delivery availability with the bakery before payment.";
        if (/recommend|cake|chocolate|pastry|cookie|menu|price|cost/.test(q)) {
            const matches = products.filter(p => (q.split(/\s+/).some(w => w.length > 3 && (p.name + " " + p.category + " " + p.description).toLowerCase().includes(w))));
            const list = (matches.length ? matches : products.filter(p => /cake/i.test(p.category)).slice(0,4)).slice(0,4);
            if (list.length) return "Here are a few options from our menu:\n" + list.map(p => `• ${p.name} — PKR ${Number(p.price).toLocaleString()}`).join("\n") + "\nVisit the Menu section to add one to your cart.";
        }
        const faqs = BAKERY_JSON_DATA.faqs || BAKERY_JSON_DATA.faq || [];
        const faq = faqs.find(f => (f.q || "").toLowerCase().split(/\s+/).filter(w => w.length > 4).some(w => q.includes(w)));
        if (faq) return faq.a;
        return "I can help with menu recommendations, cake customisation, delivery, ordering and payment methods. Try asking ‘recommend a cake’ or ‘how do I order?’";
    }
    function addAssistantMessage(text, who) {
        const $bubble = $("<div>").addClass("assistant-bubble " + who).text(text);
        $("#assistantMessages").append($bubble);
        const box = document.getElementById("assistantMessages"); box.scrollTop = box.scrollHeight;
    }
    function sendAssistantMessage(message) {
        const value = (message || "").trim(); if (!value) return;
        addAssistantMessage(value, "user");
        $("#assistantInput").val("");
        setTimeout(() => addAssistantMessage(assistantReply(value), "bot"), 250);
    }
    $("#assistantLauncher").on("click", function() { $("#assistantPanel").prop("hidden", false); $(this).attr("aria-expanded", "true"); $("#assistantInput").trigger("focus"); });
    $("#assistantClose").on("click", function() { $("#assistantPanel").prop("hidden", true); $("#assistantLauncher").attr("aria-expanded", "false"); });
    $("#assistantForm").on("submit", function(e) { e.preventDefault(); sendAssistantMessage($("#assistantInput").val()); });
    $(".assistant-suggestions button").on("click", function() { sendAssistantMessage($(this).data("prompt")); });

    // reviews and forms
    function renderReviews() {
        let html = "";
        $.each(BAKERY_JSON_DATA.initialReviews, function(_, r) {
            const stars = "&#9733;".repeat(r.rating);
            html += `
                <div class="p-2 mb-2 rounded-3 bg-light border">
                    <div class="d-flex justify-content-between">
                        <strong class="small">${esc(r.name)}</strong>
                        <span class="text-warning small">${stars}</span>
                    </div>
                    <p class="small text-muted mb-0">${esc(r.text)}</p>
                </div>
            `;
        });
        $("#reviewsList").html(html);
    }

    $("#starRatingInput span").on("click", function() {
        selectedStar = $(this).data("star");
        $("#starRatingInput span").each(function() {
            $(this).toggleClass("selected", $(this).data("star") <= selectedStar);
        });
    });

    $("#reviewForm").on("submit", function(e) {
        e.preventDefault();
        BAKERY_JSON_DATA.initialReviews.unshift({
            name: $("#reviewerName").val().trim(),
            rating: selectedStar,
            text: $("#reviewerComment").val().trim()
        });
        renderReviews();
        this.reset();
    });

    // No past dates for table bookings (local date, not UTC).
    $("#resDate").attr("min", new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10));

    $("#reservationForm").on("submit", function(e) {
        e.preventDefault();
        alert(`Table reserved for ${$("#resName").val()} (${$("#resGuests").val()}) on ${$("#resDate").val()} at Clifton Block 4!`);
        this.reset();
    });

    $("#newsletterForm").on("submit", function(e) {
        e.preventDefault();
        alert("Welcome to the Bakerz Bite VIP Newsletter! Check your inbox for your 15% welcome voucher.");
        this.reset();
    });

    // scroll: active nav link, sliding pill and fade-in
    function updateNavSliderPill() {
        const $activeLink = $("#mainNavList .nav-link.active");
        const $pill = $("#navSliderPill");
        if ($activeLink.length && $pill.is(":visible")) {
            const leftPos = $activeLink.position().left;
            const width = $activeLink.outerWidth();
            $pill.css({
                transform: `translate3d(${leftPos}px, 0, 0)`,
                width: `${width}px`
            });
        }
    }

    function triggerScrollReveal() {
        const winBottom = $(window).scrollTop() + $(window).height() - 40;
        $(".reveal").each(function() {
            if ($(this).offset().top < winBottom) {
                $(this).addClass("visible");
            }
        });
    }

    function onScrollOrResize() {
        triggerScrollReveal();
        const scrollPos = $(window).scrollTop() + 140;

        $("main section[id]").each(function(index) {
            const top = $(this).offset().top;
            const height = $(this).outerHeight();
            const id = $(this).attr("id");

            if (scrollPos >= top && scrollPos < top + height) {
                $("#mainNavList .nav-link, .sidebar-link, .dock-item").removeClass("active");
                $(`#mainNavList .nav-link[href="#${id}"], .sidebar-link[href="#${id}"], .dock-item[href="#${id}"]`).addClass("active");
                updateNavSliderPill();
                const activeDock = document.querySelector(".dock-item.active");
                if (activeDock) {
                    const dock = document.getElementById("sideIconDock");
                    const slider = document.getElementById("sideDockSlider");
                    slider.style.transform = `translate3d(${activeDock.offsetLeft - 8}px, 0, 0)`;
                }
            }
        });
    }

    // Run the scroll work at most once per frame.
    let scrollTicking = false;
    $(window).on("scroll resize", function() {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(function() {
            scrollTicking = false;
            onScrollOrResize();
        });
    });

    // start everything
    renderHeroFromJSON();
    renderCategoriesFromJSON();
    filterAndRenderProducts();
    initCakeBuilder();
    renderSecondaryJSONSections();
    renderCart();
    setTimeout(updateNavSliderPill, 150);
});
