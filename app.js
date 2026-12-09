(() => {
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const toast=$("#toast");let toastTimer;
const showToast=m=>{if(!toast)return;toast.textContent=m;toast.classList.add("show");clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.remove("show"),2400)};
const translations={
vi:{navHome:"Trang chủ",navExplore:"Khám phá",navFilm:"Màu phim",navProfile:"Hồ sơ",discover:"Khám phá thiết kế",exploreMore:"Khám phá",scroll:"CUỘN ĐỂ KHÁM PHÁ",heroKicker:"BIỂU TƯỢNG THƯỜNG NHẬT, ĐƯỢC TÁI ĐỊNH NGHĨA",heroEdition:"TRẢI NGHIỆM NHIẾP ẢNH",heroDesc:"Một góc nhìn khác. Một nhịp điệu chậm hơn. Khám phá thế giới qua tinh thần nhiếp ảnh Fujifilm.",exploreTitle:"Không chỉ là<br><em>một chiếc máy ảnh.</em>",exploreLead:"Một trải nghiệm được tạo nên từ thiết kế cổ điển, công nghệ hiện đại và cảm xúc của từng khung hình.",featureLens:"Chất ảnh có cá tính.",featureLensDesc:"Ống kính góc rộng cố định, cảm giác ngắm chụp trực quan và tinh thần ảnh đường phố.",featureFilm:"Màu sắc kể chuyện.",featureFilmDesc:"Khám phá 17 mô phỏng màu phim cùng lớp hạt và ánh sáng analog.",featureView:"Nhìn theo cách của bạn.",featureViewDesc:"Thiết kế kính ngắm và trải nghiệm trực quan lấy cảm hứng từ dòng X100.",exploreNote:"MỘT LỜI TRI ÂN KỸ THUẬT SỐ CHO TƯ DUY ANALOG.",filmTitle:"17 sắc thái<br><em>cảm xúc.</em>",filmDesc:"Từ màu sắc trung thực đến những tông màu hoài niệm. Mỗi mô phỏng là một cách kể chuyện riêng.",chooseFilm:"Khám phá màu phim",profileOverline:"NGƯỜI ĐỨNG SAU ỐNG KÍNH",profileDesc:"Không gian cá nhân dành cho kết nối, sáng tạo và hành trình khám phá hình ảnh.",profileNote:"Theo dõi TikTok để xem thêm nội dung và cập nhật mới.",manageProfile:"Quản lý hồ sơ",footerLine:"Một trải nghiệm nhiếp ảnh lấy cảm hứng từ tinh thần Fujifilm.",backTop:"LÊN ĐẦU TRANG ↑"},
en:{navHome:"Home",navExplore:"Explore",navFilm:"Film",navProfile:"Profile",discover:"Explore the design",exploreMore:"Explore",scroll:"SCROLL TO EXPLORE",heroKicker:"THE EVERYDAY ICON, REIMAGINED",heroEdition:"A PHOTOGRAPHY EXPERIENCE",heroDesc:"A different point of view. A slower rhythm. Discover the world through the spirit of Fujifilm photography.",exploreTitle:"More than<br><em>a camera.</em>",exploreLead:"An experience shaped by classic design, modern technology and the feeling inside every frame.",featureLens:"Character in every image.",featureLensDesc:"A fixed wide-angle lens, an intuitive shooting experience and a street-photography spirit.",featureFilm:"Color tells a story.",featureFilmDesc:"Explore 17 film looks with grain texture and analog light.",featureView:"See it your way.",featureViewDesc:"Viewfinder design and intuitive experiences inspired by the X100 series.",exploreNote:"A DIGITAL HOMAGE TO AN ANALOG MINDSET.",filmTitle:"17 ways to<br><em>feel color.</em>",filmDesc:"From faithful color to nostalgic tones. Every simulation tells a different story.",chooseFilm:"Explore film looks",profileOverline:"THE PERSON BEHIND THE LENS",profileDesc:"A personal space for connection, creativity and the ongoing exploration of images.",profileNote:"Follow TikTok for more content and updates.",manageProfile:"Manage profile",footerLine:"A photography experience inspired by the spirit of Fujifilm.",backTop:"BACK TO TOP ↑"}};
let language=localStorage.getItem("x100vi-language")||"vi";
const applyLanguage=()=>{document.documentElement.lang=language;$$("[data-i18n]").forEach(n=>{const v=translations[language][n.dataset.i18n];if(v)n.innerHTML=v});$("#languageToggle").textContent=language==="vi"?"EN":"VI"};
$("#languageToggle").addEventListener("click",()=>{language=language==="vi"?"en":"vi";localStorage.setItem("x100vi-language",language);applyLanguage()});applyLanguage();
document.body.classList.add("dark-theme");
const intro=$("#intro");if(sessionStorage.getItem("x100vi-intro-seen"))intro.classList.add("is-done");else{const bar=$("#introProgressBar"),out=$("#introProgressText"),start=performance.now();const tick=now=>{const p=Math.min(1,(now-start)/3000);bar.style.width=(p*100)+"%";out.value=String(Math.round(p*100)).padStart(2,"0")+"%";if(p<1)requestAnimationFrame(tick)};requestAnimationFrame(tick);setTimeout(()=>{intro.classList.add("is-done");sessionStorage.setItem("x100vi-intro-seen","1")},3000)}
const header=$("#siteHeader"),updateHeader=()=>header.classList.toggle("scrolled",scrollY>24);addEventListener("scroll",updateHeader,{passive:true});updateHeader();
const links=$$(".desktop-nav a"),sections=["home","explore","film","profile"].map(id=>document.getElementById(id)).filter(Boolean);if("IntersectionObserver"in window){const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle("active",a.hash==="#"+e.target.id))}),{rootMargin:"-35% 0px -55% 0px"});sections.forEach(s=>observer.observe(s))}
const menu=$("#mobileMenu"),menuButton=$("#menuToggle"),closeMenu=()=>{if(!menu||!menuButton)return;menu.classList.remove("open");menu.setAttribute("aria-hidden","true");menu.inert=true;menuButton.setAttribute("aria-expanded","false");menuButton.setAttribute("aria-label","Mở menu");document.body.classList.remove("menu-is-open")};
if(menu&&menuButton){
 menuButton.addEventListener("click",()=>{const opening=!menu.classList.contains("open");if(opening){menu.classList.add("open");menu.inert=false;menu.setAttribute("aria-hidden","false");menuButton.setAttribute("aria-expanded","true");menuButton.setAttribute("aria-label","Đóng menu");document.body.classList.add("menu-is-open")}else closeMenu()});
 $("#mobileMenuClose")?.addEventListener("click",closeMenu);
 $("#mobileMenu a").forEach(a=>a.addEventListener("click",closeMenu));
 menu.addEventListener("click",e=>{if(e.target===menu)closeMenu()});
 document.addEventListener("keydown",e=>{if(e.key==="Escape"&&menu.classList.contains("open"))closeMenu()});
}
const slogans=["THE ART OF SEEING","EVERY FRAME, A STORY","BEYOND THE LENS","YOUR VISION. YOUR WORLD."];let si=0;setInterval(()=>{si=(si+1)%slogans.length;const el=$("#sloganText");if(el){el.textContent=slogans[si];$(".slogan-index").textContent=String(si+1).padStart(2,"0")+" / 04"}},4500);
const profileData={phone:"+84 763 173 978",zalo:"https://zalo.me/g/tt9c4s4k7ayjmvl3pp7o",leica:"https://beacons.ai/baoaka09",tiktok:"https://www.tiktok.com/@baoyeming1?_r=1&_t=ZS-9C4M9J836mI"};
const applyProfile=()=>{const p=profileData.phone,z=profileData.zalo,l=profileData.leica,t=profileData.tiktok;$("#phoneLink").href="tel:"+p.replace(/[^+\\d]/g,"");$("#phoneText").textContent=p;$("#zaloLink").href=z;$("#leicaLink").href=l;$("#tiktokLink").href=t};
applyProfile();

