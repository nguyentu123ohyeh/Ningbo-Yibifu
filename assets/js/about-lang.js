/**
 * lang.js - GLOBAL LANGUAGE HANDLER
 * Tự động ánh xạ data-lang từ HTML sang file ngôn ngữ (lang_en.js / lang_cn.js)
 */

// 1. Khởi tạo ngôn ngữ (Mặc định 'en')
let currentLang = localStorage.getItem("site_lang") || "en";

// 2. Hàm chính: Cập nhật nội dung
function updateContent() {
    // Lấy bộ dữ liệu ngôn ngữ (lang_cn hoặc lang_en)
    // Đảm bảo file lang_cn.js và lang_en.js đã được load trước file này
    const text = currentLang === "cn" ? lang_cn : lang_en;

    // ===================================================================
    // A. AUTOMATIC MAPPING (Xử lý tất cả thẻ có data-lang)
    // Đây là logic chính cho TOÀN BỘ WEBSITE
    // ===================================================================
    const elements = document.querySelectorAll('[data-lang]');
    
    elements.forEach(el => {
        const key = el.getAttribute('data-lang');
        
        // Nếu không tìm thấy key trong file ngôn ngữ thì bỏ qua
        if (!text[key]) return;

        // Xử lý riêng cho từng loại thẻ
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
            // Với ô nhập liệu, thay đổi placeholder
            el.placeholder = text[key];
        } 
        else if (el.tagName === 'A' && key.includes('email')) {
            // Với thẻ A chứa email, thay cả text và href
            el.innerHTML = text[key];
            el.href = 'mailto:' + text[key];
        }
        else if (el.tagName === 'TITLE') {
            // Với thẻ Title của trình duyệt
            el.innerText = text[key];
        }
        else {
            // Với các thẻ văn bản thông thường (h1, p, span, strong...)
            // Dùng innerHTML để hỗ trợ thẻ <br> hoặc <strong> nếu có trong file lang
            el.innerHTML = text[key];
        }
    });

    // ===================================================================
    // B. XỬ LÝ BỔ SUNG (Manual Tweaks)
    // Những phần không dùng data-lang hoặc cần xử lý đặc biệt
    // ===================================================================

    // 1. Nút "Watch Demo" ở Hero (nếu cần giữ icon)
    // HTML gốc: <i class="bi bi-play-circle"></i> <span data-lang="hero_btn_watch">...</span>
    // Logic data-lang ở trên đã xử lý được thẻ span bên trong rồi, nên không cần code thêm ở đây.
    
    // 2. Ẩn hiện các link "Learn More" trong Services (nếu muốn ẩn)
    document.querySelectorAll('.service-item .service-link').forEach(link => {
        link.style.display = 'none';
    });

    // 3. Xử lý bộ lọc Portfolio (nếu chưa có data-lang cho từng thẻ li)
    // Vì HTML của bạn có data-lang="filter_all", "filter_metal"... nên logic A đã tự xử lý rồi.
    // Chỉ cần ẩn tab "Consulting" nếu không dùng
    const consultingTab = document.querySelector('.filter-consulting');
    if(consultingTab) consultingTab.style.display = 'none';
}

// 3. Hàm chuyển đổi ngôn ngữ (Gắn vào nút cờ/dropdown trên HTML)
function switchLanguage(lang) {
    if (lang !== 'en' && lang !== 'cn') return;
    
    currentLang = lang;
    localStorage.setItem("site_lang", lang);
    
    updateContent(); // Cập nhật giao diện ngay lập tức
}

// 4. Chạy ngay khi tải trang xong
document.addEventListener('DOMContentLoaded', () => {
    updateContent();
});