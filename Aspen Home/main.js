// ========== main.js - ملف عام لجميع صفحات الموقع ==========

// ========== الترجمة واللغة ==========
const translations = {
    en: {
        welcome: "🏠 WELCOME TO ASPEN HOME",
        myaccount: "MY ACCOUNT",
        aboutus: "ABOUT US",
        wishlist: "MY WISHLIST",
        login: "LOG IN",
        register: "REGISTER",
        home: "🏠 HOME",
        mattresses: "MATTRESSES ▼",
        pillows: "PILLOWS",
        bedbase: "BED BASE & HEADBOARD",
        bedding: "BEDDING",
        allcategories: "All Categories",
        search: "Search...",
        heroTitle: "Aspen Home",
        heroSubtitle: "Luxury Bedding & Mattresses",
        logout: "🚪 Logout",
        welcomeBack: "Welcome",
        emptyCart: "Cart is empty! Add products first",
        total: "Total: ",
        latexTitle: "Natural rubber",
        latexTitleSpan: '"Latex"',
        latexText1: 'Natural rubber "Latex" is produced from plants and is classified as a polymer.',
        latexText2: 'Natural rubber is one of the most important polymers. It is used in medical devices, <strong>Mattresses, pillows</strong>, and more.',
        expertBtn: "💬 Talk to a sleep expert",
        welcomeMessage: "Hello! How can I help you today?"
    },
    ar: {
        welcome: "🏠 مرحباً بكم في اسبن هوم",
        myaccount: "حسابي",
        aboutus: "من نحن",
        wishlist: "قائمة الرغبات",
        login: "تسجيل دخول",
        register: "إنشاء حساب",
        home: "🏠 الرئيسية",
        mattresses: "الفرشات ▼",
        pillows: "المخدات",
        bedbase: "قاعدة ورأسيات التخت",
        bedding: "المفارش",
        allcategories: "جميع الأقسام",
        search: "بحث...",
        heroTitle: "اسبن هوم",
        heroSubtitle: "فرشات ومفروشات فاخرة",
        logout: "🚪 تسجيل خروج",
        welcomeBack: "أهلاً",
        emptyCart: "سلة التسوق فارغة! أضف منتجات أولاً",
        total: "المجموع: ",
        latexTitle: "المطاط الطبيعي",
        latexTitleSpan: '"اللاتكس"',
        latexText1: 'المطاط الطبيعي "اللاتكس" يتم إنتاجه من النباتات ويصنف على أنه بوليمر.',
        latexText2: 'المطاط الطبيعي هو أحد أهم البوليمرات. يستخدم في الأجهزة الطبية، <strong>المراتب والمخدات</strong>، وغيرها.',
        expertBtn: "💬 تحدث مع خبير النوم",
        welcomeMessage: "مرحباً! كيف أقدر أساعدك اليوم؟"
    }
};

let currentLanguage = localStorage.getItem("language") || "en";

// ========== نظام السلة ==========
let cart = JSON.parse(localStorage.getItem('aspenCart')) || [];

function saveCart() {
    localStorage.setItem('aspenCart', JSON.stringify(cart));
    updateCartDisplay();
}

function updateCartDisplay() {
    const count = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);
    const countSpan = document.getElementById('count');
    if(countSpan) countSpan.innerText = count;
    
    const itemsContainer = document.getElementById("items");
    const totalSpan = document.getElementById("total");
    if(itemsContainer) {
        let total = 0;
        let html = "";
        cart.forEach((item, i) => {
            total += item.price * (item.quantity || 1);
            html += `<li>${item.name} ${item.size ? `(${item.size})` : ''} x${item.quantity || 1} - ${(item.price * (item.quantity || 1)).toFixed(2)} دينار <button onclick="removeItem(${i})">❌</button></li>`;
        });
        itemsContainer.innerHTML = html;
        if(totalSpan) totalSpan.innerText = translations[currentLanguage].total + total.toFixed(2) + " دينار";
    }
}

function removeItem(i) {
    cart.splice(i, 1);
    saveCart();
}

function goToCheckout() {
    if(cart.length === 0) {
        alert(translations[currentLanguage].emptyCart);
        return;
    }
    window.location.href = "checkout.html";
}

function orderWhatsApp() {
    if(cart.length === 0) {
        alert(translations[currentLanguage].emptyCart);
        return;
    }
    let message = "🛍️ طلب جديد من Aspen Home:%0A";
    cart.forEach(item => {
        message += `${item.name} x${item.quantity || 1} - ${(item.price * (item.quantity || 1)).toFixed(2)} دينار%0A`;
    });
    window.open("https://wa.me/962797713850?text=" + message);
}