/* Scroll choreography: subtle, cinematic, and mobile-friendly */
const reduceMotion=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if(!reduceMotion&&"IntersectionObserver"in window){
 const revealNodes=$(".section-heading,.feature-card,.film-copy,.film-list span,.profile-portrait,.profile-copy,.explore-bottom,.hero-footnote,.hero-slogan");
 revealNodes.forEach((node,i)=>{node.classList.add("reveal-ready");node.style.setProperty("--reveal-delay",Math.min(i%5,4)*85+"ms")});
 const revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("is-revealed");revealObserver.unobserve(entry.target)}}),{threshold:.12,rootMargin:"0px 0px -45px 0px"});
 revealNodes.forEach(node=>revealObserver.observe(node));
 const filmRows=$("#filmList span");filmRows.forEach((node,i)=>node.style.setProperty("--film-index",i));
}
if(!reduceMotion&&window.matchMedia("(pointer:fine)").matches){
 const hero=$("#heroArt");
 if(hero){let frame=0;hero.addEventListener("pointermove",e=>{const r=hero.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;cancelAnimationFrame(frame);frame=requestAnimationFrame(()=>hero.style.setProperty("--pointer-x",(x*10).toFixed(2)+"px"));hero.style.setProperty("--pointer-y",(y*-8).toFixed(2)+"px")});hero.addEventListener("pointerleave",()=>{hero.style.setProperty("--pointer-x","0px");hero.style.setProperty("--pointer-y","0px")})}
}

if("serviceWorker"in navigator&&location.protocol.startsWith("http"))addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(e=>console.warn("Service worker:",e)));
})();