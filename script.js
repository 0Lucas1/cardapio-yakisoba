const MENU = [
      {
        id: 1,
        name: "Yakisoba Clássico Misto",
        category: "classicos",
        emoji: "🍜",
        desc: "Tiras de alcatra, peito de frango, brócolis, couve-flor, cenoura, acelga e molho shoyu artesanal.",
        price400: 34.90,
        price750: 56.90,
        hasSizes: true,
        customizable: true,
        tags: ["popular"]
      },
      {
        id: 2,
        name: "Yakisoba de Carne na Chapa",
        category: "classicos",
        emoji: "🥩",
        desc: "Cubos macios de carne bovina selados em fogo alto com legumes crocantes e óleo de gergelim torrado.",
        price400: 36.90,
        price750: 59.90,
        hasSizes: true,
        customizable: true,
        tags: []
      },
      {
        id: 3,
        name: "Yakisoba de Frango Teriyaki",
        category: "classicos",
        emoji: "🍗",
        desc: "Cubos de frango dourados, repolho roxo, cenoura, pimentão e toque levemente adocicado de teriyaki.",
        price400: 31.90,
        price750: 51.90,
        hasSizes: true,
        customizable: true,
        tags: []
      },
      {
        id: 4,
        name: "Yakisoba de Camarão & Lulas",
        category: "especiais",
        emoji: "🦐",
        desc: "Camarões grandes e anéis de lula salteados no alho, gengibre fresco, legumes nobres e molho da casa.",
        price400: 46.90,
        price750: 74.90,
        hasSizes: true,
        customizable: true,
        tags: ["popular"]
      },
      {
        id: 5,
        name: "Yakisoba Shimeji & Shitake (Vegano)",
        category: "especiais",
        emoji: "🍄",
        desc: "Mix generoso de cogumelos frescos salteados no shoyu leve, brócolis, acelga e gergelim.",
        price400: 35.90,
        price750: 57.90,
        hasSizes: true,
        customizable: true,
        tags: ["veg", "popular"]
      },
      {
        id: 6,
        name: "Yakisoba Vulcão Picante",
        category: "especiais",
        emoji: "🌶️",
        desc: "Carne suína fatiada, pimenta sriracha artesanal, alho crocante, cebolinha e legumes no wok.",
        price400: 37.90,
        price750: 61.90,
        hasSizes: true,
        customizable: true,
        tags: ["spicy"]
      },
      {
        id: 7,
        name: "Guioza Suíno Grelhado (6 un.)",
        category: "entradas",
        emoji: "🥟",
        desc: "Pastéis orientais selados na chapa e cozidos no vapor, acompanhados de molho ponzu.",
        price400: 22.90,
        hasSizes: false,
        customizable: false,
        tags: ["popular"]
      },
      {
        id: 8,
        name: "Harumaki de Legumes (4 un.)",
        category: "entradas",
        emoji: "🥢",
        desc: "Rolinhos primavera super crocantes recheados com repolho, cenoura e broto de feijão.",
        price400: 19.90,
        hasSizes: false,
        customizable: false,
        tags: ["veg"]
      },
      {
        id: 9,
        name: "Chá Gelado de Pêssego & Gengibre",
        category: "bebidas",
        emoji: "🍹",
        desc: "Garrafa 400ml preparado diariamente na casa com infusão natural.",
        price400: 11.90,
        hasSizes: false,
        customizable: false,
        tags: ["veg"]
      },
      {
        id: 10,
        name: "Banana Caramelada com Gergelim",
        category: "bebidas",
        emoji: "🍌",
        desc: "4 unidades envoltas em calda crocante de caramelo e salpicadas com gergelim branco.",
        price400: 16.90,
        hasSizes: false,
        customizable: false,
        tags: ["veg"]
      }
    ];

    let activeCategory = "todos";
    let activeTag = "all";
    let searchQuery = "";
    const selectedSizes = {};
    let cart = [];
    let couponApplied = false;
    let currentModalDish = null;

    const formatBRL = (v) => v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

    function renderMenu() {
      const grid = document.getElementById("menuGrid");
      const filtered = MENU.filter((item) => {
        const matchCat = activeCategory === "todos" || item.category === activeCategory;
        const matchTag = activeTag === "all" || item.tags.includes(activeTag);
        const matchSearch =
          item.name.toLowerCase().includes(searchQuery) ||
          item.desc.toLowerCase().includes(searchQuery);
        return matchCat && matchTag && matchSearch;
      });

      if (!filtered.length) {
        grid.innerHTML = `<div class="empty-state" style="grid-column: 1/-1;">Nenhum prato encontrado com esses filtros.</div>`;
        return;
      }

      grid.innerHTML = filtered.map((item) => {
        const size = selectedSizes[item.id] || "400g";
        const price = item.hasSizes && size === "750g" ? item.price750 : item.price400;

        const badgesHtml = item.tags.map((t) => {
          if (t === "popular") return `<span class="badge badge-popular">Mais Pedido</span>`;
          if (t === "veg") return `<span class="badge badge-veg">Veg</span>`;
          if (t === "spicy") return `<span class="badge badge-spicy">Picante</span>`;
          return "";
        }).join("");

        const sizeSelector = item.hasSizes ? `
          <div class="size-toggle">
            <button class="size-btn ${size === "400g" ? "active" : ""}" onclick="setSize(${item.id}, '400g')">Individual 400g</button>
            <button class="size-btn ${size === "750g" ? "active" : ""}" onclick="setSize(${item.id}, '750g')">Família 750g</button>
          </div>
        ` : "";

        return `
          <article class="card">
            <div>
              <div class="card-top">
                <div class="dish-art">${item.emoji}</div>
                <div>
                  <div class="badges">${badgesHtml}</div>
                  <h3>${item.name}</h3>
                  <p>${item.desc}</p>
                </div>
              </div>
            </div>
            <div style="display:flex; flex-direction:column; gap:12px;">
              ${sizeSelector}
              <div class="card-footer">
                <div class="price">
                  ${formatBRL(price)}
                  ${item.hasSizes ? `<small>Tamanho ${size}</small>` : ""}
                </div>
                <button class="btn-add" onclick="handleAddClick(${item.id})">
                  ${item.customizable ? "Personalizar +" : "Adicionar +"}
                </button>
              </div>
            </div>
          </article>
        `;
      }).join("");
    }

    window.setSize = (id, size) => {
      selectedSizes[id] = size;
      renderMenu();
    };

    window.handleAddClick = (id) => {
      const dish = MENU.find((m) => m.id === id);
      const size = dish.hasSizes ? (selectedSizes[id] || "400g") : "Único";
      const basePrice = dish.hasSizes && size === "750g" ? dish.price750 : dish.price400;

      if (!dish.customizable) {
        addToCart({
          key: `${dish.id}-default`,
          name: dish.name,
          details: "",
          price: basePrice,
          qty: 1
        });
        return;
      }

      currentModalDish = { dish, size, basePrice };
      document.getElementById("modalDishName").textContent = `${dish.name} (${size})`;
      document.getElementById("modalDishDesc").textContent = dish.desc;
      document.querySelector('input[name="noodle"][value="Massa Tradicional"]').checked = true;
      document.querySelectorAll('#extrasGroup input[type="checkbox"]').forEach((c) => (c.checked = false));
      document.getElementById("obsInput").value = "";
      document.getElementById("customModal").classList.add("open");
    };

    document.getElementById("confirmAddBtn").addEventListener("click", () => {
      if (!currentModalDish) return;
      const { dish, size, basePrice } = currentModalDish;

      const selectedNoodle = document.querySelector('input[name="noodle"]:checked');
      let extraCost = Number(selectedNoodle.dataset.extra || 0);
      const detailsList = [`Tam: ${size}`, selectedNoodle.value];

      document.querySelectorAll('#extrasGroup input[type="checkbox"]:checked').forEach((chk) => {
        extraCost += Number(chk.dataset.extra || 0);
        detailsList.push(chk.value);
      });

      const obs = document.getElementById("obsInput").value.trim();
      if (obs) detailsList.push(`Obs: ${obs}`);

      const details = detailsList.join(" • ");
      addToCart({
        key: `${dish.id}-${details}`,
        name: dish.name,
        details,
        price: basePrice + extraCost,
        qty: 1
      });

      document.getElementById("customModal").classList.remove("open");
    });

    function addToCart(item) {
      const existing = cart.find((c) => c.key === item.key);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push(item);
      }
      updateCartUI();
    }

    window.changeQty = (index, delta) => {
      cart[index].qty += delta;
      if (cart[index].qty <= 0) cart.splice(index, 1);
      updateCartUI();
    };

    function updateCartUI() {
      const totalItems = cart.reduce((acc, i) => acc + i.qty, 0);
      const subtotal = cart.reduce((acc, i) => acc + i.price * i.qty, 0);
      const delivery = subtotal > 0 ? 6.0 : 0;
      const discount = couponApplied ? subtotal * 0.1 : 0;
      const grandTotal = Math.max(0, subtotal + delivery - discount);

      document.getElementById("cartCount").textContent = totalItems;
      document.getElementById("headerTotal").textContent = formatBRL(subtotal);
      document.getElementById("subtotalVal").textContent = formatBRL(subtotal);
      document.getElementById("deliveryVal").textContent = formatBRL(delivery);

      const discountRow = document.getElementById("discountRow");
      if (couponApplied && subtotal > 0) {
        discountRow.style.display = "flex";
        document.getElementById("discountVal").textContent = `- ${formatBRL(discount)}`;
      } else {
        discountRow.style.display = "none";
      }

      document.getElementById("grandTotalVal").textContent = formatBRL(grandTotal);

      const list = document.getElementById("cartItemsList");
      if (!cart.length) {
        list.innerHTML = `<div class="empty-state">Sua sacola está vazia.<br>Escolha um yakisoba quentinho no cardápio!</div>`;
        return;
      }

      list.innerHTML = cart.map((item, idx) => `
        <div class="cart-item">
          <div>
            <strong style="font-size:0.92rem;">${item.name}</strong>
            ${item.details ? `<div style="font-size:0.78rem; color:var(--text-muted); margin-top:2px;">${item.details}</div>` : ""}
            <div style="color:var(--accent-sesame); font-weight:700; font-size:0.88rem; margin-top:4px;">${formatBRL(item.price * item.qty)}</div>
          </div>
          <div class="qty-controls">
            <button class="qty-btn" onclick="changeQty(${idx}, -1)">-</button>
            <span>${item.qty}</span>
            <button class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
          </div>
        </div>
      `).join("");
    }

    // Filters & Search
    document.querySelectorAll("#categoryTabs .tab-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        document.querySelectorAll("#categoryTabs .tab-btn").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        activeCategory = btn.dataset.cat;
        renderMenu();
      });
    });

    document.querySelectorAll(".tag-filters .chip").forEach((chip) => {
      chip.addEventListener("click", () => {
        document.querySelectorAll(".tag-filters .chip").forEach((c) => c.classList.remove("active"));
        chip.classList.add("active");
        activeTag = chip.dataset.tag;
        renderMenu();
      });
    });

    document.getElementById("searchInput").addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      renderMenu();
    });

    // Coupon & Drawer events
    document.getElementById("applyCouponBtn").addEventListener("click", () => {
      const code = document.getElementById("couponInput").value.trim().toUpperCase();
      const fb = document.getElementById("couponFeedback");
      if (code === "WOK10") {
        couponApplied = true;
        fb.style.color = "var(--accent-scallion)";
        fb.textContent = "Cupom WOK10 aplicado! 10% de desconto.";
      } else {
        couponApplied = false;
        fb.style.color = "#ff8c73";
        fb.textContent = "Cupom inválido. Tente WOK10.";
      }
      updateCartUI();
    });

    document.getElementById("openCartBtn").addEventListener("click", () => {
      document.getElementById("cartDrawer").classList.add("open");
    });

    document.getElementById("closeCartBtn").addEventListener("click", () => {
      document.getElementById("cartDrawer").classList.remove("open");
    });

    document.getElementById("closeCustomModal").addEventListener("click", () => {
      document.getElementById("customModal").classList.remove("open");
    });

    document.getElementById("checkoutBtn").addEventListener("click", () => {
      if (!cart.length) return;
      const summary = cart.map((i) => `${i.qty}x ${i.name}`).join("<br>");
      const total = document.getElementById("grandTotalVal").textContent;
      document.getElementById("orderSummaryBox").innerHTML = `
        <strong>Itens do pedido:</strong><br>${summary}<br><br>
        <strong>Total pago:</strong> ${total}
      `;
      document.getElementById("cartDrawer").classList.remove("open");
      document.getElementById("orderModal").classList.add("open");
      cart = [];
      couponApplied = false;
      updateCartUI();
    });

    document.getElementById("closeOrderModal").addEventListener("click", () => {
      document.getElementById("orderModal").classList.remove("open");
    });

    renderMenu();
    updateCartUI();