function talkToExpert() {
    window.open("https://wa.me/962797713850?text=Hello%2C%20I%20need%20help%20with%20Aspen%20Home%20products");
}

function subscribeNewsletter() {
    const email = document.getElementById('newsletterEmail');
    if(email && email.value) {
        alert(`Thank you for subscribing! ${email.value}`);
        email.value = '';
    } else if(email) {
        alert('Please enter your email address');
    }
}

// ========== القائمة المنسدلة (تعمل في كل الصفحات) ==========
function setupDropdown() {
    const mattressesBtn = document.getElementById('mattressesBtn');
    const mattressesDropdown = document.getElementById('mattressesDropdown');
    
    if (mattressesBtn && mattressesDropdown) {
        // إزالة أي مستمعين قديمين
        const newBtn = mattressesBtn.cloneNode(true);
        mattressesBtn.parentNode.replaceChild(newBtn, mattressesBtn);
        const newDropdown = mattressesDropdown.cloneNode(true);
        mattressesDropdown.parentNode.replaceChild(newDropdown, mattressesDropdown);
        
        const finalBtn = document.getElementById('mattressesBtn');
        const finalDropdown = document.getElementById('mattressesDropdown');
        
        if (finalBtn && finalDropdown) {
            finalBtn.addEventListener('click', function(e) {
                e.preventDefault();
                e.stopPropagation();
                finalDropdown.classList.toggle('show');
            });
            
            document.addEventListener('click', function(e) {
                if (finalBtn && finalDropdown && !finalBtn.contains(e.target) && !finalDropdown.contains(e.target)) {
                    finalDropdown.classList.remove('show');
                }
            });
        }
    }
}

// ========== الترجمة وتحديث الصفحة ==========
function switchLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem("language", lang);
    
    const flagImg = document.getElementById("currentLangFlag");
    const langText = document.getElementById("currentLangText");
    
    if(flagImg && langText) {
        if(lang === "en") {
            flagImg.src = "https://flagcdn.com/us.svg";
            langText.textContent = "English";
        } else {
            flagImg.src = "https://flagcdn.com/jo.svg";
            langText.textContent = "العربية";
        }
    }
    
    updatePageLanguage();
    document.querySelector("html").lang = lang === "en" ? "en" : "ar";
    document.body.style.direction = lang === "en" ? "ltr" : "rtl";
    
    const welcomeText = document.getElementById('welcomeText');
    if (welcomeText) {
        welcomeText.textContent = translations[currentLanguage].welcomeMessage;
    }
}

function updatePageLanguage() {
    const t = translations[currentLanguage];
    
    // تحديث الروابط العلوية
    const topLinks = document.querySelectorAll('.top-links a');
    if(topLinks[0]) topLinks[0].textContent = t.welcome;
    if(topLinks[1]) topLinks[1].textContent = t.myaccount;
    if(topLinks[2]) topLinks[2].textContent = t.aboutus;
    if(topLinks[3]) topLinks[3].textContent = t.wishlist;
    
    // تحديث زر الدخول والتسجيل
    const topAuth = document.querySelectorAll('.top-auth a');
    if(topAuth[0]) topAuth[0].textContent = t.login;
    if(topAuth[1]) topAuth[1].textContent = t.register;
    
    // تحديث روابط النافبار
    const navLinks = document.querySelectorAll('.navbar > a:not(.dropdown)');
    if(navLinks[0]) navLinks[0].textContent = t.home;
    if(navLinks[1]) navLinks[1].textContent = t.pillows;
    if(navLinks[2]) navLinks[2].textContent = t.bedbase;
    
    // تحديث زر الفرشات
    const dropbtn = document.querySelector('.dropbtn');
    if(dropbtn) dropbtn.textContent = t.mattresses;
    
    // تحديث خيارات القائمة المنسدلة
    const dropdownLinks = document.querySelectorAll('.dropdown-content a');
    if(dropdownLinks[0]) dropdownLinks[0].innerHTML = `🛏️ ${t.mattresses.replace(' ▼', '')}`;
    if(dropdownLinks[1]) dropdownLinks[1].innerHTML = `🛌 ${t.bedding}`;
    
    // تحديث البحث
    const searchInput = document.getElementById("searchInput");
    if(searchInput) searchInput.placeholder = t.search;
    
    const categorySelect = document.getElementById("categorySelect");
    if(categorySelect && categorySelect.options[0]) {
        categorySelect.options[0].textContent = t.allcategories;
        if(categorySelect.options[1]) categorySelect.options[1].textContent = t.mattresses.replace(' ▼', '');
        if(categorySelect.options[2]) categorySelect.options[2].textContent = t.pillows;
    }
    
    // تحديث قسم الهيرو
    const heroTitle = document.querySelector('.hero-overlay h1');
    const heroSubtitle = document.querySelector('.hero-overlay p');
    if(heroTitle) heroTitle.textContent = t.heroTitle;
    if(heroSubtitle) heroSubtitle.textContent = t.heroSubtitle;
    
    // تحديث قسم اللاتكس (إذا موجود)
    const latexTitle = document.querySelector('.latex-simple-title');
    if(latexTitle) {
        latexTitle.innerHTML = `${t.latexTitle} <span>${t.latexTitleSpan}</span>`;
    }
    
    const latexTexts = document.querySelectorAll('.latex-simple-text p');
    if(latexTexts.length >= 2) {
        latexTexts[0].innerHTML = t.latexText1;
        latexTexts[1].innerHTML = t.latexText2;
    }
    
    const expertBtn = document.querySelector('.latex-simple-btn');
    if(expertBtn) {
        expertBtn.innerHTML = t.expertBtn;
    }
    
    updateCartDisplay();
    checkLoginStatus();
}

