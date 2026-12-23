/* ==========================================================================
   İNSAN SİNDİRİM SİSTEMİ — İNTERAKTİF BİYOLOJİ LABORATUVARI
   %100 Saf (Vanilla) JavaScript • GitHub Pages & Yerel Sunucu Tam Uyumlu
   ========================================================================== */

(function () {
  "use strict";

  // ==============================
  // 0. YARDIMCI ARAÇLAR: LAZER, TAM EKRAN, KONFETİ
  // ==============================
  const laserDot = document.getElementById("laser-dot");
  const btnLaser = document.getElementById("btn-laser");
  const btnFullscreen = document.getElementById("btn-fullscreen");
  const confettiCanvas = document.getElementById("confetti-canvas");
  let laserActive = false;

  function toggleLaser() {
    laserActive = !laserActive;
    laserDot.hidden = !laserActive;
    btnLaser.classList.toggle("active", laserActive);
  }

  btnLaser.addEventListener("click", toggleLaser);

  document.addEventListener("mousemove", function (e) {
    if (!laserActive) return;
    laserDot.style.left = e.clientX + "px";
    laserDot.style.top = e.clientY + "px";
  });

  btnFullscreen.addEventListener("click", function () {
    if (!document.fullscreenElement) {
      if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen().catch(function () {});
      }
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(function () {});
    }
  });

  function launchConfetti() {
    if (!confettiCanvas) return;
    const ctx = confettiCanvas.getContext("2d");
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;

    const colors = ["#0f766e", "#14b8a6", "#f59e0b", "#e11d48", "#3b82f6", "#a855f7"];
    const pieces = [];
    for (let i = 0; i < 85; i++) {
      pieces.push({
        x: confettiCanvas.width * 0.5 + (Math.random() - 0.5) * 240,
        y: confettiCanvas.height * 0.35,
        vx: (Math.random() - 0.5) * 12,
        vy: -Math.random() * 11 - 3,
        size: Math.random() * 7 + 5,
        color: colors[i % colors.length],
        rot: Math.random() * Math.PI,
        vrot: (Math.random() - 0.5) * 0.2
      });
    }

    let frame = 0;
    function step() {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      pieces.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.32;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
        ctx.restore();
      });
      frame++;
      if (frame < 110) {
        requestAnimationFrame(step);
      } else {
        ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      }
    }
    requestAnimationFrame(step);
  }

  // ==============================
  // 1. VERİ SETLERİ (MEB 9–11. Sınıf Müfredatı)
  // ==============================
  const ORGANS = {
    mouth: {
      id: "mouth",
      name: "Ağız ve Yutak",
      subtitle: "Sindirim kanalının başlangıç kapısı",
      icon: "👄",
      color: "#ffe4e6",
      mechanical: true,
      chemical: true,
      ph: 7.0,
      phLabel: "Nötr (~6.8 – 7.4)",
      time: "10 – 60 saniye",
      sliderVal: 5,
      summary:
        "Besinler dişlerle parçalanarak mekanik sindirime uğrar. Tükürük bezlerinin salgıladığı amilaz (pityalin) enzimi ile karbonhidratların kimyasal sindirimi burada başlar.",
      tasks: [
        "Dişler ve dil yardımıyla besinler öğütülür, enzimlerin etki yüzeyi büyütülür.",
        "Tükürükteki mukus ve su, lokmayı kayganlaştırarak yutmayı kolaylaştırır.",
        "Amilaz enzimi pişmiş nişasta ve glikojeni maltoz + dekstrine parçalar.",
        "Yutak (farinks), epiglottis (gırtlak kapağı) ile soluk borusunu kapatıp lokmayı yemek borusuna iletir."
      ],
      enzymes: ["Amilaz (Pityalin)", "Lizozim (antibakteriyel)", "Mukus"],
      fact: "İnsan günde yaklaşık 1 – 1,5 litre tükürük üretir! Protein ve yağların kimyasal sindirimi ağızda kesinlikle başlamaz."
    },
    esophagus: {
      id: "esophagus",
      name: "Yemek Borusu (Özofagus)",
      subtitle: "Ağız ile mideyi bağlayan 25 cm'lik kaslı kanal",
      icon: "⏬",
      color: "#fef3c7",
      mechanical: false,
      chemical: false,
      ph: 7.0,
      phLabel: "Nötr (~7.0)",
      time: "4 – 8 saniye",
      sliderVal: 20,
      summary:
        "Yemek borusunda mekanik veya kimyasal sindirim gerçekleşmez. Düz kasların ritmik dalga şeklindeki peristaltik hareketleriyle lokma mideye taşınır.",
      tasks: [
        "İlk 1/3'lük kısmında çizgili kas (yutmanın istemli başlaması), devamında düz kas bulunur.",
        "Peristaltik hareket sayesinde uzayda veya baş aşağı dursak bile lokma mideye ulaşır.",
        "Mide girişindeki kardia sfinkteri asidik mide içeriğinin yukarı kaçmasını (reflüyü) önler."
      ],
      enzymes: ["Sindirim enzimi salgılanmaz", "Sadece kayganlaştırıcı mukus"],
      fact: "Peristaltik kasılmalar ters yönde (mideden ağza doğru) çalışırsa kusma refleksi gerçekleşir."
    },
    stomach: {
      id: "stomach",
      name: "Mide",
      subtitle: "Proteinlerin kimyasal sindiriminin başladığı kaslı kese",
      icon: "🔥",
      color: "#ffe4e6",
      mechanical: true,
      chemical: true,
      ph: 2.0,
      phLabel: "Güçlü Asidik (~1.5 – 2.5)",
      time: "2 – 4 saat",
      sliderVal: 38,
      summary:
        "Üç katlı düz kas tabakası besini çalkalayarak mekanik sindirim yapar. Mide özsuyundaki HCl ve pepsin enzimi proteinlerin kimyasal sindirimini başlatır.",
      tasks: [
        "Mide kendi duvarından salgıladığı Gastrin hormonu ile kendi özsuyu üretimini uyarır.",
        "HCl (hidroklorik asit) mikropları yok eder ve pasif pepsinojeni aktif pepsine çevirir.",
        "Pepsin enzimi proteinleri daha küçük polipeptitlere (peptonlara) parçalar.",
        "Oluşan asidik yarı sıvı bulamaca KİMÜS adı verilir ve pilor kapısından ince bağırsağa geçer."
      ],
      enzymes: ["Pepsinojen → Pepsin", "HCl", "Gastrin Hormonu (kana!)", "Mukus"],
      fact: "Mide neden kendini sindirmez? Kalın mukus tabakası, pepsinin pasif salgılanması ve epitel hücrelerinin 3 günde bir yenilenmesi sayesinde!"
    },
    liver: {
      id: "liver",
      name: "Karaciğer & Safra Kesesi",
      subtitle: "Safra üretimi ve yağların mekanik sindirimi",
      icon: "🫀",
      color: "#dcfce7",
      mechanical: true,
      chemical: false,
      ph: 8.0,
      phLabel: "Hafif Bazik (~7.8 – 8.2)",
      time: "Koledok kanalıyla salgı",
      sliderVal: 52,
      summary:
        "Karaciğer safra sıvısını üretir, safra kesesi ise depolar ve Koledok kanalıyla onikiparmak bağırsağına gönderir. Safra bir enzim DEĞİLDİR; yağların mekanik sindirimini yapar.",
      tasks: [
        "Safra tuzları büyük yağ damlalarını küçük yağ damlacıklarına ayırır (emülsifikasyon).",
        "Böylece lipaz enziminin etki yüzeyi katlanarak artar.",
        "A, D, E, K vitaminlerinin emilimini kolaylaştırır ve bağırsak florasını antiseptik olarak korur.",
        "Karaciğer ayrıca fazla glikozu glikojen olarak depolar ve amonyağı üreye çevirir."
      ],
      enzymes: ["Safra tuzları (Enzim DEĞİLDİR!)", "Bilirubin", "Bikarbonat"],
      fact: "Safra kesesi ameliyatla alınan bir kişide yağ sindirimi durmaz, sadece yavaşlar; çünkü safrayı üreten kesenin kendisi değil karaciğerdir."
    },
    pancreas: {
      id: "pancreas",
      name: "Pankreas",
      subtitle: "Tüm besin grupları için enzim üreten karma bez",
      icon: "⚡",
      color: "#fef9c3",
      mechanical: false,
      chemical: true,
      ph: 8.2,
      phLabel: "Bazik (~8.0 – 8.5)",
      time: "Wirsung kanalıyla iletim",
      sliderVal: 60,
      summary:
        "Hem hormon (insülin, glukagon) hem de sindirim özsuyu üreten karma bir bezdir. Wirsung kanalıyla ince bağırsağa güçlü sindirim enzimleri gönderir.",
      tasks: [
        "Sekretin hormonu uyarısıyla Bikarbonat (HCO₃⁻) salgılayarak mideden gelen asidik kimüsü nötralize eder.",
        "Kolesistokinin hormonu uyarısıyla sindirim enzimlerini Vater kabarcığına boşaltır.",
        "Karbonhidratlar için Amilaz, yağlar için Lipaz, proteinler için Tripsinojen/Kimotripsinojen, DNA/RNA için Nükleaz üretir."
      ],
      enzymes: ["Pankreatik Amilaz", "Lipaz", "Tripsinojen", "Kimotripsinojen", "Nükleaz", "HCO₃⁻"],
      fact: "Pankreas özsuyunda disakkaritleri (maltoz, sükroz, laktoz) parçalayan enzimler BULUNMAZ; onları ince bağırsak kendi üretir!"
    },
    smallIntestine: {
      id: "smallIntestine",
      name: "İnce Bağırsak",
      subtitle: "Tüm kimyasal sindirimin bittiği ve emilimin zirve yaptığı merkez",
      icon: "🌀",
      color: "#fce7f3",
      mechanical: true,
      chemical: true,
      ph: 7.8,
      phLabel: "Bazik (~7.5 – 8.2)",
      time: "4 – 6 saat",
      sliderVal: 76,
      summary:
        "Yaklaşık 6–7 metre uzunluğundadır (Duodenum, Jejunum, İleum). Karbonhidrat, protein ve yağların kimyasal sindirimi burada tamamlanır; monomerler kana ve lenfe emilir.",
      tasks: [
        "Asidik kimüs buraya gelince Sekretin ve Kolesistokinin hormonlarını kana salgılar.",
        "Maltaz, sükraz, laktaz, aminopeptidaz, dipeptidaz ve enterokinaz enzimlerini üretir.",
        "Villus ve mikrovilluslar sayesinde ~250 m² genişliğinde emilim yüzeyi oluşturur.",
        "Glikoz ve amino asitler kan kılcallarına; yağ asidi, gliserol ve ADEK vitaminleri lenf kılcallarına emilir."
      ],
      enzymes: ["Maltaz, Sükraz, Laktaz", "Aminopeptidaz & Dipeptidaz", "Enterokinaz", "Nükleotidaz"],
      fact: "Yağların kimyasal sindirimi yalnızca ince bağırsakta başlar ve yine ince bağırsakta biter!",
      hasVillusBtn: true
    },
    largeIntestine: {
      id: "largeIntestine",
      name: "Kalın Bağırsak",
      subtitle: "Su/mineral geri emilimi ve B-K vitamini bakterileri",
      icon: "💧",
      color: "#ccfbf1",
      mechanical: false,
      chemical: false,
      ph: 6.6,
      phLabel: "Hafif Asidik / Nötr (~6.5 – 7.0)",
      time: "12 – 48 saat",
      sliderVal: 94,
      summary:
        "Kalın bağırsakta villus ve sindirim enzimi YOKTUR; kimyasal sindirim gerçekleşmez. Suyun, elektrolitlerin ve bakterilerin ürettiği B ile K vitaminlerinin emilimini sağlar.",
      tasks: [
        "Su ve çözünmüş minerallerin (Na⁺, Cl⁻, K⁺) büyük bölümünü kana geri emer.",
        "Mutualist (yararlı) bakteriler B ve K vitamini sentezler, biz de bu vitaminleri emeriz.",
        "Kör bağırsak (çekum), kolon ve rektumdan oluşur; posayı dışkı halinde anüsten uzaklaştırır."
      ],
      enzymes: ["Sindirim enzimi YOKTUR", "Villus YOKTUR"],
      fact: "Bilinçsiz ve aşırı antibiyotik kullanımı kalın bağırsaktaki mutualist bakterileri öldürdüğü için B ve K vitamini eksikliğine yol açabilir."
    }
  };

  const PILL_ORDER = [
    "mouth",
    "esophagus",
    "stomach",
    "liver",
    "pancreas",
    "smallIntestine",
    "largeIntestine"
  ];

  // Sindirim kanalı boyunca 0-100 arası lokma koordinatları ve kalan polimer yüzdeleri
  const BOLUS_WAYPOINTS = [
    { t: 0, x: 210, y: 74, organ: "mouth", state: "Katı Lokma → Bolus (pH 7.0)", color: "#f59e0b", carb: 95, prot: 100, fat: 100 },
    { t: 10, x: 210, y: 92, organ: "mouth", state: "Bolus • Amilaz devrede", color: "#f59e0b", carb: 78, prot: 100, fat: 100 },
    { t: 22, x: 210, y: 155, organ: "esophagus", state: "Peristaltik İletim", color: "#d97706", carb: 75, prot: 100, fat: 100 },
    { t: 38, x: 248, y: 262, organ: "stomach", state: "Asidik Kimüs (pH ~2.0)", color: "#e11d48", carb: 75, prot: 58, fat: 100 },
    { t: 52, x: 205, y: 304, organ: "liver", state: "Onikiparmak B. • Safra Karışımı", color: "#16a34a", carb: 68, prot: 52, fat: 92 },
    { t: 62, x: 216, y: 342, organ: "pancreas", state: "Bazik Kilüs • Pankreas Özsuyu", color: "#0d9488", carb: 38, prot: 28, fat: 45 },
    { t: 76, x: 214, y: 392, organ: "smallIntestine", state: "Villus Emilimi • Monomerler", color: "#ec4899", carb: 5, prot: 4, fat: 6 },
    { t: 88, x: 142, y: 365, organ: "largeIntestine", state: "Kalın Bağırsak • Su Emilimi", color: "#0f766e", carb: 0, prot: 0, fat: 0 },
    { t: 100, x: 212, y: 496, organ: "largeIntestine", state: "Rektum • Sindirilmeyen Posa", color: "#475569", carb: 0, prot: 0, fat: 0 }
  ];

  // ==============================
  // 2. SEKME GEÇİŞLERİ
  // ==============================
  const tabButtons = document.querySelectorAll(".nav-tab");
  const tabPanels = document.querySelectorAll(".tab-panel");

  function switchTab(tabName) {
    tabButtons.forEach(function (btn) {
      const active = btn.dataset.tab === tabName;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-selected", String(active));
    });
    tabPanels.forEach(function (panel) {
      const active = panel.id === "tab-" + tabName;
      panel.hidden = !active;
      panel.classList.toggle("active", active);
    });
  }

  tabButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchTab(btn.dataset.tab);
    });
  });

  // ==============================
  // 3. ORGAN HARİTASI, TOOLTIP, VİLLUS MODAL & CANLI LOKMA KAYDIRICI
  // ==============================
  const organDetailEl = document.getElementById("organ-detail");
  const organPillsEl = document.getElementById("organ-pills");
  const organNodes = document.querySelectorAll(".organ-node");
  const svgTooltip = document.getElementById("svg-tooltip");
  const btnJourney = document.getElementById("btn-journey");
  const bolusDot = document.getElementById("bolus-dot");
  const bolusHalo = document.getElementById("bolus-halo");
  const bolusSlider = document.getElementById("bolus-slider");
  const bolusStateBadge = document.getElementById("bolus-state-badge");
  const barCarb = document.getElementById("bar-carb");
  const barProt = document.getElementById("bar-prot");
  const barFat = document.getElementById("bar-fat");
  const pctCarb = document.getElementById("pct-carb");
  const pctProt = document.getElementById("pct-prot");
  const pctFat = document.getElementById("pct-fat");

  // Villus Modal
  const villusModal = document.getElementById("villus-modal");
  const btnVillusModal = document.getElementById("btn-villus-modal");
  const btnCloseVillus = document.getElementById("btn-close-villus");

  function openVillusModal() {
    villusModal.hidden = false;
  }
  function closeVillusModal() {
    villusModal.hidden = true;
  }

  btnVillusModal.addEventListener("click", openVillusModal);
  btnCloseVillus.addEventListener("click", closeVillusModal);
  villusModal.addEventListener("click", function (e) {
    if (e.target === villusModal) closeVillusModal();
  });

  let selectedOrganId = "mouth";
  let autoJourneyTimer = null;

  function renderOrganPills() {
    organPillsEl.innerHTML = PILL_ORDER.map(function (id) {
      const o = ORGANS[id];
      const shortName = o.name.split(" (")[0].split(" &")[0];
      return (
        '<button class="organ-pill ' +
        (id === selectedOrganId ? "active" : "") +
        '" data-organ="' +
        id +
        '">' +
        shortName +
        "</button>"
      );
    }).join("");

    organPillsEl.querySelectorAll(".organ-pill").forEach(function (pill) {
      pill.addEventListener("click", function () {
        stopAutoJourney();
        const org = ORGANS[pill.dataset.organ];
        if (org) {
          bolusSlider.value = org.sliderVal;
          updateBolusFromSlider(org.sliderVal, pill.dataset.organ);
        }
      });
    });
  }

  function selectOrgan(organId) {
    const organ = ORGANS[organId];
    if (!organ) return;
    selectedOrganId = organId;

    organNodes.forEach(function (node) {
      node.classList.toggle("active", node.dataset.organ === organId);
    });
    organPillsEl.querySelectorAll(".organ-pill").forEach(function (pill) {
      pill.classList.toggle("active", pill.dataset.organ === organId);
    });

    const phPercent = Math.min(100, Math.max(0, (organ.ph / 14) * 100));

    organDetailEl.innerHTML =
      '<div class="organ-header">' +
      '<div class="organ-icon-box" style="background:' + organ.color + '">' + organ.icon + "</div>" +
      "<div><h2>" + organ.name + '</h2><p class="organ-subtitle">' + organ.subtitle + "</p></div>" +
      "</div>" +
      '<div class="badge-row">' +
      (organ.mechanical
        ? '<span class="badge badge-mech">Mekanik Sindirim ✓</span>'
        : '<span class="badge">Mekanik Sindirim —</span>') +
      (organ.chemical
        ? '<span class="badge badge-chem">Kimyasal Sindirim ✓</span>'
        : '<span class="badge">Kimyasal Sindirim —</span>') +
      '<span class="badge badge-time">⏱ ' + organ.time + "</span>" +
      "</div>" +
      '<p class="detail-summary">' + organ.summary + "</p>" +
      '<div class="ph-box">' +
      '<div class="ph-box-top"><span>Ortam pH Değeri</span><span>' + organ.phLabel + "</span></div>" +
      '<div class="ph-bar"><div class="ph-marker" style="left:' + phPercent + '%"></div></div>' +
      '<div class="ph-scale-labels"><span>0 (Asidik)</span><span>7 (Nötr)</span><span>14 (Bazik)</span></div>' +
      "</div>" +
      '<div class="detail-section"><h3>Temel Görevler</h3><ul class="detail-list">' +
      organ.tasks.map(function (t) { return "<li>" + t + "</li>"; }).join("") +
      "</ul></div>" +
      '<div class="detail-section"><h3>Enzimler ve Salgılar</h3><div class="enzyme-chips">' +
      organ.enzymes.map(function (e) { return '<span class="enzyme-chip">' + e + "</span>"; }).join("") +
      "</div></div>" +
      (organ.hasVillusBtn
        ? '<div style="margin-bottom:14px"><button id="inline-villus-btn" class="btn btn-primary btn-sm">🔬 Villus Kesitini Mikroskopta İncele</button></div>'
        : "") +
      '<div class="fun-fact"><strong>💡 Sınav Notu:</strong> ' + organ.fact + "</div>";

    const inlineVillusBtn = document.getElementById("inline-villus-btn");
    if (inlineVillusBtn) {
      inlineVillusBtn.addEventListener("click", openVillusModal);
    }
  }

  function updateBolusFromSlider(val, forcedOrgan) {
    const v = Number(val);
    let p1 = BOLUS_WAYPOINTS[0];
    let p2 = BOLUS_WAYPOINTS[BOLUS_WAYPOINTS.length - 1];

    for (let i = 0; i < BOLUS_WAYPOINTS.length - 1; i++) {
      if (v >= BOLUS_WAYPOINTS[i].t && v <= BOLUS_WAYPOINTS[i + 1].t) {
        p1 = BOLUS_WAYPOINTS[i];
        p2 = BOLUS_WAYPOINTS[i + 1];
        break;
      }
    }

    const span = p2.t - p1.t || 1;
    const ratio = (v - p1.t) / span;
    const cx = Math.round(p1.x + (p2.x - p1.x) * ratio);
    const cy = Math.round(p1.y + (p2.y - p1.y) * ratio);
    const carb = Math.round(p1.carb + (p2.carb - p1.carb) * ratio);
    const prot = Math.round(p1.prot + (p2.prot - p1.prot) * ratio);
    const fat = Math.round(p1.fat + (p2.fat - p1.fat) * ratio);

    const activePoint = ratio < 0.5 ? p1 : p2;

    bolusDot.setAttribute("cx", cx);
    bolusDot.setAttribute("cy", cy);
    bolusDot.setAttribute("fill", activePoint.color);
    bolusHalo.setAttribute("cx", cx);
    bolusHalo.setAttribute("cy", cy);
    bolusHalo.setAttribute("fill", activePoint.color);

    bolusStateBadge.textContent = activePoint.state;

    barCarb.style.width = carb + "%";
    barProt.style.width = prot + "%";
    barFat.style.width = fat + "%";
    pctCarb.textContent = "%" + carb;
    pctProt.textContent = "%" + prot;
    pctFat.textContent = "%" + fat;

    const targetOrgan = forcedOrgan || activePoint.organ;
    if (targetOrgan !== selectedOrganId) {
      selectOrgan(targetOrgan);
    }
  }

  bolusSlider.addEventListener("input", function () {
    stopAutoJourney();
    updateBolusFromSlider(bolusSlider.value);
  });

  function stopAutoJourney() {
    if (autoJourneyTimer) {
      clearInterval(autoJourneyTimer);
      autoJourneyTimer = null;
    }
    btnJourney.textContent = "▶ Otomatik Yolculuk";
  }

  btnJourney.addEventListener("click", function () {
    if (autoJourneyTimer) {
      stopAutoJourney();
      return;
    }
    if (Number(bolusSlider.value) >= 98) {
      bolusSlider.value = 0;
    }
    btnJourney.textContent = "⏸ Duraklat";
    autoJourneyTimer = setInterval(function () {
      const next = Number(bolusSlider.value) + 1;
      bolusSlider.value = next;
      updateBolusFromSlider(next);
      if (next >= 100) {
        stopAutoJourney();
        btnJourney.textContent = "↺ Tekrar Başlat";
      }
    }, 85);
  });

  organNodes.forEach(function (node) {
    node.addEventListener("click", function () {
      stopAutoJourney();
      const org = ORGANS[node.dataset.organ];
      if (org) {
        bolusSlider.value = org.sliderVal;
        updateBolusFromSlider(org.sliderVal, node.dataset.organ);
      }
    });

    node.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        stopAutoJourney();
        const org = ORGANS[node.dataset.organ];
        if (org) {
          bolusSlider.value = org.sliderVal;
          updateBolusFromSlider(org.sliderVal, node.dataset.organ);
        }
      }
    });

    node.addEventListener("mouseenter", function () {
      const org = ORGANS[node.dataset.organ];
      if (!org) return;
      svgTooltip.innerHTML = org.icon + " " + org.name + " <br><span style='opacity:0.8;font-weight:500'>" + org.phLabel + "</span>";
      svgTooltip.hidden = false;
    });

    node.addEventListener("mousemove", function (e) {
      svgTooltip.style.left = e.clientX + "px";
      svgTooltip.style.top = e.clientY + "px";
    });

    node.addEventListener("mouseleave", function () {
      svgTooltip.hidden = true;
    });
  });

  renderOrganPills();
  selectOrgan("mouth");
  updateBolusFromSlider(0, "mouth");

  // ==============================
  // 4. SANAL DENEY TÜPÜ LABORATUVARI
  // ==============================
  const labState = {
    substrate: "starch",
    surface: "chopped",
    enzyme: "amylase",
    temp: 37,
    ph: 7.0
  };

  const labTempSlider = document.getElementById("lab-temp");
  const labPhSlider = document.getElementById("lab-ph");
  const labTempVal = document.getElementById("lab-temp-val");
  const labPhVal = document.getElementById("lab-ph-val");
  const tubeThermoBadge = document.getElementById("tube-thermo-badge");
  const tubePhBadge = document.getElementById("tube-ph-badge");
  const tubeLiquid = document.getElementById("tube-liquid");
  const tubeBubbles = document.getElementById("tube-bubbles");
  const tubeParticles = document.getElementById("tube-particles");
  const labSpeedText = document.getElementById("lab-speed-text");
  const labSpeedBar = document.getElementById("lab-speed-bar");
  const labAnalysis = document.getElementById("lab-analysis");

  function bindChoiceGroup(groupId, stateKey) {
    const container = document.getElementById(groupId);
    if (!container) return;
    container.querySelectorAll(".choice-pill").forEach(function (btn) {
      btn.addEventListener("click", function () {
        labState[stateKey] = btn.dataset.val;
        container.querySelectorAll(".choice-pill").forEach(function (b) {
          b.classList.toggle("active", b === btn);
        });
        evaluateLab();
      });
    });
  }

  function syncLabUI() {
    ["substrate", "surface", "enzyme"].forEach(function (key) {
      const group = document.getElementById("lab-" + key + "-group");
      if (!group) return;
      group.querySelectorAll(".choice-pill").forEach(function (b) {
        b.classList.toggle("active", b.dataset.val === labState[key]);
      });
    });
    labTempSlider.value = labState.temp;
    labPhSlider.value = labState.ph;
  }

  bindChoiceGroup("lab-substrate-group", "substrate");
  bindChoiceGroup("lab-surface-group", "surface");
  bindChoiceGroup("lab-enzyme-group", "enzyme");

  labTempSlider.addEventListener("input", function () {
    labState.temp = Number(labTempSlider.value);
    evaluateLab();
  });

  labPhSlider.addEventListener("input", function () {
    labState.ph = Number(labPhSlider.value);
    evaluateLab();
  });

  document.querySelectorAll(".preset-chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      const p = chip.dataset.preset;
      if (p === "stomach") {
        labState.substrate = "protein";
        labState.surface = "minced";
        labState.enzyme = "pepsin";
        labState.temp = 37;
        labState.ph = 2.0;
      } else if (p === "boiled") {
        labState.substrate = "starch";
        labState.surface = "minced";
        labState.enzyme = "amylase";
        labState.temp = 60;
        labState.ph = 7.0;
      } else if (p === "bile_trap") {
        labState.substrate = "lipid";
        labState.surface = "chopped";
        labState.enzyme = "bile_only";
        labState.temp = 37;
        labState.ph = 8.0;
      }
      syncLabUI();
      evaluateLab();
    });
  });

  function evaluateLab() {
    const t = labState.temp;
    const ph = labState.ph;
    const sub = labState.substrate;
    const enz = labState.enzyme;
    const surf = labState.surface;

    let phDesc = "Nötr";
    if (ph < 5.5) phDesc = "Asidik";
    else if (ph > 7.5) phDesc = "Bazik";

    labTempVal.textContent = t + " °C";
    labPhVal.textContent = "pH " + ph.toFixed(1) + " (" + phDesc + ")";
    tubeThermoBadge.textContent = "🌡️ " + t + "°C";
    tubePhBadge.textContent = "pH " + ph.toFixed(1);

    // Sıvı rengi pH indikatörüne göre değişir
    if (ph <= 3.5) {
      tubeLiquid.style.background = "rgba(244, 63, 94, 0.58)";
    } else if (ph <= 6.0) {
      tubeLiquid.style.background = "rgba(245, 158, 11, 0.52)";
    } else if (ph <= 7.6) {
      tubeLiquid.style.background = "rgba(20, 184, 166, 0.55)";
    } else {
      tubeLiquid.style.background = "rgba(59, 130, 246, 0.56)";
    }

    // 1. Substrat - Enzim Uyumu Kontrolü
    let compatible = false;
    let optPh = 7.0;
    let phTolerance = 2.0;
    let product = "";
    let baseBoost = 1.0;
    let mismatchReason = "";

    if (sub === "starch" && enz === "amylase") {
      compatible = true;
      optPh = 7.0;
      phTolerance = 2.0;
      product = "Maltoz + Dekstrin";
    } else if (sub === "maltose" && enz === "maltase") {
      compatible = true;
      optPh = 7.5;
      phTolerance = 1.8;
      product = "Glikoz + Glikoz (Monomer)";
    } else if (sub === "protein" && enz === "pepsin") {
      compatible = true;
      optPh = 2.0;
      phTolerance = 1.8;
      product = "Polipeptit (Pepton)";
    } else if (sub === "lipid" && enz === "lipase") {
      compatible = true;
      optPh = 8.2;
      phTolerance = 2.0;
      baseBoost = 0.58; // Safra olmadan lipaz daha yavaş çalışır
      product = "Yağ Asidi + Gliserol (Safra olmadığı için yavaş!)";
    } else if (sub === "lipid" && enz === "bile_lipase") {
      compatible = true;
      optPh = 8.2;
      phTolerance = 2.0;
      baseBoost = 1.0;
      product = "Yağ Asidi + Gliserol (Safra yüzey alanını artırdı, maksimum hız!)";
    } else if (sub === "lipid" && enz === "bile_only") {
      compatible = false;
      mismatchReason =
        "<strong>Sınav Tuzağı!</strong> Safra sıvısı bir enzim DEĞİLDİR. Yağları sadece küçük damlacıklara ayırır (mekanik sindirim). Tüpte lipaz enzimi olmadığı için <strong>kimyasal sindirim hızı %0'dır</strong>; yağ asidi ve gliserol oluşmaz!";
    } else if (sub === "starch" && enz === "maltase") {
      compatible = false;
      mismatchReason =
        "Maltaz enzimi yalnızca maltoz disakkaritini sindirir; nişasta polimerine etki edemez (önce amilaz gerekir).";
    } else if (sub === "maltose" && enz === "amylase") {
      compatible = false;
      mismatchReason =
        "Amilaz enzimi nişastayı maltoza kadar parçalar ama maltozu glikoza bölemez! Maltoz için <strong>maltaz</strong> gerekir.";
    } else {
      compatible = false;
      mismatchReason =
        "Enzim–substrat anahtar-kilit uyumu yok! Seçtiğin salgı bu besin grubunun kimyasal bağlarını koparamaz.";
    }

    // 2. Sıcaklık Faktörü
    let tempFactor = 0;
    let tempWarning = "";
    if (t > 52) {
      tempFactor = 0;
      tempWarning =
        "<strong>Denatürasyon!</strong> Sıcaklık 52°C'nin üzerine çıktığı için protein yapılı enzimin üç boyutlu yapısı geri dönüşümsüz olarak bozuldu. Tüpü tekrar 37°C'ye soğutsan bile sindirim başlamaz!";
    } else if (t <= 4) {
      tempFactor = 0;
      tempWarning =
        "<strong>Düşük Sıcaklık (" + t + "°C):</strong> Enzim çalışmıyor (inaktif) ancak yapısı BOZULMADI. Tüp 37°C'ye ısıtılırsa sindirim başlar.";
    } else {
      const dist = Math.abs(t - 37);
      tempFactor = Math.max(0.08, 1 - (dist / 35) * (dist / 35));
    }

    // 3. pH Faktörü
    let phFactor = 0;
    let phWarning = "";
    const phDiff = Math.abs(ph - optPh);
    if (phDiff > phTolerance + 1.2) {
      phFactor = 0;
      phWarning =
        "<strong>Uygunsuz pH (pH " + ph.toFixed(1) + "):</strong> Bu enzimin optimum çalışma aralığı pH ~" + optPh.toFixed(1) + " civarıdır. Mevcut ortamda enzim görev yapamaz.";
    } else {
      phFactor = Math.max(0, 1 - phDiff / (phTolerance + 1.2));
    }

    // 4. Yüzey Alanı Faktörü
    let surfFactor = 0.8;
    if (surf === "whole") surfFactor = 0.52;
    else if (surf === "minced") surfFactor = 1.0;

    let speedPct = 0;
    if (compatible) {
      speedPct = Math.round(100 * baseBoost * tempFactor * phFactor * surfFactor);
    }

    // Bar ve Metin Güncellemesi
    labSpeedBar.style.width = speedPct + "%";
    if (speedPct === 0) {
      labSpeedText.textContent = "Yok (%0)";
      labSpeedBar.style.background = "#ef4444";
    } else if (speedPct < 45) {
      labSpeedText.textContent = "Yavaş (%" + speedPct + ")";
      labSpeedBar.style.background = "#f59e0b";
    } else if (speedPct < 78) {
      labSpeedText.textContent = "Orta–İyi (%" + speedPct + ")";
      labSpeedBar.style.background = "#10b981";
    } else {
      labSpeedText.textContent = "Optimum Hız! (%" + speedPct + ")";
      labSpeedBar.style.background = "linear-gradient(90deg, #10b981, #2dd4bf)";
    }

    // Tüp İçi Partiküller ve Kabarcıklar
    renderTubeVisuals(sub, surf, speedPct, enz === "bile_only" || enz === "bile_lipase");

    // Analiz Metni
    if (!compatible) {
      labAnalysis.className = "lab-analysis-box fail";
      labAnalysis.innerHTML =
        '<div class="lab-analysis-title">❌ Kimyasal Sindirim Gerçekleşmedi</div>' +
        "<p>" + mismatchReason + "</p>";
    } else if (tempFactor === 0) {
      labAnalysis.className = "lab-analysis-box fail";
      labAnalysis.innerHTML =
        '<div class="lab-analysis-title">🌡️ Sıcaklık Engeli — Reaksiyon Durdu</div>' +
        "<p>" + tempWarning + "</p>";
    } else if (phFactor === 0) {
      labAnalysis.className = "lab-analysis-box fail";
      labAnalysis.innerHTML =
        '<div class="lab-analysis-title">🧪 pH Uyuşmazlığı — Enzim Çalışamıyor</div>' +
        "<p>" + phWarning + "</p>";
    } else {
      const cls = speedPct >= 65 ? "success" : "warn";
      const surfNote =
        surf === "minced"
          ? "Substrat ezilmiş/kıyılmış olduğu için yüzey alanı maksimum; enzimler çok hızlı etki ediyor."
          : surf === "whole"
          ? "Besin tek bütün parça halinde olduğu için yüzey alanı dar; mekanik sindirim eksikliği reaksiyonu yavaşlatıyor."
          : "Besin doğranmış durumda; kıyılmış hale getirilirse yüzey alanı artacağı için hız daha da yükselir.";

      labAnalysis.className = "lab-analysis-box " + cls;
      labAnalysis.innerHTML =
        '<div class="lab-analysis-title">✅ Kimyasal Sindirim Devam Ediyor (%' + speedPct + " Hız)</div>" +
        "<p>" + surfNote + "</p>" +
        '<span class="lab-product-tag">🧬 Oluşan Ürün: ' + product + "</span>";
    }
  }

  function renderTubeVisuals(sub, surf, speedPct, hasBile) {
    const subColors = {
      starch: "#fef08a",
      protein: "#fda4af",
      lipid: "#fde047",
      maltose: "#fed7aa"
    };
    const color = subColors[sub] || "#fff";

    let count = 6;
    let size = 16;
    if (surf === "whole") {
      count = 1;
      size = 38;
    } else if (surf === "minced" || (sub === "lipid" && hasBile)) {
      count = 16;
      size = 9;
    }

    let particlesHtml = "";
    for (let i = 0; i < count; i++) {
      const radius = sub === "lipid" ? "50%" : "5px";
      particlesHtml +=
        '<span class="substrate-chunk ' +
        (speedPct > 0 ? "digesting" : "") +
        '" style="width:' + size + "px;height:" + size + "px;background:" + color + ";border-radius:" + radius + '"></span>';
    }
    tubeParticles.innerHTML = particlesHtml;

    const bubbleCount = Math.floor(speedPct / 10);
    let bubblesHtml = "";
    for (let b = 0; b < bubbleCount; b++) {
      const left = 10 + ((b * 17) % 75);
      const bSize = 4 + (b % 5);
      const dur = (1.1 + (b % 4) * 0.35).toFixed(2);
      const delay = ((b * 0.22) % 1.4).toFixed(2);
      bubblesHtml +=
        '<span class="bubble" style="left:' + left + "%;width:" + bSize + "px;height:" + bSize + "px;animation-duration:" + dur + "s;animation-delay:" + delay + 's"></span>';
    }
    tubeBubbles.innerHTML = bubblesHtml;
  }

  evaluateLab();

  // ==============================
  // 5. EMİLİM YOLU OYUNU (KAN vs LENF)
  // ==============================
  const ABS_ITEMS = [
    { id: "glucose", label: "🍬 Glikoz", target: "blood", reason: "Monosakkaritler (glikoz, fruktoz, galaktoz) kan kılcallarıyla emilip Kapı Toplardamarı üzerinden karaciğere gider." },
    { id: "chylomicron", label: "🥑 Şilomikron (Yağ asidi + Gliserol)", target: "lymph", reason: "Yağ asidi ve gliserol epitel hücresinde şilomikrona dönüştürülüp lenf kılcallarına (kilüs borusuna) verilir." },
    { id: "amino", label: "🥩 Amino Asit", target: "blood", reason: "Amino asitler suda çözünür ve villus kan kılcallarına emilerek Kapı Toplardamarına geçer." },
    { id: "vitA", label: "🥕 A Vitamini", target: "lymph", reason: "Yağda çözünen vitaminler (A, D, E, K) lenf kılcalları yoluyla Peke sarnıcı ve Göğüs lenf kanalına taşınır." },
    { id: "vitBC", label: "🍋 B ve C Vitaminleri", target: "blood", reason: "Suda çözünen B ve C vitaminleri doğrudan villus kan kılcallarına emilir." },
    { id: "vitD", label: "☀️ D Vitamini", target: "lymph", reason: "D vitamini yağda çözünen (ADEK) bir vitamindir; lenf yoluyla dolaşıma katılır." },
    { id: "fructose", label: "🍎 Fruktoz & Galaktoz", target: "blood", reason: "Tüm 6 karbonlu monosakkaritler kan kılcalları ile Kapı Toplardamarına geçer." },
    { id: "vitEK", label: "🥬 E ve K Vitaminleri", target: "lymph", reason: "E ve K vitaminleri yağda çözündüğü için lenf kılcalları ile Sol Köprücük Altı Toplardamarından kana karışır." },
    { id: "water", label: "💧 Su ve Mineraller", target: "blood", reason: "Su ve mineraller ağırlıklı olarak kan kılcalları ile doğrudan kan dolaşımına emilir." }
  ];

  const moleculePool = document.getElementById("molecule-pool");
  const absPoolHint = document.getElementById("abs-pool-hint");
  const dropBlood = document.getElementById("drop-blood");
  const dropLymph = document.getElementById("drop-lymph");
  const placedBlood = document.getElementById("placed-blood");
  const placedLymph = document.getElementById("placed-lymph");
  const absCorrectEl = document.getElementById("abs-correct");
  const absStreakEl = document.getElementById("abs-streak");
  const absFeedback = document.getElementById("abs-feedback");
  const btnResetAbs = document.getElementById("btn-reset-abs");

  let remainingMols = [];
  let selectedMolId = null;
  let absCorrect = 0;
  let absStreak = 0;

  function initAbsorptionGame() {
    remainingMols = ABS_ITEMS.slice();
    selectedMolId = remainingMols[0].id;
    absCorrect = 0;
    absStreak = 0;
    absCorrectEl.textContent = "0";
    absStreakEl.textContent = "0";
    placedBlood.innerHTML = "";
    placedLymph.innerHTML = "";
    absFeedback.hidden = true;
    renderMoleculePool();
  }

  function renderMoleculePool() {
    if (remainingMols.length === 0) {
      absPoolHint.textContent = "🎉 Tebrikler! Tüm molekülleri doğru damar yollarına ayırdın!";
      moleculePool.innerHTML = "";
      return;
    }

    absPoolHint.textContent = "👇 Bir molekül seçili — şimdi alttaki Kan veya Lenf kutusuna tıkla (ya da sürükle):";
    moleculePool.innerHTML = remainingMols
      .map(function (item) {
        const sel = item.id === selectedMolId ? "selected" : "";
        return (
          '<button class="mol-token ' +
          sel +
          '" draggable="true" data-id="' +
          item.id +
          '">' +
          item.label +
          "</button>"
        );
      })
      .join("");

    moleculePool.querySelectorAll(".mol-token").forEach(function (btn) {
      btn.addEventListener("click", function () {
        selectedMolId = btn.dataset.id;
        renderMoleculePool();
      });

      btn.addEventListener("dragstart", function (e) {
        selectedMolId = btn.dataset.id;
        if (e.dataTransfer) {
          e.dataTransfer.setData("text/plain", btn.dataset.id);
        }
      });
    });
  }

  function attemptPlaceMolecule(molId, targetZone) {
    const idx = remainingMols.findIndex(function (m) { return m.id === molId; });
    if (idx === -1) return;
    const item = remainingMols[idx];
    const zoneEl = targetZone === "blood" ? dropBlood : dropLymph;

    if (item.target === targetZone) {
      remainingMols.splice(idx, 1);
      absCorrect++;
      absStreak++;
      absCorrectEl.textContent = String(absCorrect);
      absStreakEl.textContent = String(absStreak);

      const chip = document.createElement("span");
      chip.className = "placed-chip";
      chip.textContent = item.label + " ✓";
      (targetZone === "blood" ? placedBlood : placedLymph).appendChild(chip);

      absFeedback.hidden = false;
      absFeedback.className = "abs-feedback ok";
      absFeedback.innerHTML = "<strong>Doğru!</strong> " + item.reason;

      selectedMolId = remainingMols.length > 0 ? remainingMols[0].id : null;
      renderMoleculePool();

      if (remainingMols.length === 0) {
        launchConfetti();
      }
    } else {
      absStreak = 0;
      absStreakEl.textContent = "0";
      zoneEl.classList.remove("shake");
      void zoneEl.offsetWidth;
      zoneEl.classList.add("shake");

      absFeedback.hidden = false;
      absFeedback.className = "abs-feedback err";
      absFeedback.innerHTML = "<strong>Dikkat!</strong> " + item.reason;
    }
  }

  [dropBlood, dropLymph].forEach(function (zone) {
    const target = zone.dataset.target;

    zone.addEventListener("click", function () {
      if (selectedMolId) attemptPlaceMolecule(selectedMolId, target);
    });

    zone.addEventListener("keydown", function (e) {
      if ((e.key === "Enter" || e.key === " ") && selectedMolId) {
        e.preventDefault();
        attemptPlaceMolecule(selectedMolId, target);
      }
    });

    zone.addEventListener("dragover", function (e) {
      e.preventDefault();
      zone.classList.add("drag-over");
    });

    zone.addEventListener("dragleave", function () {
      zone.classList.remove("drag-over");
    });

    zone.addEventListener("drop", function (e) {
      e.preventDefault();
      zone.classList.remove("drag-over");
      const droppedId = (e.dataTransfer && e.dataTransfer.getData("text/plain")) || selectedMolId;
      if (droppedId) attemptPlaceMolecule(droppedId, target);
    });
  });

  btnResetAbs.addEventListener("click", initAbsorptionGame);
  initAbsorptionGame();

  // ==============================
  // 6. ADIM ADIM BESİN PARÇALAYICI SİMÜLATÖR
  // ==============================
  const SIMULATOR_DATA = {
    carb: {
      name: "Karbonhidrat (Nişasta Polimeri)",
      beadColor: "#fbbf24",
      beadLabel: "G",
      chains: [
        [[1, 1, 1, 1, 1, 1, 1, 1]], // Adım 0: Dev nişasta zinciri
        [[1, 1], [1, 1], [1, 1, 1, 1]], // Adım 1: Ağız - Maltoz + Dekstrin
        [[1, 1], [1, 1], [1, 1], [1, 1]], // Adım 2: Duodenum - Pankreatik amilaz
        [[1], [1], [1], [1], [1], [1], [1], [1]] // Adım 3: Villus - 8 serbest Glikoz monomeri!
      ],
      steps: [
        {
          organ: "1. Ağız (Başlangıç)",
          ph: "pH ~7.0",
          enzyme: "Tükürük Amilazı",
          eq: "Nişasta + Su → Maltoz + Dekstrin",
          note: "Glikozit bağlarının bir kısmı kopar; dev nişasta zinciri ikili maltoz ve kısa dekstrin parçalarına bölünür."
        },
        {
          organ: "2. Mide (Duraklama)",
          ph: "pH ~2.0",
          enzyme: "Kimyasal sindirim YOK",
          eq: "Asidik pH amilazı durdurur",
          note: "Midenin güçlü HCl asidi tükürük amilazını denatüre eder; karbonhidrat zincirleri midede değişmeden kalır."
        },
        {
          organ: "3. Onikiparmak Bağırsağı",
          ph: "pH ~8.0",
          enzyme: "Pankreatik Amilaz",
          eq: "Kalan Nişasta → Maltoz İkilileri",
          note: "Pankreastan Wirsung kanalıyla gelen amilaz, parçalanmamış nişastaları da ikili maltoz moleküllerine indirger."
        },
        {
          organ: "4. İnce Bağırsak Villusları",
          ph: "pH ~7.8",
          enzyme: "Maltaz (ve Dekstrinaz)",
          eq: "Maltoz + Su → Glikoz + Glikoz",
          note: "Tüm bağlar koptu! Serbest kalan tekli Glikoz monomerleri kan kılcallarına emilmeye hazır."
        }
      ]
    },
    protein: {
      name: "Protein (Polipeptit Zinciri)",
      beadColor: "#fb7185",
      beadLabel: "AA",
      chains: [
        [[1, 1, 1, 1, 1, 1, 1, 1]],
        [[1, 1, 1, 1], [1, 1, 1, 1]],
        [[1, 1], [1, 1], [1, 1], [1, 1]],
        [[1], [1], [1], [1], [1], [1], [1], [1]]
      ],
      steps: [
        {
          organ: "1. Ağız (Sadece Mekanik)",
          ph: "pH ~7.0",
          enzyme: "Protein enzimi YOK",
          eq: "Peptit bağları sağlam kalır",
          note: "Dişler eti çiğneyerek yüzey alanını büyütür ancak amino asit zinciri hiç kopmadan mideye iner."
        },
        {
          organ: "2. Mide (İlk Kopuş!)",
          ph: "pH ~2.0",
          enzyme: "HCl + Aktif Pepsin",
          eq: "Protein + Su → Polipeptit (Pepton)",
          note: "HCl yardımıyla aktifleşen Pepsin enzimi uzun protein zincirini daha kısa polipeptit parçalarına böler."
        },
        {
          organ: "3. Onikiparmak Bağırsağı",
          ph: "pH ~8.0",
          enzyme: "Tripsin & Kimotripsin",
          eq: "Polipeptit → Tripeptit & Dipeptit",
          note: "Enterokinaz ile aktifleşen pankreas enzimleri zincirleri ikili-üçlü peptitlere kadar küçültür."
        },
        {
          organ: "4. İnce Bağırsak Epiteli",
          ph: "pH ~7.8",
          enzyme: "Aminopeptidaz & Dipeptidaz",
          eq: "Dipeptit + Su → Serbest Amino Asitler",
          note: "Son peptit bağları da koptu! Tekli Amino Asit monomerleri kan kılcallarıyla karaciğere doğru yola çıkar."
        }
      ]
    },
    lipid: {
      name: "Yağ / Trigliserit",
      beadColor: "#34d399",
      beadLabel: "YA",
      chains: [
        [[1, 1, 1, 1, 1, 1]],
        [[1, 1, 1], [1, 1, 1]],
        [[1], [1], [1], [1], [1], [1]],
        [[1], [1], [1], [1], [1], [1]]
      ],
      steps: [
        {
          organ: "1. Ağız & Mide",
          ph: "pH 7.0 → 2.0",
          enzyme: "Kimyasal sindirim YOK",
          eq: "Büyük yağ damlası korunur",
          note: "Yağ molekülleri suyla karışmadığı için büyük damla halinde onikiparmak bağırsağına kadar değişmeden gelir."
        },
        {
          organ: "2. İnce Bağırsak (Safra Etkisi)",
          ph: "pH ~8.0",
          enzyme: "Safra Tuzları (Mekanik!)",
          eq: "Büyük Yağ → Küçük Yağ Damlacıkları",
          note: "Dikkat: Ester bağları henüz kopmadı! Safra sadece büyük yağ kütlesini küçük damlacıklara ayırdı."
        },
        {
          organ: "3. İnce Bağırsak (Lipaz Etkisi)",
          ph: "pH ~8.0",
          enzyme: "Pankreatik Lipaz",
          eq: "Trigliserit + 3 Su → 3 Yağ Asidi + Gliserol",
          note: "Lipaz enzimi ester bağlarını kopardı ve tek adımda Yağ Asidi ile Gliserol monomerlerini açığa çıkardı!"
        },
        {
          organ: "4. Villus → Lenf Kılcalı",
          ph: "pH ~7.8",
          enzyme: "Şilomikron Paketlemesi",
          eq: "Monomerler → Şilomikron → Lenf",
          note: "Monomerler villus hücresinde yeniden birleşip protein kılıfla (şilomikron) sarılarak lenf kılcallarına geçer."
        }
      ]
    }
  };

  const foodButtons = document.querySelectorAll(".food-btn");
  const simulatorContent = document.getElementById("simulator-content");
  let currentFoodKey = "carb";
  let currentSimStep = 0;

  function renderSimulator() {
    const data = SIMULATOR_DATA[currentFoodKey];
    if (!data) return;

    foodButtons.forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.food === currentFoodKey);
    });

    const chainGroups = data.chains[currentSimStep] || data.chains[0];
    const beadsHtml = chainGroups
      .map(function (grp) {
        const inner = grp
          .map(function (_, idx) {
            return (
              '<span class="mol-bead" style="background:' +
              data.beadColor +
              '">' +
              data.beadLabel +
              "</span>" +
              (idx < grp.length - 1 ? '<span class="mol-bond"></span>' : "")
            );
          })
          .join("");
        return '<span class="mol-group">' + inner + "</span>";
      })
      .join("");

    const nextLabel =
      currentSimStep < data.steps.length - 1
        ? "✂️ Bağları Kopar (Adım " + (currentSimStep + 2) + " →)"
        : "↺ Baştan Parçala";

    simulatorContent.innerHTML =
      '<div class="chain-visualizer">' +
      '<div class="chain-top-row">' +
      "<div><h3>" + data.name + "</h3><p style='font-size:13px;color:#cbd5e1'>Aktif Aşama: " + data.steps[currentSimStep].organ + " (" + data.steps[currentSimStep].enzyme + ")</p></div>" +
      '<button id="btn-sim-next" class="btn btn-primary btn-sm">' + nextLabel + "</button>" +
      "</div>" +
      '<div class="chain-beads-stage">' + beadsHtml + "</div>" +
      "</div>" +
      '<div class="sim-timeline">' +
      data.steps
        .map(function (step, i) {
          return (
            '<div class="sim-step-card ' +
            (i === currentSimStep ? "active-step" : "") +
            '" data-step="' +
            i +
            '">' +
            '<div class="sim-step-num">' + (i + 1) + "</div>" +
            "<h4>" + step.organ + "</h4>" +
            '<span class="sim-step-meta">' + step.ph + " • " + step.enzyme + "</span>" +
            '<div class="sim-step-eq">' + step.eq + "</div>" +
            '<p class="muted">' + step.note + "</p>" +
            "</div>"
          );
        })
        .join("") +
      "</div>";

    document.getElementById("btn-sim-next").addEventListener("click", function () {
      currentSimStep = (currentSimStep + 1) % data.steps.length;
      renderSimulator();
    });

    simulatorContent.querySelectorAll(".sim-step-card").forEach(function (card) {
      card.addEventListener("click", function () {
        currentSimStep = Number(card.dataset.step);
        renderSimulator();
      });
    });
  }

  foodButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      currentFoodKey = btn.dataset.food;
      currentSimStep = 0;
      renderSimulator();
    });
  });

  renderSimulator();

  // ==============================
  // 7. SUNUM SLAYTLARI (Sınıf İçi Etkileşimli Soru Kartlarıyla)
  // ==============================
  const SLIDES = [
    {
      tag: "Slayt 1 • Temel Kavramlar",
      title: "Sindirim Nedir? Mekanik vs Kimyasal",
      points: [
        "Polimer besinlerin (nişasta, protein, trigliserit) hücre zarından geçebilecek monomerlere parçalanmasıdır.",
        "<strong>Mekanik Sindirim:</strong> Enzim ve su kullanılmaz; dişler, mide kasları ve safra ile yüzey alanı artırılır.",
        "<strong>Kimyasal Sindirim (Hidroliz):</strong> Su ve sindirim enzimleri kullanılarak kimyasal bağlar koparılır."
      ],
      question: "🤔 Sınıfa Soru: Kimyasal sindirim sırasında hücre ATP harcar mı?",
      answer: "Hayır! Hidroliz tepkimelerinde ATP harcanmaz ve ATP üretilmez; vücut ısısı yeterlidir.",
      callout: "İنسanda sindirim kanal boşluğunda gerçekleştiği için 'hücre dışı sindirim' sınıfına girer."
    },
    {
      tag: "Slayt 2 • Başlangıç",
      title: "Ağız, Yutak ve Yemek Borusu",
      points: [
        "Ağızda hem mekanik (dişler) hem de kimyasal sindirim (tükürük amilazı ile nişasta → maltoz + dekstrin) gerçekleşir.",
        "Yutkunma sırasında <strong>epiglottis</strong> (gırtlak kapağı) soluk borusunu kapatır.",
        "Yemek borusunda sindirim olmaz; <strong>peristaltik hareketle</strong> lokma mideye taşınır."
      ],
      question: "🤔 Sınıfa Soru: Şekerli bir kurabiye yediğimizde ağızda protein ve yağlara ne olur?",
      answer: "Sadece dişlerle fiziksel olarak küçülürler; ağızda protein ve yağları parçalayan hiçbir enzim yoktur!",
      callout: "Tükürük pH'ı ~6.8–7.4 aralığındadır (nötr)."
    },
    {
      tag: "Slayt 3 • Asidik Kese",
      title: "Mide ve Kendini Koruma Mekanizması",
      points: [
        "Mide duvarından kana salgılanan <strong>Gastrin hormonu</strong> mide özsuyu salgısını uyarır.",
        "HCl asidi pH'ı ~2'ye indirir ve pasif <strong>pepsinojeni</strong> aktif <strong>pepsin</strong> enzimine dönüştürür.",
        "Pepsin, proteinleri daha küçük polipeptitlere parçalar; oluşan bulamaca <strong>kimüs</strong> denir."
      ],
      question: "🤔 Sınıfa Soru: Mide et sindirdiği halde kendisi de etten (proteinden) yapılmıştır; neden kendini sindirmez?",
      answer: "1) Pepsinojen pasif salgılanır, 2) Kalın mukus tabakası duvarı kaplar, 3) Epitel hücreleri 3 günde bir yenilenir.",
      callout: "HCl bir enzim değildir; aktivatör ve antiseptik bir inorganik asittir."
    },
    {
      tag: "Slayt 4 • Yardımcı Organlar",
      title: "Karaciğer, Safra Kesesi ve Pankreas",
      points: [
        "Karaciğerin ürettiği <strong>safra</strong>, Koledok kanalıyla onikiparmak bağırsağına dökülür ve yağları mekanik sindirir.",
        "Pankreas özsuyu <strong>Wirsung kanalıyla</strong> Vater kabarcığına gelir (Amilaz, Lipaz, Tripsinojen, Kimotripsinojen, Nükleaz).",
        "Onikiparmak bağırsağından salgılanan <strong>Sekretin</strong> ve <strong>Kolesistokinin</strong> hormonları bu iki organı yönetir."
      ],
      question: "🤔 Sınıfa Soru: Koledok kanalı tıkanırsa ne gözlenir?",
      answer: "Safra bağırsağa akamaz; yağların sindirimi zorlaşır, dışkı rengi açılır ve safra boyaları kana karışarak sarılık (ikter) görülür.",
      callout: "Pankreas bikarbonat iyonu (HCO₃⁻) salgılayarak bağırsak pH'ını ~8'e yükseltir."
    },
    {
      tag: "Slayt 5 • Sindirimin Finali",
      title: "İnce Bağırsak ve Villuslardan Emilim",
      points: [
        "İnce bağırsak epitelinin ürettiği <strong>maltaz, sükraz, laktaz, dipeptidaz</strong> ile tüm besinler monomerlerine ayrılır.",
        "<strong>Kan Kılcalları:</strong> Glikoz, amino asit, su, mineral, B-C vitaminleri → Kapı Toplardamarı → Karaciğer.",
        "<strong>Lenf Kılcalları:</strong> Şilomikron (yağ asidi + gliserol) ve A, D, E, K vitaminleri → Peke sarnıcı → Göğüs lenf kanalı."
      ],
      question: "🤔 Sınıfa Soru: Kan ve lenf yoluyla emilen besinler ilk kez nerede karşılaşır?",
      answer: "Kalbin Sağ Kulakçığında! (Kan yolu Alt Ana Toplardamarla, lenf yolu Üst Ana Toplardamarla sağ kulakçığa dökülür).",
      callout: "Sol köprücük altı toplardamarı, lenfle taşınan yağların kana ilk karıştığı damardır."
    },
    {
      tag: "Slayt 6 • Son Durak",
      title: "Kalın Bağırsak",
      points: [
        "Kimyasal sindirim ve villus yapısı <strong>kesinlikle yoktur</strong>.",
        "Su ve elektrolitlerin geri emilimini tamamlar.",
        "Burada yaşayan mutualist bakteriler <strong>B ve K vitamini</strong> sentezler."
      ],
      question: "🤔 Sınıfa Soru: Kalın bağırsakta su emilimi normalden az veya çok olursa ne olur?",
      answer: "Az emilirse ishal (dehidrasyon riski), aşırı emilirse kabızlık meydana gelir.",
      callout: "Selüloz insan sindirim kanalında sindirilemez ama mukus salgısını uyararak bağırsak sağlığını korur!"
    },
    {
      tag: "Slayt 7 • Karşılaştırma Tablosu",
      title: "Tüm Besinlerin Sindirim Özeti",
      table:
        '<div class="summary-table-wrap"><table class="summary-table">' +
        "<thead><tr><th>Besin Grubu</th><th>Başladığı Yer</th><th>Bittiği Yer</th><th>Monomer</th><th>Emilim Yolu</th></tr></thead>" +
        "<tbody>" +
        "<tr><td><strong>Karbonhidrat</strong></td><td>Ağız (Amilaz)</td><td>İnce bağırsak</td><td>Glikoz, Fruktoz, Galaktoz</td><td>🩸 Kan Kılcalları</td></tr>" +
        "<tr><td><strong>Protein</strong></td><td>Mide (Pepsin)</td><td>İnce bağırsak</td><td>Amino asitler</td><td>🩸 Kan Kılcalları</td></tr>" +
        "<tr><td><strong>Yağ (Lipit)</strong></td><td>İnce bağırsak (Lipaz)</td><td>İnce bağırsak</td><td>Yağ asidi + Gliserol</td><td>💛 Lenf Kılcalları</td></tr>" +
        "</tbody></table></div>",
      callout: "Sunum tamamlandı! Şimdi Deney Tüpü Lab, Emilim Oyunu veya Quiz sekmesine geçebilirsin."
    }
  ];

  const slideViewport = document.getElementById("slide-viewport");
  const slideCounter = document.getElementById("slide-counter");
  const slideProgressFill = document.getElementById("slide-progress-fill");
  const slideDots = document.getElementById("slide-dots");
  const btnPrevSlide = document.getElementById("btn-prev-slide");
  const btnNextSlide = document.getElementById("btn-next-slide");
  let currentSlide = 0;

  function renderSlide(index) {
    currentSlide = Math.max(0, Math.min(SLIDES.length - 1, index));
    const slide = SLIDES[currentSlide];

    slideCounter.textContent = "Slayt " + (currentSlide + 1) + " / " + SLIDES.length;
    slideProgressFill.style.width = (((currentSlide + 1) / SLIDES.length) * 100) + "%";

    const qaHtml = slide.question
      ? '<div class="slide-reveal-box">' +
        "<div><strong>" + slide.question + "</strong></div>" +
        '<button id="btn-reveal-ans" class="reveal-btn">👁 Cevabı Göster</button>' +
        '<div id="reveal-ans-text" class="reveal-answer" hidden>' + slide.answer + "</div>" +
        "</div>"
      : "";

    slideViewport.innerHTML =
      '<span class="slide-tag">' + slide.tag + "</span>" +
      "<h2>" + slide.title + "</h2>" +
      (slide.points
        ? '<ul class="slide-points">' + slide.points.map(function (p) { return "<li>" + p + "</li>"; }).join("") + "</ul>"
        : "") +
      (slide.table || "") +
      qaHtml +
      '<div class="slide-callout"><strong>Önemli:</strong> ' + slide.callout + "</div>";

    const revealBtn = document.getElementById("btn-reveal-ans");
    if (revealBtn) {
      revealBtn.addEventListener("click", function () {
        const ansEl = document.getElementById("reveal-ans-text");
        ansEl.hidden = !ansEl.hidden;
        revealBtn.textContent = ansEl.hidden ? "👁 Cevabı Göster" : "🙈 Cevabı Gizle";
      });
    }

    btnPrevSlide.disabled = currentSlide === 0;
    btnNextSlide.disabled = currentSlide === SLIDES.length - 1;

    slideDots.innerHTML = SLIDES.map(function (_, i) {
      return (
        '<button class="slide-dot ' +
        (i === currentSlide ? "active" : "") +
        '" data-slide="' +
        i +
        '" aria-label="Slayt ' +
        (i + 1) +
        '"></button>'
      );
    }).join("");

    slideDots.querySelectorAll(".slide-dot").forEach(function (dot) {
      dot.addEventListener("click", function () {
        renderSlide(Number(dot.dataset.slide));
      });
    });
  }

  btnPrevSlide.addEventListener("click", function () { renderSlide(currentSlide - 1); });
  btnNextSlide.addEventListener("click", function () { renderSlide(currentSlide + 1); });

  document.addEventListener("keydown", function (e) {
    if (e.key === "l" || e.key === "L") {
      toggleLaser();
      return;
    }
    if (e.key === "Escape" && !villusModal.hidden) {
      closeVillusModal();
      return;
    }
    const slidesActive = document.getElementById("tab-slides").classList.contains("active");
    if (!slidesActive) return;
    if (e.key === "ArrowRight") renderSlide(currentSlide + 1);
    if (e.key === "ArrowLeft") renderSlide(currentSlide - 1);
  });

  renderSlide(0);

  // ==============================
  // 8. BİLGİ YARIŞMASI (10 SORULUK QUIZ)
  // ==============================
  const QUIZ_QUESTIONS = [
    {
      q: "Karbonhidratların kimyasal sindirimi hangi organda ve hangi enzimle başlar?",
      options: ["Mide — Pepsin", "Ağız — Amilaz (Pityalin)", "İnce bağırsak — Maltaz", "Onikiparmak bağırsağı — Lipaz"],
      answer: 1,
      exp: "Tükürükteki amilaz (pityalin) enzimi pişmiş nişasta ve glikojenin kimyasal sindirimini ağızda başlatır."
    },
    {
      q: "Bir deney tüpüne zeytinyağı ve sadece safra sıvısı konulup 37°C'de bekletilirse ne olur?",
      options: [
        "Yağ asidi ve gliserol oluşur, pH düşer",
        "Kimyasal sindirim olmaz, yağ sadece küçük damlacıklara ayrılır",
        "Glikoz monomerleri açığa çıkar",
        "Safra enzimi yüksek pH'ta denatüre olur"
      ],
      answer: 1,
      exp: "Safra bir enzim değildir! Yalnızca mekanik sindirim (emülsifikasyon) yapar; yağ asidi oluşması için lipaz şarttır."
    },
    {
      q: "Midedeki HCl (hidroklorik asit) için aşağıdakilerden hangisi YANLIŞTIR?",
      options: [
        "Pasif pepsinojeni aktif pepsine dönüştürür",
        "Proteinlerdeki peptit bağlarını doğrudan koparan bir enzimdir",
        "Besinlerle gelen mikroorganizmaları öldürür",
        "Pepsin enziminin çalışması için uygun asidik pH (~2) oluşturur"
      ],
      answer: 1,
      exp: "HCl bir enzim değildir; peptit bağlarını doğrudan koparan enzim Pepsin'dir."
    },
    {
      q: "İnce bağırsaktan lenf kılcallarına emilen şilomikron molekülleri, kan dolaşımına İLK KEZ hangi damardan katılır?",
      options: ["Kapı toplardamarı", "Sol köprücük altı toplardamarı", "Alt ana toplardamar", "Karaciğer üstü toplardamarı"],
      answer: 1,
      exp: "Lenf yolu: Kilüs borusu → Peke sarnıcı → Göğüs lenf kanalı → Sol köprücük altı toplardamarı (kana ilk karıştığı yer!)."
    },
    {
      q: "Aşağıdaki enzimlerden hangisi pankreas özsuyunda BULUNMAZ, doğrudan ince bağırsak epitelinden üretilir?",
      options: ["Amilaz", "Lipaz", "Maltaz", "Tripsinojen"],
      answer: 2,
      exp: "Disakkaridazlar (maltaz, sükraz, laktaz) ve enterokinaz pankreastan değil, ince bağırsak bezlerinden üretilir."
    },
    {
      q: "60°C'de kaynatılıp tekrar 37°C'ye soğutulan bir tüpteki pepsin enzimine protein eklendiğinde sindirim olmamasının nedeni nedir?",
      options: ["Aktivasyon enerjisinin yetmemesi", "Enzimin yüksek sıcaklıkta denatüre olması", "Pepsinin bazik ortam istemesi", "ATP eksikliği"],
      answer: 1,
      exp: "Enzimler protein yapılıdır; ~55°C üzerinde üç boyutlu yapıları kalıcı olarak bozulur (denatürasyon)."
    },
    {
      q: "Mideden onikiparmak bağırsağına asidik kimüs geçtiğinde pankreastan bikarbonat (HCO₃⁻) salgılanmasını uyaran hormon hangisidir?",
      options: ["Gastrin", "İnsülin", "Sekretin", "Adrenalin"],
      answer: 2,
      exp: "Sekretin hormonu pankreastan HCO₃⁻ salgılatarak bağırsağı nötralize eder ve karaciğerde safra üretimini uyarır."
    },
    {
      q: "Kalın bağırsakla ilgili aşağıdaki ifadelerden hangisi DOĞRUDUR?",
      options: [
        "İç yüzeyinde bol miktarda villus bulunur",
        "Selülozun kimyasal sindirimini tamamlar",
        "B ve K vitamini sentezleyen mutualist bakterilere ev sahipliği yapar",
        "Yağların lenfe emildiği yerdir"
      ],
      answer: 2,
      exp: "Kalın bağırsakta villus ve kimyasal sindirim yoktur; su/mineral emilimi ile B-K vitamini bakterileri bulunur."
    },
    {
      q: "Hem kan kılcalları hem de lenf kılcalları ile emilen işaretli besin monomerleri ilk kez hangi yapıda bir araya gelir?",
      options: ["Karaciğer", "Peke sarnıcı", "Kalbin sağ kulakçığı", "Mide"],
      answer: 2,
      exp: "Kan yolu Alt Ana Toplardamarla, lenf yolu ise Üst Ana Toplardamarla kalbin Sağ Kulakçığına açılır ve ilk kez orada buluşurlar."
    },
    {
      q: "Kimyasal sindirim (hidroliz) tepkimeleri sırasında aşağıdakilerden hangisi gerçekleşir?",
      options: [
        "ATP harcanır ve su açığa çıkar",
        "ATP harcanmaz, su harcanır ve enzim kullanılır",
        "Yalnızca hücre içinde lizozomda gerçekleşir",
        "Monomerler birleşerek polimer oluşturur"
      ],
      answer: 1,
      exp: "Sindirim bir hidroliz olayıdır: su ve enzim kullanılır, ancak ATP harcanmaz."
    }
  ];

  const quizBody = document.getElementById("quiz-body");
  const quizScoreEl = document.getElementById("quiz-score");
  const quizTotalEl = document.getElementById("quiz-total");
  const quizStreakBadge = document.getElementById("quiz-streak-badge");
  const quizProgressFill = document.getElementById("quiz-progress-fill");

  let quizIndex = 0;
  let quizScore = 0;
  let quizStreak = 0;
  let quizAnswered = false;

  quizTotalEl.textContent = String(QUIZ_QUESTIONS.length);

  function renderQuizQuestion() {
    if (quizIndex >= QUIZ_QUESTIONS.length) {
      quizProgressFill.style.width = "100%";
      const pct = Math.round((quizScore / QUIZ_QUESTIONS.length) * 100);
      if (pct >= 80) launchConfetti();

      let msg = "Muhteşem! Sınavdaki tüm sindirim sistemi sorularını rahatlıkla çözebilecek seviyedesin.";
      if (pct < 50) msg = "Güzel deneme! Deney Tüpü Lab ve Emilim Oyunu sekmelerinde biraz pratik yapıp tekrar deneyebilirsin.";
      else if (pct < 80) msg = "Çok iyi gidiyorsun! İnce detayları tekrar edip 10'da 10 yapabilirsin.";

      quizBody.innerHTML =
        '<div class="quiz-result">' +
        '<div class="quiz-result-score">' + quizScore + " / " + QUIZ_QUESTIONS.length + "</div>" +
        "<h3>Başarı Oranın: %" + pct + "</h3>" +
        '<p class="muted" style="max-width:480px">' + msg + "</p>" +
        '<button id="btn-retry-quiz" class="btn btn-primary" style="margin-top:8px">↺ Testi Yeniden Başlat</button>' +
        "</div>";

      document.getElementById("btn-retry-quiz").addEventListener("click", function () {
        quizIndex = 0;
        quizScore = 0;
        quizStreak = 0;
        quizScoreEl.textContent = "0";
        quizStreakBadge.textContent = "🔥 Seri: 0";
        renderQuizQuestion();
      });
      return;
    }

    const item = QUIZ_QUESTIONS[quizIndex];
    quizAnswered = false;
    quizProgressFill.style.width = (((quizIndex + 1) / QUIZ_QUESTIONS.length) * 100) + "%";

    quizBody.innerHTML =
      '<p class="muted" style="margin-bottom:8px">Soru ' + (quizIndex + 1) + " / " + QUIZ_QUESTIONS.length + "</p>" +
      '<div class="quiz-question-text">' + item.q + "</div>" +
      '<div class="quiz-options">' +
      item.options
        .map(function (opt, i) {
          return (
            '<button class="quiz-option" data-index="' +
            i +
            '"><strong>' +
            String.fromCharCode(65 + i) +
            ")</strong> " +
            opt +
            "</button>"
          );
        })
        .join("") +
      "</div>" +
      '<div id="quiz-feedback-area"></div>' +
      '<button id="btn-next-q" class="btn btn-primary" hidden>' +
      (quizIndex === QUIZ_QUESTIONS.length - 1 ? "Sonucu Gör →" : "Sonraki Soru →") +
      "</button>";

    const options = quizBody.querySelectorAll(".quiz-option");
    const feedbackArea = document.getElementById("quiz-feedback-area");
    const nextBtn = document.getElementById("btn-next-q");

    options.forEach(function (optBtn) {
      optBtn.addEventListener("click", function () {
        if (quizAnswered) return;
        quizAnswered = true;
        const chosen = Number(optBtn.dataset.index);
        const isCorrect = chosen === item.answer;

        options.forEach(function (b, i) {
          b.disabled = true;
          if (i === item.answer) b.classList.add("correct");
          else if (i === chosen && !isCorrect) b.classList.add("wrong");
        });

        if (isCorrect) {
          quizScore++;
          quizStreak++;
          quizScoreEl.textContent = String(quizScore);
        } else {
          quizStreak = 0;
        }
        quizStreakBadge.textContent = "🔥 Seri: " + quizStreak;

        feedbackArea.innerHTML =
          '<div class="quiz-feedback ' +
          (isCorrect ? "correct" : "wrong") +
          '"><strong>' +
          (isCorrect ? "Doğru! 🎉" : "Yanlış!") +
          "</strong> " +
          item.exp +
          "</div>";

        nextBtn.hidden = false;
      });
    });

    nextBtn.addEventListener("click", function () {
      quizIndex++;
      renderQuizQuestion();
    });
  }

  renderQuizQuestion();
})();
