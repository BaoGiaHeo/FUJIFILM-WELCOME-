(() => {
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const toast=$("#toast");let toastTimer;
const showToast=m=>{if(!toast)return;toast.textContent=m;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400)};
const translations={
vi:{navHome:"Trang chủ",navExplore:"Khám phá",navFilm:"Màu phim",navProfile:"Hồ sơ",discover:"Khám phá thiết kế",exploreMore:"Khám phá",scroll:"CUỘN ĐỂ KHÁM PHÁ",heroKicker:"BIỂU TƯỢNG THƯỜNG NHẬT, ĐƯỢC TÁI ĐỊNH NGHĨA",heroEdition:"TRẢI NGHIỆM NHIẾP ẢNH",heroDesc:"Một góc nhìn khác. Một nhịp điệu chậm hơn. Khám phá thế giới qua tinh thần nhiếp ảnh Fujifilm.",exploreTitle:"Không chỉ là<br><em>một chiếc máy ảnh.</em>",exploreLead:"Một trải nghiệm được tạo nên từ thiết kế cổ điển, công nghệ hiện đại và cảm xúc của từng khung hình.",featureLens:"Chất ảnh có cá tính.",featureLensDesc:"Ống kính góc rộng cố định, cảm giác ngắm chụp trực quan và tinh thần ảnh đường phố.",featureFilm:"Màu sắc kể chuyện.",featureFilmDesc:"Khám phá 17 mô phỏng màu phim cùng lớp hạt và ánh sáng analog.",featureView:"Nhìn theo cách của bạn.",featureViewDesc:"Thiết kế kính ngắm và trải nghiệm trực quan lấy cảm hứng từ dòng X100.",exploreNote:"MỘT LỜI TRI ÂN KỸ THUẬT SỐ CHO TƯ DUY ANALOG.",filmTitle:"17 sắc thái<br><em>cảm xúc.</em>",filmDesc:"Từ màu sắc trung thực đến những tông màu hoài niệm. Mỗi mô phỏng là một cách kể chuyện riêng.",chooseFilm:"Khám phá màu phim",profileOverline:"NGƯỜI ĐỨNG SAU ỐNG KÍNH",profileDesc:"Không gian cá nhân dành cho kết nối, sáng tạo và hành trình khám phá hình ảnh.",profileNote:"Theo dõi TikTok để xem thêm nội dung và cập nhật mới.",manageProfile:"Quản lý hồ sơ",footerLine:"Một trải nghiệm nhiếp ảnh lấy cảm hứng từ tinh thần Fujifilm.",backTop:"LÊN ĐẦU TRANG ↑"},
en:{navHome:"Home",navExplore:"Explore",navFilm:"Film",navProfile:"Profile",discover:"Explore the design",exploreMore:"Explore",scroll:"SCROLL TO EXPLORE",heroKicker:"THE EVERYDAY ICON, REIMAGINED",heroEdition:"A PHOTOGRAPHY EXPERIENCE",heroDesc:"A different point of view. A slower rhythm. Discover the world through the spirit of Fujifilm photography.",exploreTitle:"More than<br><em>a camera.</em>",exploreLead:"An experience shaped by classic design, modern technology and the feeling inside every frame.",featureLens:"Character in every image.",featureLensDesc:"A fixed wide-angle lens, an intuitive shooting experience and a street-photography spirit.",featureFilm:"Color tells a story.",featureFilmDesc:"Explore 17 film looks with grain texture and analog light.",featureView:"See it your way.",featureViewDesc:"Viewfinder design and intuitive experiences inspired by the X100 series.",exploreNote:"A DIGITAL HOMAGE TO AN ANALOG MINDSET.",filmTitle:"17 ways to<br><em>feel color.</em>",filmDesc:"From faithful color to nostalgic tones. Every simulation tells a different story.",chooseFilm:"Explore film looks",profileOverline:"THE PERSON BEHIND THE LENS",profileDesc:"A personal space for connection, creativity and the ongoing exploration of images.",profileNote:"Follow TikTok for more content and updates.",manageProfile:"Manage profile",footerLine:"A photography experience inspired by the spirit of Fujifilm.",backTop:"BACK TO TOP ↑"}};
let language=localStorage.getItem("x100vi-language")||"vi";
const applyLanguage=()=>{document.documentElement.lang=language;$$("[data-i18n]").forEach(n=>{const v=translations[language][n.dataset.i18n];if(v)n.innerHTML=v});$("#languageCurrent").textContent=language==="vi"?"VI":"EN";$("#languageNext").textContent=language==="vi"?"EN":"VI";$("#languageToggle").setAttribute("aria-label",language==="vi"?"Switch to English":"Chuyển sang tiếng Việt");$("#languageToggle").title=language==="vi"?"Switch language":"Chuyển ngôn ngữ";if(typeof renderFilmDetail==="function")renderFilmDetail(selectedFilm)};
$("#languageToggle").addEventListener("click",()=>{language=language==="vi"?"en":"vi";localStorage.setItem("x100vi-language",language);applyLanguage()});
document.body.classList.add("dark-theme");
const intro=$("#intro");if(sessionStorage.getItem("x100vi-intro-seen"))intro.classList.add("is-done");else{const bar=$("#introProgressBar"),out=$("#introProgressText"),start=performance.now();const tick=now=>{const p=Math.min(1,(now-start)/3000);bar.style.width=(p*100)+"%";out.value=String(Math.round(p*100)).padStart(2,"0")+"%";if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);setTimeout(()=>{intro.classList.add("is-done");sessionStorage.setItem("x100vi-intro-seen","1")},3000)}
const header=$("#siteHeader"),updateHeader=()=>header.classList.toggle("scrolled",scrollY>24);addEventListener("scroll",updateHeader,{passive:true});updateHeader();
const links=$$(".desktop-nav a"),sections=["home","explore","film","profile"].map(id=>document.getElementById(id)).filter(Boolean);if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id))}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(s=>observer.observe(s))}
const menu=$("#mobileMenu"),menuButton=$("#menuToggle"),closeMenu=()=>{if(!menu||!menuButton)return;menu.classList.remove("open");menu.setAttribute("aria-hidden","true");menu.inert=true;menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Mở menu");document.body.classList.remove("menu-is-open")};
if(menu&&menuButton){
 menuButton.addEventListener("click",()=>{const opening=!menu.classList.contains("open");if(opening){menu.classList.add("open");menu.inert=false;menu.setAttribute("aria-hidden","false");menuButton.setAttribute("aria-expanded","true");menuButton.setAttribute("aria-label","Đóng menu");document.body.classList.add("menu-is-open")}else closeMenu()});
 $("#mobileMenuClose")?.addEventListener("click",closeMenu);
 $$("#mobileMenu a").forEach(a=>a.addEventListener("click",closeMenu));
 menu.addEventListener("click",e=>{if(e.target===menu)closeMenu()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.classList.contains("open"))closeMenu()});
}
const slogans=["THE ART OF SEEING","EVERY FRAME, A STORY","BEYOND THE LENS","YOUR VISION. YOUR WORLD."];let si=0;setInterval(()=>{si=(si+1)%slogans.length;const el=$("#sloganText");if(el){el.textContent=slogans[si];$(".slogan-index").textContent=String(si+1).padStart(2,"0")+" / 04"}},4500);
const profileData={phone:"+84 763 173 978",zalo:"https://zalo.me/g/tt9c4s4k7ayjmvl3pp7o",leica:"https://beacons.ai/baoaka09",tiktok:"https://www.tiktok.com/@baoyeming1?_r=1&_t=ZS-9C4M9J836mI"};
const applyProfile=()=>{const p=profileData.phone,z=profileData.zalo,l=profileData.leica,t=profileData.tiktok;$("#phoneLink").href="tel:"+p.replace(/[^+\\d]/g,"");$("#phoneText").textContent=p;$("#zaloLink").href=z;$("#leicaLink").href=l;$("#tiktokLink").href=t};
applyProfile();