// ========== رسالة الترحيب ==========
let welcomeTimeout;

function showWelcomeMessage() {
    const welcomeMsg = document.getElementById('welcomeMessage');
    const welcomeText = document.getElementById('welcomeText');
    
    if (!welcomeMsg) return;
    
    if (welcomeText) {
        welcomeText.textContent = translations[currentLanguage].welcomeMessage;
    }
    
    if (welcomeTimeout) clearTimeout(welcomeTimeout);
    
    welcomeMsg.classList.remove('hide');
    welcomeMsg.classList.add('show');
    
    welcomeTimeout = setTimeout(() => {
        welcomeMsg.classList.remove('show');
        welcomeMsg.classList.add('hide');
    }, 5000);
}

function closeWelcomeMessage() {
    const welcomeMsg = document.getElementById('welcomeMessage');
    if(welcomeMsg) {
        welcomeMsg.classList.remove('show');
        welcomeMsg.classList.add('hide');
    }
    if (welcomeTimeout) clearTimeout(welcomeTimeout);
}

// ========== حالة تسجيل الدخول ==========
function checkLoginStatus() {
    const currentUser = localStorage.getItem("currentUser");
    const topAuth = document.getElementById("topAuth");
    if(currentUser && topAuth) {
        const user = JSON.parse(currentUser);
        topAuth.innerHTML = `<a href="account.html">👋 ${translations[currentLanguage].welcomeBack} ${user.fullname.split(' ')[0]}</a>
                             <a href="#" onclick="logout()">${translations[currentLanguage].logout}</a>`;
    }
}

function logout() { 
    localStorage.removeItem("currentUser"); 
    window.location.href = "index.html"; 
}

// ========== تشغيل اللغة والمكونات ==========
function initLanguage() {
    const savedLang = localStorage.getItem("language");
    if(savedLang) switchLanguage(savedLang); 
    else switchLanguage("en");
}

// ========== تشغيل القائمة المنسدلة على الجوال ==========
function setupMobileDropdown() {
    document.querySelectorAll('.dropbtn').forEach(btn => {
        btn.addEventListener('click', function(e) {
            if(window.innerWidth <= 900) {
                e.preventDefault();
                const parent = this.parentElement;
                parent.classList.toggle('active');
                const dropdown = parent.querySelector('.dropdown-content');
                if(dropdown) {
                    dropdown.classList.toggle('show');
                }
            }
        });
    });
}

// ========== سلة التسوق زر ==========
function setupCartButton() {
    const cartBtn = document.getElementById("cartBtn");
    if(cartBtn) {
        cartBtn.onclick = () => {
            const cartBox = document.getElementById("cartBox");
            if(cartBox) cartBox.classList.toggle("hidden");
        };
    }
}

// ========== إغلاق قائمة اللغة ==========
function setupLanguageDropdown() {
    const langSwitcher = document.getElementById("langSwitcher");
    if(langSwitcher) {
        langSwitcher.addEventListener("click", function(e) {
            e.stopPropagation();
            const langDropdown = document.getElementById("langDropdown");
            if(langDropdown) langDropdown.classList.toggle("show");
        });
    }
    document.addEventListener("click", function() {
        const langDropdown = document.getElementById("langDropdown");
        if(langDropdown) langDropdown.classList.remove("show");
    });
}

