/**
 * lang.js - GLOBAL LANGUAGE HANDLER
 * Tự động ánh xạ data-lang và cập nhật nội dung động (Sản phẩm)
 */

// 1. Khởi tạo ngôn ngữ (Mặc định 'en')
let currentLang = localStorage.getItem("site_lang") || "en";

// 2. Hàm chính: Cập nhật nội dung tĩnh (Header, Footer, Static Text)
function updateContent() {
    // Kiểm tra xem file ngôn ngữ đã load chưa để tránh lỗi
    if (typeof lang_cn === 'undefined' || typeof lang_en === 'undefined') {
        console.error("Language files not loaded! Check script tags.");
        return;
    }

    const text = currentLang === "cn" ? lang_cn : lang_en;

    // ===================================================================
    // A. AUTOMATIC MAPPING (Xử lý tất cả thẻ có data-lang)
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
            // Với các thẻ văn bản thông thường. Dùng innerHTML để hỗ trợ thẻ <br> hoặc <strong>
            el.innerHTML = text[key];
        }
    });

    // ===================================================================
    // B. XỬ LÝ BỔ SUNG (Manual Tweaks)
    // ===================================================================
    
    // 1. Ẩn các link "Learn More" thừa trong Services
    document.querySelectorAll('.service-item .service-link').forEach(link => {
        link.style.display = 'none';
    });

    // 2. Ẩn tab Consulting trong Portfolio (nếu không dùng)
    const consultingTab = document.querySelector('.filter-consulting');
    if(consultingTab) consultingTab.style.display = 'none';
}

// 3. Hàm chuyển đổi ngôn ngữ (Gắn vào nút cờ/dropdown trên HTML)
function switchLanguage(lang) {
    if (lang !== 'en' && lang !== 'cn') return;
    
    currentLang = lang;
    localStorage.setItem("site_lang", lang);
    
    // --- BƯỚC 1: Cập nhật text tĩnh (Menu, Footer, Title...) ---
    updateContent(); 

    // --- BƯỚC 2: Cập nhật nội dung động (Sản phẩm) ---
    // Logic này kết nối với file products.js

    // A. Nếu đang ở trang Danh sách sản phẩm (có hàm renderProducts)
    if (typeof renderProducts === 'function' && document.getElementById('product-list')) {
        // Gọi lại hàm render để nó lấy ngôn ngữ mới và vẽ lại HTML
        // Biến currentPage nằm bên file products.js (biến toàn cục)
        renderProducts(currentPage); 
        
        // Cập nhật lại cả Phân trang (nếu cần thiết)
        if (typeof renderPagination === 'function') {
            renderPagination();
        }
    }
    
    // B. Nếu đang ở trang Chi tiết sản phẩm (có hàm renderProductDetail)
    if (typeof renderProductDetail === 'function' && document.getElementById('product-detail-container')) {
        renderProductDetail();
    }
}

// 4. Chạy ngay khi tải trang xong
document.addEventListener('DOMContentLoaded', () => {
    updateContent();
});