const filmProfiles=[
["PROVIA / STANDARD","Màu tự nhiên, cân bằng và trung thực; giữ sắc độ gần với mắt nhìn.","Natural, balanced and faithful color with a true-to-life look.","ĐA DỤNG · ẢNH HẰNG NGÀY","VERSATILE · EVERYDAY"],
["VELVIA / VIVID","Màu rực rỡ, bão hòa cao, tương phản mạnh; làm thiên nhiên nổi bật.","Rich, highly saturated color and punchy contrast; makes landscapes pop.","PHONG CẢNH · THIÊN NHIÊN","LANDSCAPES · NATURE"],
["ASTIA / SOFT","Màu dịu, chuyển sắc mềm, giữ tông da nhẹ nhàng và tự nhiên.","Soft color and gentle gradation with natural-looking skin tones.","CHÂN DUNG · ÁNH SÁNG MỀM","PORTRAITS · SOFT LIGHT"],
["CLASSIC CHROME","Tông trầm, giảm bão hòa, tương phản rõ; gợi cảm giác ảnh tư liệu.","Muted color and defined contrast with a documentary, editorial feel.","ĐƯỜNG PHỐ · DU LỊCH","STREET · TRAVEL"],
["REALA ACE","Màu cân bằng, chuyển sắc mượt và độ trung thực cao, linh hoạt nhiều bối cảnh.","Balanced, faithful color with smooth tonal gradation for varied scenes.","ĐA DỤNG · ÁNH SÁNG HỖN HỢP","VERSATILE · MIXED LIGHT"],
["PRO NEG. HI","Tương phản rõ hơn, sắc độ chắc và chiều sâu mạnh; hợp chân dung có khối.","Stronger contrast and defined tones that give portraits more depth.","CHÂN DUNG · ÁNH SÁNG TƯƠNG PHẢN","PORTRAITS · CONTRAST"],
["PRO NEG. STD","Tương phản thấp, chuyển sắc mềm và tông da mượt, tinh tế.","Lower contrast and smooth gradation for subtle, refined skin tones.","CHÂN DUNG · STUDIO","PORTRAITS · STUDIO"],
["CLASSIC NEGATIVE","Màu hoài cổ, vùng sáng ấm, vùng tối có sắc xanh và tương phản cá tính.","Retro color, warm highlights and cool shadows with distinctive contrast.","ĐƯỜNG PHỐ · ĐỜI THƯỜNG","STREET · EVERYDAY"],
["NOSTALGIC NEGATIVE","Vùng sáng vàng hổ phách, bóng đổ sâu và màu dịu như ký ức phim cũ.","Amber highlights, deep shadows and gentle color with a nostalgic mood.","DU LỊCH · HOÀNG HÔN","TRAVEL · GOLDEN HOUR"],
["ETERNA / CINEMA","Màu trầm, tương phản thấp, dải sáng rộng; cảm giác điện ảnh nhẹ nhàng.","Muted color, low contrast and wide tonal latitude for a cinematic look.","VIDEO · KỂ CHUYỆN","VIDEO · STORYTELLING"],
["ETERNA BLEACH BYPASS","Bão hòa thấp, tương phản cao, sắc bạc lạnh và không khí gai góc.","Low saturation, high contrast and cool silvery tones for a dramatic mood.","ĐÔ THỊ · CẢNH TỐI","URBAN · MOODY SCENES"],
["ACROS","Đen trắng giàu chi tiết, chuyển sắc mượt và độ sâu vùng tối tốt.","Detailed monochrome with smooth gradation and rich shadow depth.","KIẾN TRÚC · CHÂN DUNG","ARCHITECTURE · PORTRAITS"],
["ACROS + YE FILTER","Đen trắng với vàng lọc: bầu trời tối hơn, độ tách bạch rõ hơn.","Yellow-filter monochrome: darkens skies and adds tonal separation.","PHONG CẢNH · MÂY TRỜI","LANDSCAPES · CLOUDS"],
["ACROS + R FILTER","Đen trắng với đỏ lọc: bầu trời tối mạnh, hiệu ứng tương phản ấn tượng.","Red-filter monochrome: strongly darkens skies for dramatic contrast.","PHONG CẢNH · KIẾN TRÚC","LANDSCAPES · ARCHITECTURE"],
["ACROS + G FILTER","Đen trắng với xanh lá lọc: làm nổi sắc độ lá và tông da sáng hơn.","Green-filter monochrome: brings out foliage tones and brightens some skin values.","CÂY CỐI · CHÂN DUNG","FOLIAGE · PORTRAITS"],
["MONOCHROME","Đen trắng cổ điển, nhấn vào ánh sáng, hình khối và kết cấu.","Classic black and white focused on light, form and texture.","TỐI GIẢN · KIẾN TRÚC","MINIMAL · ARCHITECTURE"],
["SEPIA","Đơn sắc nâu ấm, cảm giác hoài cổ như ảnh in lưu trữ.","Warm brown monochrome with an archival, vintage-photo feeling.","ẢNH KỶ NIỆM · HOÀI CỔ","MEMORIES · VINTAGE"]
];
const filmPalettes=[
["#d8c9a5","#8f9d91","#6d7771","#b8b0a0"],["#e2b34d","#4d8061","#287e89","#c66d3c"],["#e4bba5","#d9a88f","#8c9a9b","#b8c4b6"],["#b69a75","#667c78","#394d50","#d0b99a"],["#d8c6a6","#a7aa8d","#788b87","#b47d62"],["#d9a98d","#9a6b59","#647b78","#c9b89b"],["#e0c6b4","#c4a99d","#9baaa2","#d4d0c3"],["#d19a67","#8d7559","#526b68","#b7a17b"],["#d9a36f","#b9784c","#655b4c","#d2bd94"],["#a5a18a","#6f7b73","#455c5c","#c5bda8"],["#a9a9a1","#6d7474","#3f4a4d","#c1b9a8"],["#e0e0d6","#a5aaa5","#555e5d","#252a2a"],["#e2e0d2","#a9aaa1","#666e70","#303b3d"],["#e4e0d3","#a5a6a2","#4d555d","#202a34"],["#e3ded2","#aeb5a5","#6d7869","#3d4642"],["#e3e3dc","#a5a9a8","#606768","#25292a"],["#c8a77d","#9e7b58","#72553d","#46392f"]
];
let selectedFilm=0;
function renderFilmDetail(index){selectedFilm=index;const item=filmProfiles[index],pal=filmPalettes[index];if(!item)return;$("#filmDetailEyebrow").textContent=(language==="vi"?"ĐẶC TÍNH MÀU / ":"COLOR CHARACTER / ")+String(index+1).padStart(2,"0");$("#filmDetailTone").textContent=language==="vi"?(index>=11?"ĐƠN SẮC":"MÀU SẮC"):(index>=11?"MONOCHROME":"COLOR");$("#filmDetailName").textContent=item[0];$("#filmDetailDesc").textContent=language==="vi"?item[1]:item[2];$("#filmDetailUse").textContent=(language==="vi"?"PHÙ HỢP: ":"BEST FOR: ")+(language==="vi"?item[3]:item[4]);$("#filmDetailSwatches").querySelectorAll("i").forEach((el,i)=>el.style.background=pal[i]);$$("#filmList span").forEach((el,i)=>{el.classList.toggle("selected",i===index);el.setAttribute("aria-pressed",String(i===index))})}
$$(".film-list span").forEach((el,index)=>{el.setAttribute("role","button");el.setAttribute("tabindex","0");el.setAttribute("aria-pressed","false");el.addEventListener("click",()=>renderFilmDetail(index));el.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();renderFilmDetail(index)}})});

