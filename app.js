(() => {
  "use strict";
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const toast = $("#toast");
  let toastTimer;
  const showToast = (message) => {
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };

  const translations = {
    vi: {
      navHome:"Trang chủ",navExplore:"Khám phá",navStudio:"Camera Studio",navProfile:"Hồ sơ",
      heroKicker:"THE EVERYDAY ICON, REIMAGINED",heroEdition:"A PHOTOGRAPHY EXPERIENCE",
      heroDesc:"Một góc nhìn khác. Một nhịp điệu chậm hơn. Khám phá thế giới qua tinh thần nhiếp ảnh Fujifilm.",
      openStudio:"Mở Camera Studio",exploreMore:"Khám phá",scroll:"CUỘN ĐỂ KHÁM PHÁ",
      exploreTitle:"Không chỉ là<br><em>một chiếc máy ảnh.</em>",exploreLead:"Một trải nghiệm được tạo nên từ thiết kế cổ điển, công nghệ hiện đại và cảm xúc của từng khung hình.",
      featureLens:"Chất ảnh có cá tính.",featureLensDesc:"Ống kính góc rộng cố định, cảm giác ngắm chụp trực quan và tinh thần ảnh đường phố.",
      featureFilm:"Màu sắc kể chuyện.",featureFilmDesc:"Khám phá 17 mô phỏng màu phim cùng lớp hạt và ánh sáng analog.",
      featureView:"Nhìn theo cách của bạn.",featureViewDesc:"Chuyển đổi phong cách kính ngắm và tự làm chủ từng thông số.",
      exploreNote:"A DIGITAL HOMAGE TO AN ANALOG MINDSET.",tryStudio:"Trải nghiệm Camera Studio",
      studioTitle:"Your pocket<br><em>viewfinder.</em>",studioLead:"Biến camera điện thoại thành một không gian thử nghiệm phong cách ảnh phim. Cho phép truy cập camera khi bạn sẵn sàng.",
      cameraStandby:"CHỜ CAMERA",cameraReady:"SẴN SÀNG CHO KHUNG HÌNH CỦA BẠN",cameraPermission:"Bật camera để xem hình ảnh trực tiếp",
      viewfinder:"VIEWFINDER",focusMode:"FOCUS MODE",manualFocus:"Lấy nét thủ công",filmSimulation:"FILM SIMULATION",
      exposureControls:"THÔNG SỐ PHƠI SÁNG",creativeTools:"CÔNG CỤ SÁNG TẠO",flash:"Flash",filmGrain:"Hạt phim",grid:"Lưới",
      startCamera:"Bật camera",cameraFootnote:"Camera chỉ hoạt động sau khi bạn cấp quyền. Ảnh được xử lý ngay trên thiết bị.",
      yourFrames:"Những khung hình của bạn",galleryHint:"Ảnh chụp sẽ xuất hiện ở đây. Chúng được giữ trong phiên làm việc hiện tại.",galleryEmpty:"Chưa có khung hình nào.",
      filmTitle:"17 ways to<br><em>feel color.</em>",filmDesc:"Từ màu sắc trung thực đến những tông màu hoài niệm. Chọn một mô phỏng và để cảm xúc dẫn đường.",chooseFilm:"Chọn film simulation",
      profileOverline:"THE PERSON BEHIND THE LENS",profileDesc:"Một không gian cá nhân dành cho những kết nối, sáng tạo và hành trình khám phá hình ảnh.",
      profileNote:"Các liên kết mạng xã hội khác sẽ được bổ sung khi có URL chính thức.",manageProfile:"Quản lý Profile",managerTitle:"Profile Manager",managerDescription:"Cập nhật thông tin cá nhân và liên kết của bạn.",managerPhone:"Số điện thoại",managerSocials:"MẠNG XÃ HỘI",saveProfile:"Lưu trên thiết bị này",exportProfile:"Xuất JSON",managerLocal:"Lưu trong trình duyệt hiện tại. Để cập nhật cho mọi khách truy cập, chỉnh sửa source trong GitHub và commit thay đổi.",profileSaved:"Đã lưu Profile trên thiết bị này.",configExported:"Đã xuất file cấu hình Profile.",footerLine:"Một trải nghiệm nhiếp ảnh lấy cảm hứng từ tinh thần Fujifilm.",backTop:"LÊN ĐẦU TRANG ↑",
      permissionDenied:"Chưa thể mở camera. Hãy kiểm tra quyền camera của trình duyệt.",cameraUnsupported:"Trình duyệt không hỗ trợ camera trực tiếp. Bạn có thể tải ảnh lên để thử film.",
      cameraOn:"CAMERA LIVE",cameraOff:"CAMERA ĐÃ TẮT",captureDone:"Đã lưu khung hình vào bộ sưu tập.",uploadImage:"Đã tải ảnh vào viewfinder.",flashOn:"Đã bật flash mô phỏng.",flashOff:"Đã tắt flash.",soundOn:"Đã bật âm thanh ambient.",soundOff:"Đã tắt âm thanh.",
      photoError:"Không thể xử lý ảnh này. Hãy thử một ảnh khác.",focusLocked:"Đã khóa nét.",torchUnavailable:"Thiết bị không hỗ trợ đèn flash phần cứng; đã dùng flash mô phỏng."
    },
    en: {
      navHome:"Home",navExplore:"Explore",navStudio:"Camera Studio",navProfile:"Profile",
      heroKicker:"THE EVERYDAY ICON, REIMAGINED",heroEdition:"A PHOTOGRAPHY EXPERIENCE",
      heroDesc:"A different point of view. A slower rhythm. Discover the world through the spirit of Fujifilm photography.",
      openStudio:"Open Camera Studio",exploreMore:"Explore",scroll:"SCROLL TO EXPLORE",
      exploreTitle:"More than<br><em>a camera.</em>",exploreLead:"An experience shaped by classic design, modern technology and the feeling inside every frame.",
      featureLens:"Character in every image.",featureLensDesc:"A fixed wide-angle lens, an intuitive shooting experience and a street-photography spirit.",
      featureFilm:"Color tells a story.",featureFilmDesc:"Explore 17 film looks with grain texture and analog light.",
      featureView:"See it your way.",featureViewDesc:"Switch viewfinder styles and take control of your shooting settings.",
      exploreNote:"A DIGITAL HOMAGE TO AN ANALOG MINDSET.",tryStudio:"Enter Camera Studio",
      studioTitle:"Your pocket<br><em>viewfinder.</em>",studioLead:"Turn your phone camera into a space to experiment with film-inspired looks. Camera access starts only when you are ready.",
      cameraStandby:"CAMERA STANDBY",cameraReady:"READY FOR YOUR FRAME",cameraPermission:"Enable the camera to see a live view",
      viewfinder:"VIEWFINDER",focusMode:"FOCUS MODE",manualFocus:"Manual focus",filmSimulation:"FILM SIMULATION",
      exposureControls:"EXPOSURE CONTROLS",creativeTools:"CREATIVE TOOLS",flash:"Flash",filmGrain:"Film grain",grid:"Grid",
      startCamera:"Start camera",cameraFootnote:"Camera access starts only after permission is granted. Images are processed on your device.",
      yourFrames:"Your frames",galleryHint:"Captured photos appear here and stay in this session.",galleryEmpty:"No frames yet.",
      filmTitle:"17 ways to<br><em>feel color.</em>",filmDesc:"From faithful color to nostalgic tones. Choose a simulation and let the feeling lead.",chooseFilm:"Choose a film simulation",
      profileOverline:"THE PERSON BEHIND THE LENS",profileDesc:"A personal space for connection, creativity and the ongoing exploration of images.",
      profileNote:"More social links will be added when their official URLs are available.",manageProfile:"Manage Profile",managerTitle:"Profile Manager",managerDescription:"Update your contact details and social links.",managerPhone:"Phone number",managerSocials:"SOCIAL LINKS",saveProfile:"Save on this device",exportProfile:"Export JSON",managerLocal:"Saved in this browser only. To publish changes for every visitor, edit the source in GitHub and commit the update.",profileSaved:"Profile saved on this device.",configExported:"Profile configuration exported.",footerLine:"A photography experience inspired by the spirit of Fujifilm.",backTop:"BACK TO TOP ↑",
      permissionDenied:"Camera access failed. Check your browser's camera permission.",cameraUnsupported:"Live camera is not supported here. Upload an image to explore the film looks.",
      cameraOn:"CAMERA LIVE",cameraOff:"CAMERA OFF",captureDone:"Frame saved to your gallery.",uploadImage:"Image loaded into the viewfinder.",flashOn:"Simulated flash enabled.",flashOff:"Flash disabled.",soundOn:"Ambient sound enabled.",soundOff:"Sound muted.",
      photoError:"Could not process this image. Please try another one.",focusLocked:"Focus locked.",torchUnavailable:"Hardware flash is unavailable; simulated flash is ready."
    }
  };
  let language = localStorage.getItem("x100vi-language") || "vi";
  const applyLanguage = () => {
    document.documentElement.lang = language;
    $$("[data-i18n]").forEach(node => {
      const key = node.dataset.i18n;
      if (translations[language][key]) node.innerHTML = translations[language][key];
    });
    $("#languageToggle").textContent = language === "vi" ? "EN" : "VI";
  };
  $("#languageToggle").addEventListener("click", () => {
    language = language === "vi" ? "en" : "vi";
    localStorage.setItem("x100vi-language", language);
    applyLanguage();
  });
  applyLanguage();

  const themeToggle = $("#themeToggle");
  const savedTheme = localStorage.getItem("x100vi-theme");
  if (savedTheme === "light") document.body.classList.add("light-theme");
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    localStorage.setItem("x100vi-theme", document.body.classList.contains("light-theme") ? "light" : "dark");
  });

  const intro = $("#intro");
  const introSeen = sessionStorage.getItem("x100vi-intro-seen");
  if (introSeen) intro.classList.add("is-done");
  else {
    const progressText = $("#introProgressText");
    const progressBar = $("#introProgressBar");
    const startedAt = performance.now();
    const animateProgress = now => {
      const progress = Math.min(1, (now - startedAt) / 3450);
      if (progressText) progressText.value = String(Math.round(progress * 100)).padStart(2,"0") + "%";
      if (progressBar) progressBar.style.width = (progress * 100) + "%";
      if (progress < 1) requestAnimationFrame(animateProgress);
    };
    requestAnimationFrame(animateProgress);
    setTimeout(() => {
      intro.classList.add("is-done");
      sessionStorage.setItem("x100vi-intro-seen", "1");
    }, 3450);
  }

  const header = $("#siteHeader");
  const updateHeader = () => header.classList.toggle("scrolled", window.scrollY > 30);
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();
  const navLinks = $$(".desktop-nav a");
  const sections = ["home","explore","studio","profile"].map(id => document.getElementById(id));
  if ("IntersectionObserver" in window) {
    const navObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id));
      });
    }, { rootMargin:"-35% 0px -55% 0px" });
    sections.forEach(section => section && navObserver.observe(section));
  }

  const menu = $("#mobileMenu");
  const closeMenu = () => { menu.classList.remove("open"); menu.setAttribute("aria-hidden","true"); };
  $("#menuToggle").addEventListener("click", () => { menu.classList.add("open"); menu.setAttribute("aria-hidden","false"); });
  $("#mobileMenuClose").addEventListener("click", closeMenu);
  $$("#mobileMenu a").forEach(link => link.addEventListener("click", closeMenu));

  const slogans = ["THE ART OF SEEING","EVERY FRAME, A STORY","BEYOND THE LENS","YOUR VISION. YOUR WORLD."];
  let sloganIndex = 0;
  setInterval(() => {
    sloganIndex = (sloganIndex + 1) % slogans.length;
    const text = $("#sloganText");
    text.style.animation = "none";
    void text.offsetWidth;
    text.textContent = slogans[sloganIndex];
    text.style.animation = "";
    $(".slogan-index").textContent = String(sloganIndex + 1).padStart(2,"0") + " / 04";
  }, 4300);

  const heroArt = $("#heroArt");
  if (heroArt && matchMedia("(pointer:fine)").matches) {
    heroArt.addEventListener("pointermove", event => {
      const rect = heroArt.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      heroArt.querySelector(".camera-stage").style.setProperty("--px", (x * 7) + "deg");
      heroArt.querySelector(".camera-stage").style.setProperty("--py", (y * -6) + "deg");
      heroArt.querySelector(".camera-stage").style.transform = "rotateY(" + (x * 7) + "deg) rotateX(" + (y * -6) + "deg)";
    });
    heroArt.addEventListener("pointerleave", () => heroArt.querySelector(".camera-stage").style.transform = "");
  }
  window.addEventListener("deviceorientation", event => {
    if (!event.gamma && !event.beta) return;
    const stage = $(".camera-stage");
    if (!stage || window.scrollY > window.innerHeight * .8) return;
    const x = Math.max(-8, Math.min(8, event.gamma || 0)) * .35;
    const y = Math.max(-8, Math.min(8, (event.beta || 0) - 35)) * -.25;
    stage.style.transform = "rotateY(" + x + "deg) rotateX(" + y + "deg)";
  }, { passive:true });

  // Original synthesized ambient sound: no external audio track or third-party music.
  let audioContext = null;
  let ambientNodes = [];
  let soundEnabled = false;
  const soundButton = $("#soundToggle");
  const stopAmbient = () => {
    ambientNodes.forEach(node => { try { node.stop(); } catch (_) {} });
    ambientNodes = [];
    if (audioContext) audioContext.suspend().catch(() => {});
  };
  const startAmbient = async () => {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) { showToast("Audio is not supported in this browser."); return; }
    if (!audioContext) audioContext = new AudioCtx();
    await audioContext.resume();
    const master = audioContext.createGain();
    master.gain.value = .018;
    master.connect(audioContext.destination);
    [110,164.81,220].forEach((frequency,index) => {
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = index === 1 ? "triangle" : "sine";
      oscillator.frequency.value = frequency;
      oscillator.detune.value = index * 4 - 4;
      gain.gain.value = index === 0 ? .48 : .18;
      oscillator.connect(gain);
      gain.connect(master);
      oscillator.start();
      ambientNodes.push(oscillator);
    });
    ambientNodes.push({ stop:() => { try { master.disconnect(); } catch (_) {} } });
  };
  soundButton.addEventListener("click", async () => {
    soundEnabled = !soundEnabled;
    soundButton.classList.toggle("active", soundEnabled);
    if (soundEnabled) { await startAmbient(); showToast(translations[language].soundOn); }
    else { stopAmbient(); showToast(translations[language].soundOff); }
  });

  const video = $("#liveVideo");
  const canvas = $("#previewCanvas");
  const placeholder = $("#screenPlaceholder");
  const screen = $("#viewfinderScreen");
  const status = $("#cameraStatusText");
  const statusWrap = $(".console-status");
  const cameraLed = $("#cameraStatusLed");
  const focusBox = $("#focusBox");
  const filmSelect = $("#filmSelect");
  const galleryItems = $("#galleryItems");
  let stream = null;
  let uploadedImage = null;
  let flashEnabled = false;
  let grainEnabled = true;
  let selectedFocus = "AF-S";
  let viewfinderMode = "EVF";
  let captureCount = 0;
  const filters = {
    "PROVIA / STANDARD":"saturate(1.02) contrast(1.02) brightness(1)",
    "VELVIA / VIVID":"saturate(1.65) contrast(1.12) brightness(1.01)",
    "ASTIA / SOFT":"saturate(1.12) contrast(.91) brightness(1.04)",
    "CLASSIC CHROME":"saturate(.72) contrast(1.14) sepia(.08)",
    "REALA ACE":"saturate(1.08) contrast(1.1) brightness(1.01)",
    "PRO NEG. HI":"saturate(.82) contrast(1.2) brightness(1.02)",
    "PRO NEG. STD":"saturate(.75) contrast(.94) brightness(1.04)",
    "CLASSIC NEGATIVE":"saturate(1.14) contrast(1.22) sepia(.12)",
    "NOSTALGIC NEGATIVE":"saturate(.88) contrast(.93) sepia(.2) brightness(1.04)",
    "ETERNA / CINEMA":"saturate(.66) contrast(.88) brightness(1.05)",
    "ETERNA BLEACH BYPASS":"saturate(.38) contrast(1.42) brightness(1.02)",
    "ACROS":"grayscale(1) contrast(1.2)",
    "ACROS + YE FILTER":"grayscale(1) sepia(.16) contrast(1.24) brightness(1.07)",
    "ACROS + R FILTER":"grayscale(1) contrast(1.5) brightness(.94)",
    "ACROS + G FILTER":"grayscale(1) sepia(.06) contrast(1.08) brightness(1.04)",
    "MONOCHROME":"grayscale(1) contrast(1.06)",
    "SEPIA":"sepia(.82) saturate(.75) contrast(.94)"
  };
  const selectedFilm = () => filmSelect.value.toUpperCase();
  const getFilmFilter = () => filters[selectedFilm()] || filters["PROVIA / STANDARD"];
  const updateFilm = () => {
    const filter = getFilmFilter();
    if (stream) video.style.filter = filter;
    if (uploadedImage) drawUploadedPreview();
    $("#screenFilm").textContent = selectedFilm().replace(" / STANDARD","");
  };
  filmSelect.addEventListener("change", updateFilm);
  const updateSettings = () => {
    $("#screenIso").textContent = "ISO " + $("#isoDial").value;
    $("#screenShutter").textContent = $("#shutterDial").value;
    $("#screenAperture").textContent = $("#apertureDial").value;
    $("#screenEv").textContent = $("#evDial").value;
    $(".rotary-control").forEach(control => {
      const select = $("#" + control.dataset.select);
      const knob = $("[data-rotate]",control);
      const output = $("output",knob);
      const maxIndex = Math.max(1,select.options.length - 1);
      knob.style.setProperty("--dial-angle",(-135 + (select.selectedIndex / maxIndex) * 270) + "deg");
      output.textContent = select.value;
    });
  };
  ["isoDial","shutterDial","apertureDial","evDial"].forEach(id => $("#" + id).addEventListener("change", updateSettings));
  $(".rotary-control").forEach(control => {
    const select = $("#" + control.dataset.select);
    const step = direction => {
      select.selectedIndex = (select.selectedIndex + direction + select.options.length) % select.options.length;
      select.dispatchEvent(new Event("change",{bubbles:true}));
    };
    $("[data-step]",control).forEach(button => button.addEventListener("click",() => step(Number(button.dataset.step))));
    $("[data-rotate]",control).addEventListener("click",() => step(1));
  });
  updateSettings();

  const setCameraStatus = (live) => {
    status.textContent = live ? translations[language].cameraOn : translations[language].cameraOff;
    statusWrap.classList.toggle("is-live", live);
    cameraLed.style.background = live ? "#9fb99a" : "#6d756f";
    placeholder.hidden = live || !!uploadedImage;
  };
  const stopCamera = () => {
    if (stream) stream.getTracks().forEach(track => track.stop());
    stream = null;
    video.srcObject = null;
    video.classList.remove("is-visible");
    setCameraStatus(false);
  };
  const startCamera = async () => {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      showToast(translations[language].cameraUnsupported);
      $("#photoInput").click();
      return;
    }
    try {
      stopCamera();
      uploadedImage = null;
      canvas.classList.remove("is-visible");
      const preferred = { video:{ facingMode:{ ideal:"environment" }, width:{ ideal:1920 }, height:{ ideal:1080 } }, audio:false };
      stream = await navigator.mediaDevices.getUserMedia(preferred);
      video.srcObject = stream;
      video.style.filter = getFilmFilter();
      await video.play();
      video.classList.add("is-visible");
      placeholder.hidden = true;
      setCameraStatus(true);
      updateFilm();
      showToast(translations[language].cameraOn);
    } catch (error) {
      console.warn("Camera access:", error);
      setCameraStatus(false);
      if (error && (error.name === "NotAllowedError" || error.name === "PermissionDeniedError")) showToast(translations[language].permissionDenied);
      else showToast(translations[language].cameraUnsupported);
    }
  };
  $("#startCamera").addEventListener("click", () => {
    if (stream) { stopCamera(); placeholder.hidden = false; showToast(translations[language].cameraOff); }
    else startCamera();
  });

  const setFocusMode = (mode) => {
    selectedFocus = mode;
    $$("#focusModes button").forEach(button => button.classList.toggle("active", button.dataset.focus === mode));
    $("#focusRange").disabled = mode !== "MF";
    if (mode === "MF") showToast("MF — " + (language === "vi" ? "Xoay thanh trượt để lấy nét." : "Move the slider to focus."));
  };
  $$("#focusModes button").forEach(button => button.addEventListener("click", () => setFocusMode(button.dataset.focus)));
  $("#focusRange").addEventListener("input", event => {
    $("#focusValue").value = event.target.value;
    if (selectedFocus === "MF") video.style.transform = "scale(" + (1 + Math.abs(Number(event.target.value) - 50) / 900) + ")";
  });
  $("#focusRange").disabled = true;
  const placeFocus = event => {
    if (event.target.closest(".studio-controls,.studio-actions")) return;
    const rect = screen.getBoundingClientRect();
    const x = event.clientX - rect.left, y = event.clientY - rect.top;
    focusBox.style.left = x + "px";
    focusBox.style.top = y + "px";
    focusBox.classList.add("focus-active");
    focusBox.classList.remove("focus-locked");
    if (selectedFocus === "AF-S" || selectedFocus === "AF-C") {
      setTimeout(() => {
        focusBox.classList.add("focus-locked");
        if (selectedFocus === "AF-S") showToast(translations[language].focusLocked);
      }, 320);
    }
    if (selectedFocus === "MF") showToast(language === "vi" ? "Chế độ MF — điều chỉnh thanh Manual Focus." : "MF mode — adjust the Manual Focus slider.");
  };
  screen.addEventListener("pointerdown", placeFocus);

  $$("#viewfinderModes button").forEach(button => button.addEventListener("click", () => {
    viewfinderMode = button.dataset.view;
    $$("#viewfinderModes button").forEach(item => item.classList.toggle("active", item === button));
    screen.classList.toggle("ovf-mode", viewfinderMode === "OVF");
    if (viewfinderMode === "OVF") showToast("OVF — Optical Viewfinder simulation");
  }));
  $("#flashToggle").addEventListener("click", async () => {
    flashEnabled = !flashEnabled;
    $("#flashToggle").classList.toggle("active", flashEnabled);
    if (flashEnabled && stream) {
      const track = stream.getVideoTracks()[0];
      const capabilities = track && track.getCapabilities ? track.getCapabilities() : {};
      if (capabilities.torch) {
        try { await track.applyConstraints({ advanced:[{ torch:true }] }); } catch (_) { showToast(translations[language].torchUnavailable); }
      } else showToast(translations[language].torchUnavailable);
    }
    if (!flashEnabled && stream) {
      const track = stream.getVideoTracks()[0];
      if (track && track.getCapabilities && track.getCapabilities().torch) {
        try { await track.applyConstraints({ advanced:[{ torch:false }] }); } catch (_) {}
      }
    }
    if (flashEnabled) showToast(translations[language].flashOn);
    else showToast(translations[language].flashOff);
  });
  $("#grainToggle").addEventListener("click", () => {
    grainEnabled = !grainEnabled;
    $("#grainToggle").classList.toggle("active", grainEnabled);
    $("#screenFilmOverlay").classList.toggle("no-grain", !grainEnabled);
  });
  $("#gridToggle").addEventListener("click", () => {
    $("#gridToggle").classList.toggle("active");
    $("#screenGrid").classList.toggle("visible");
  });

  const drawGrain = (context, width, height, strength) => {
    if (!grainEnabled || width * height > 6000000) return;
    const imageData = context.getImageData(0,0,width,height);
    const data = imageData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (Math.random() - .5) * strength;
      data[i] = Math.max(0,Math.min(255,data[i] + noise));
      data[i+1] = Math.max(0,Math.min(255,data[i+1] + noise));
      data[i+2] = Math.max(0,Math.min(255,data[i+2] + noise));
    }
    context.putImageData(imageData,0,0);
  };
  const drawSource = (source, width, height) => {
    const context = canvas.getContext("2d", { willReadFrequently:true });
    // Cap output size for fast processing and reasonable memory use on mobile devices.
    const scale = Math.min(1, 2400 / Math.max(width,height));
    const outputWidth = Math.max(1, Math.round(width * scale));
    const outputHeight = Math.max(1, Math.round(height * scale));
    canvas.width = outputWidth;
    canvas.height = outputHeight;
    context.filter = getFilmFilter();
    const sourceRatio = source.videoWidth ? source.videoWidth / source.videoHeight : source.naturalWidth / source.naturalHeight;
    const targetRatio = outputWidth / outputHeight;
    let sx = 0, sy = 0, sw = source.videoWidth || source.naturalWidth, sh = source.videoHeight || source.naturalHeight;
    if (sourceRatio > targetRatio) { sw = sh * targetRatio; sx = ((source.videoWidth || source.naturalWidth) - sw) / 2; }
    else { sh = sw / targetRatio; sy = ((source.videoHeight || source.naturalHeight) - sh) / 2; }
    context.drawImage(source,sx,sy,sw,sh,0,0,outputWidth,outputHeight);
    context.filter = "none";
    try { drawGrain(context,outputWidth,outputHeight,grainEnabled ? 22 : 0); } catch (error) { console.warn("Grain layer skipped:",error); }
    return canvas;
  };
  const drawUploadedPreview = () => {
    if (!uploadedImage) return;
    drawSource(uploadedImage,uploadedImage.naturalWidth,uploadedImage.naturalHeight);
    canvas.classList.add("is-visible");
    video.classList.remove("is-visible");
    placeholder.hidden = true;
  };
  $("#uploadButton").addEventListener("click", () => $("#photoInput").click());
  $("#photoInput").addEventListener("change", event => {
    const file = event.target.files && event.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) { showToast(translations[language].photoError); return; }
    stopCamera();
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      uploadedImage = image;
      drawUploadedPreview();
      showToast(translations[language].uploadImage);
      URL.revokeObjectURL(url);
      event.target.value = "";
    };
    image.onerror = () => { URL.revokeObjectURL(url); showToast(translations[language].photoError); };
    image.src = url;
  });

  const capture = () => {
    let source = null;
    if (stream && video.readyState >= 2) source = video;
    else if (uploadedImage) source = uploadedImage;
    if (!source) { showToast(language === "vi" ? "Hãy bật camera hoặc tải ảnh lên trước." : "Start the camera or upload an image first."); return; }
    const width = source.videoWidth || source.naturalWidth;
    const height = source.videoHeight || source.naturalHeight;
    if (!width || !height) return;
    try {
      const result = drawSource(source,width,height);
      const flash = $("#screenFlash");
      if (flashEnabled) {
        flash.classList.remove("fire"); void flash.offsetWidth; flash.classList.add("fire");
      }
      const burn = $("#filmBurn");
      if (burn) { burn.classList.remove("fire"); void burn.offsetWidth; burn.classList.add("fire"); }
      result.toBlob(blob => {
        if (!blob) { showToast(translations[language].photoError); return; }
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "X100VI-" + new Date().toISOString().replace(/[:.]/g,"-") + ".jpg";
        document.body.appendChild(link); link.click(); link.remove();
        const thumb = document.createElement("img");
        thumb.src = url; thumb.className = "gallery-thumb"; thumb.alt = "Captured X100VI film simulation frame";
        galleryItems.prepend(thumb);
        const empty = $(".gallery-empty"); if (empty) empty.remove();
        captureCount += 1;
        $(".gallery-strip .section-index").textContent = "YOUR FRAMES / " + String(captureCount).padStart(2,"0");
        showToast(translations[language].captureDone);
      }, "image/jpeg", .94);
    } catch (error) { console.error(error); showToast(translations[language].photoError); }
  };
  $("#captureButton").addEventListener("click", capture);
  updateFilm();
  setCameraStatus(false);


  // Profile Manager: local browser edits plus JSON export for source updates.
  const defaultProfile = {
    phone:"+84 763 173 978",
    zalo:"https://zalo.me/g/tt9c4s4k7ayjmvl3pp7o",
    leica:"https://beacons.ai/baoaka09",
    facebook:"",instagram:"",tiktok:""
  };
  let profileData = { ...defaultProfile };
  try {
    const storedProfile = JSON.parse(localStorage.getItem("x100vi-profile") || "{}");
    profileData = { ...defaultProfile, ...storedProfile };
  } catch (error) { console.warn("Profile preferences could not be read:",error); }
  const safeExternalUrl = value => {
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:" ? url.href : "";
    } catch (_) { return ""; }
  };
  const applyProfile = () => {
    const phoneDigits = String(profileData.phone || "").replace(/[^+0-9]/g,"");
    $("#phoneLink").href = phoneDigits ? "tel:" + phoneDigits : "#profile";
    $("#phoneText").textContent = profileData.phone || "Add phone number";
    $("#zaloLink").href = safeExternalUrl(profileData.zalo) || "#profile";
    $("#leicaLink").href = safeExternalUrl(profileData.leica) || "#profile";
    const socialItems = [
      ["facebookLink",profileData.facebook],
      ["instagramLink",profileData.instagram],
      ["tiktokLink",profileData.tiktok]
    ];
    let visibleSocials = 0;
    socialItems.forEach(([id,url]) => {
      const anchor = $("#" + id);
      const validUrl = safeExternalUrl(url);
      anchor.hidden = !validUrl;
      if (validUrl) { anchor.href = validUrl; visibleSocials += 1; }
    });
    $("#socialEmpty").hidden = visibleSocials > 0;
  };
  const editor = $("#profileEditor");
  const fillProfileForm = () => {
    $("#editPhone").value = profileData.phone || "";
    $("#editZalo").value = profileData.zalo || "";
    $("#editLeica").value = profileData.leica || "";
    $("#editFacebook").value = profileData.facebook || "";
    $("#editInstagram").value = profileData.instagram || "";
    $("#editTiktok").value = profileData.tiktok || "";
  };
  const closeProfileEditor = () => { editor.hidden = true; document.body.classList.remove("editor-open"); };
  $("#profileEditButton").addEventListener("click", () => {
    fillProfileForm();
    editor.hidden = false;
    document.body.classList.add("editor-open");
  });
  $("#profileEditorClose").addEventListener("click", closeProfileEditor);
  editor.addEventListener("click", event => { if (event.target === editor) closeProfileEditor(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape" && !editor.hidden) closeProfileEditor(); });
  $("#profileEditorForm").addEventListener("submit", event => {
    event.preventDefault();
    profileData = {
      phone:$("#editPhone").value.trim(),
      zalo:$("#editZalo").value.trim(),
      leica:$("#editLeica").value.trim(),
      facebook:$("#editFacebook").value.trim(),
      instagram:$("#editInstagram").value.trim(),
      tiktok:$("#editTiktok").value.trim()
    };
    try { localStorage.setItem("x100vi-profile",JSON.stringify(profileData)); }
    catch (error) { showToast("Browser storage is unavailable. Export the JSON instead."); }
    applyProfile();
    closeProfileEditor();
    showToast(translations[language].profileSaved);
  });
  $("#exportProfile").addEventListener("click", () => {
    fillProfileForm();
    const config = {
      phone:$("#editPhone").value.trim(),zalo:$("#editZalo").value.trim(),leica:$("#editLeica").value.trim(),
      facebook:$("#editFacebook").value.trim(),instagram:$("#editInstagram").value.trim(),tiktok:$("#editTiktok").value.trim()
    };
    const blob = new Blob([JSON.stringify(config,null,2)],{type:"application/json"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = "baoaka06-profile-config.json";
    document.body.appendChild(link); link.click(); link.remove();
    setTimeout(() => URL.revokeObjectURL(url),1000);
    showToast(translations[language].configExported);
  });
  applyProfile();

  if ("serviceWorker" in navigator && location.protocol.startsWith("http")) {
    window.addEventListener("load", () => navigator.serviceWorker.register("./sw.js").catch(error => console.warn("Service worker:",error)));
  }
})();