// ========== تشغيل كل شيء عند تحميل الصفحة ==========
document.addEventListener('DOMContentLoaded', function() {
    initLanguage();
    setupDropdown();
    setupMobileDropdown();
    setupCartButton();
    setupLanguageDropdown();
    checkLoginStatus();
    updateCartDisplay();
    
    // رابط الواتساب
    const whatsapp = document.querySelector(".whatsapp");
    if(whatsapp) whatsapp.href = "https://wa.me/962797713850";
    
    // رسالة الترحيب (تظهر فقط في الصفحة الرئيسية)
    if(window.location.pathname.includes("index.html") || window.location.pathname === "/" || window.location.pathname.endsWith("/")) {
        setTimeout(showWelcomeMessage, 500);
    }
});

// ========== نظام البحث (إذا وجد) ==========
const allProducts = [
    { id: 1, name: "Latex Mattress", nameAr: "فرشة لاتكس", category: "Mattresses", categoryAr: "الفرشات", price: 250, page: "mattresses.html" },
    { id: 2, name: "Memory Foam Pillow", nameAr: "مخدة ميموري فوم", category: "Pillows", categoryAr: "المخدات", price: 45, page: "pillows.html" },
    { id: 3, name: "Adjustable Bed Base", nameAr: "قاعدة سرير قابلة للتعديل", category: "Bed Base", categoryAr: "قاعدة السرير", price: 350, page: "bedbase.html" },
    { id: 4, name: "Cooling Gel Pillow", nameAr: "مخدة جل تبريد", category: "Pillows", categoryAr: "المخدات", price: 55, page: "pillows.html" },
    { id: 5, name: "Hybrid Mattress", nameAr: "فرشة هايبرد", category: "Mattresses", categoryAr: "الفرشات", price: 380, page: "mattresses.html" },
    { id: 6, name: "Wooden Headboard", nameAr: "لوح رأس خشبي", category: "Bed Base", categoryAr: "قاعدة السرير", price: 120, page: "bedbase.html" },
    { id: 7, name: "Natural Latex Pillow", nameAr: "مخدة لاتكس طبيعي", category: "Pillows", categoryAr: "المخدات", price: 65, page: "pillows.html" },
    { id: 8, name: "Plush Mattress", nameAr: "فرشة بلاش", category: "Mattresses", categoryAr: "الفرشات", price: 420, page: "mattresses.html" }
];

function performSearch() {
    const searchInput = document.getElementById('searchInput');
    const categorySelect = document.getElementById('categorySelect');
    
    if(!searchInput) return;
    
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedCategory = categorySelect ? categorySelect.value : "All Categories";
    
    if(searchTerm === "") {
        alert("الرجاء إدخال كلمة للبحث");
        return;
    }
    
    let products = JSON.parse(localStorage.getItem('aspenProducts')) || allProducts;
    
    let results = products.filter(product => {
        const matchesNameEN = product.name.toLowerCase().includes(searchTerm);
        const matchesNameAR = product.nameAr && product.nameAr.toLowerCase().includes(searchTerm);
        const matchesCategoryEN = product.category.toLowerCase().includes(searchTerm);
        const matchesCategoryAR = product.categoryAr && product.categoryAr.toLowerCase().includes(searchTerm);
        
        const matchesSearch = matchesNameEN || matchesNameAR || matchesCategoryEN || matchesCategoryAR;
        const matchesCategory = selectedCategory === "All Categories" || product.category === selectedCategory;
        
        return matchesSearch && matchesCategory;
    });
    
    if(results.length === 0) {
        alert("❌ لا توجد منتجات مطابقة لبحثك\nجرب: فرشة، مرتبة، مخدة، لاتكس");
        return;
    }
    
    if(results.length === 1) {
        window.location.href = results[0].page;
    } else {
        let message = "🔍 نتائج البحث:\n\n";
        results.forEach((product, index) => {
            message += `${index+1}. ${product.name} - ${product.price} دينار\n`;
        });
        message += "\nاضغط OK للذهاب إلى صفحة الفئة";
        
        if(confirm(message)) {
            const firstCategory = results[0].category.toLowerCase();
            if(firstCategory === "mattresses") window.location.href = "mattresses.html";
            else if(firstCategory === "pillows") window.location.href = "pillows.html";
            else if(firstCategory === "bed base") window.location.href = "bedbase.html";
            else window.location.href = results[0].page;
        }
    }
}

// ربط البحث
const searchBtn = document.querySelector('.search-box button');
if(searchBtn) {
    searchBtn.addEventListener('click', performSearch);
}
const searchInputField = document.getElementById('searchInput');
if(searchInputField) {
    searchInputField.addEventListener('keypress', function(e) {
        if(e.key === 'Enter') performSearch();
    });
}