renderFilmDetail(0);
applyLanguage();

/* Scroll choreography: subtle, cinematic, and mobile-friendly */
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduceMotion&&"IntersectionObserver"in window){
 const revealNodes=$$(".section-heading,.feature-card,.film-copy,.film-list span,.profile-portrait,.profile-copy,.explore-bottom,.hero-footnote,.hero-slogan");
 revealNodes.forEach((node,i)=>{node.classList.add("reveal-ready");node.style.setProperty("--reveal-delay",Math.min(i%5,4)*85+"ms")});
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-revealed");revealObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -45px 0px"});
 revealNodes.forEach(node=>revealObserver.observe(node));
 const filmRows=$$("#filmList span");filmRows.forEach((node,i)=>node.style.setProperty("--film-index",i));
}
if(!reduceMotion&&window.matchMedia("(pointer:fine)").matches){
 const hero=$("#heroArt");
 if(hero){let frame=0;hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>hero.style.setProperty("--pointer-x",(x*10).toFixed(2)+"px"));hero.style.setProperty("--pointer-y",(y*-8).toFixed(2)+"px")});hero.addEventListener("pointerleave",()=>{hero.style.setProperty("--pointer-x","0px");hero.style.setProperty("--pointer-y","0px")})}
}

if("serviceWorker"in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(e=>console.warn("Service worker:",e)));
})();