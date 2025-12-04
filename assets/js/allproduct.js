// ===================== CONFIG =====================
const PAGE_SIZE = 9;
let currentPage = 1;
let currentCategory = 'all';

// ===================== SUPPORT FUNCTIONS =====================
function limitText(str, maxLength) {
  if (!str) return '';
  return str.length > maxLength ? str.slice(0, maxLength) + '...' : str;
}

function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/[&<>"]/g, c => ({ '&': '&', '<': '<', '>': '>', '"': '"' })[c]);
}

function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get('id'), 10);
}

// ===================== PRODUCT LIST (SỬA LẠI HTML CHO KHỚP CSS) =====================
// ===================== PRODUCT LIST =====================
function renderProducts(page) {
  const langKey = localStorage.getItem("site_lang") || "en"; 
  const text = langKey === "cn" ? lang_cn : lang_en;

  let filteredProducts =
    currentCategory === 'all' ? PRODUCTS
    : PRODUCTS.filter(p => p.category.en.toLowerCase() === currentCategory);

  const start = (page - 1) * PAGE_SIZE;
  const end = start + PAGE_SIZE;
  const products = filteredProducts.slice(start, end);
  const productList = document.getElementById("product-list");
  if (!productList) return;

  if (products.length === 0) {
    productList.innerHTML = `<div class="col-12 text-center py-5"><h4>${text.no_products_found || 'No products found.'}</h4></div>`;
    return;
  }

  // --- PHẦN ĐÃ SỬA HTML CHO ẢNH ---
  productList.innerHTML = products.map(p => {
    const name = p.name[langKey];
    const desc = p.desc[langKey];
    const btnText = text.btn_detail || 'Detail'; 
    
    return `
      <div class="col-lg-4 col-md-6 mb-4" data-aos="fade-up">
        <div class="card h-100 shadow-sm border-0 product-card">
          
          <div class="product-img-wrapper">
            <img src="${p.img}" class="product-img-display" alt="${escapeHtml(name)}">
          </div>

          <div class="card-body d-flex flex-column p-4">
            <h5 class="card-title fw-bold mb-3" style="font-size: 1.1rem; min-height: 2.4em;">${limitText(name, 50)}</h5>
            <p class="card-text text-muted flex-grow-1" style="font-size: 0.9rem;">${limitText(desc, 80)}</p>
            <div class="mt-3">
               <a href="product-detail.html?id=${p.id}" class="btn btn-outline-dark w-100">${btnText}</a>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ===================== PAGINATION (SỬA LẠI CLASS) =====================
function renderPagination() {
  let filteredProducts = currentCategory === 'all' ? PRODUCTS
    : PRODUCTS.filter(p => p.category.en.toLowerCase() === currentCategory);
  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);
  const pagination = document.getElementById("pagination");
  if (!pagination) return;
  
  if (totalPages <= 1) {
      pagination.innerHTML = '';
      return;
  }

  let html = `<li class="page-item${currentPage === 1 ? ' disabled' : ''}">
      <a class="page-link" href="#" onclick="goToPage(${currentPage - 1});return false;">«</a>
    </li>`;

  let pages = [];
  if (totalPages <= 5) pages = Array.from({ length: totalPages }, (_, i) => i + 1);
  else if (currentPage <= 3) pages = [1, 2, 3, 4, '...', totalPages];
  else if (currentPage >= totalPages - 2) pages = [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
  else pages = [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];

  pages.forEach(p => {
    if (p === '...') html += `<li class="page-item disabled"><span class="page-link">...</span></li>`;
    else html += `<li class="page-item${p === currentPage ? ' active' : ''}"><a class="page-link" href="#" onclick="goToPage(${p});return false;">${p}</a></li>`;
  });

  html += `<li class="page-item${currentPage === totalPages ? ' disabled' : ''}">
      <a class="page-link" href="#" onclick="goToPage(${currentPage + 1});return false;">»</a>
    </li>`;

  pagination.innerHTML = html;
}

function goToPage(page) {
  let filteredProducts = currentCategory === 'all' ? PRODUCTS
    : PRODUCTS.filter(p => p.category.en.toLowerCase() === currentCategory);
  const totalPages = Math.ceil(filteredProducts.length / PAGE_SIZE);
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  renderProducts(currentPage);
  renderPagination();
  const listElement = document.getElementById('product-list');
  if (listElement) {
      listElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// ===================== PRODUCT DETAIL (ĐÃ CẬP NHẬT) =====================
function renderProductDetail() {
  const id = getProductIdFromUrl();
  const detailDiv = document.getElementById('product-detail-container');
  if (!detailDiv) return;
  
  const langKey = localStorage.getItem("site_lang") || "en";
  const text = langKey === "cn" ? lang_cn : lang_en;

  const product = PRODUCTS.find(p => p.id === id);
  
  // Nút quay lại (Dịch: Back to Products / 返回产品列表)
  const backText = text.btn_back_to_products || (langKey === 'cn' ? '返回产品列表' : 'Back to Products');

  if (!product) {
    detailDiv.innerHTML = `
        <div class="text-center py-5">
            <h3>${text.product_not_found || 'Product not found'}</h3>
            <a href="product.html" class="btn btn-outline-dark rounded-pill mt-3">
                <i class="bi bi-arrow-left"></i> ${backText}
            </a>
        </div>`;
    return;
  }
  
  // Lấy danh sách ảnh (Nếu không có imgs thì dùng img chính)
  const imgs = product.imgs?.length ? product.imgs : [product.img];
  
  // Tạo HTML cho các thumbnail (ảnh nhỏ)
  const thumbsHTML = imgs.map((src, index) => `
      <div class="thumb-item ${index === 0 ? 'active' : ''}" onclick="changeMainImage(this, '${src}')">
          <img src="${src}" alt="Thumbnail">
      </div>
  `).join('');

  detailDiv.innerHTML = `
    <div class="row mb-4">
        <div class="col-12">
            <a href="product.html" class="btn btn-outline-secondary btn-back">
                <i class="bi bi-arrow-left"></i> ${backText}
            </a>
        </div>
    </div>

    <div class="row gy-4">
      <div class="col-lg-7">
        <div class="product-gallery-wrapper">
            <div class="detail-main-img-wrapper">
                <img id="main-detail-img" src="${imgs[0]}" class="detail-main-img" alt="${escapeHtml(product.name[langKey])}">
            </div>
            <div class="detail-thumbs">
                ${thumbsHTML}
            </div>
        </div>
      </div>

      <div class="col-lg-5">
        <div class="portfolio-info h-100">
          <h3>${text.product_detail_title || 'Product Information'}</h3>
          
          <ul class="list-unstyled mt-4">
            <li class="mb-3 d-flex">
                <strong style="width: 100px;">${text.lbl_name || 'Name'}:</strong> 
                <span class="flex-grow-1">${escapeHtml(product.name[langKey])}</span>
            </li>
            <li class="mb-3 d-flex">
                <strong style="width: 100px;">${text.lbl_category || 'Category'}:</strong> 
                <span class="text-uppercase badge bg-light text-dark border">${escapeHtml(product.category[langKey])}</span>
            </li>
          </ul>

          <div class="portfolio-description mt-4">
            <h2>${text.lbl_desc || 'Description'}</h2>
            <p class="text-muted" style="line-height: 1.8;">
                ${escapeHtml(product.desc[langKey])}
            </p>
          </div>

          <div class="mt-5">
             <a href="contact.html" class="btn-theme w-100 py-3 d-block text-center text-uppercase fw-bold">
                ${text.nav_contact || 'Contact Us'}
             </a>
          </div>

        </div>
      </div>
    </div>`;
}

// Hàm hỗ trợ đổi ảnh khi click vào thumbnail (Cần khai báo global hoặc nằm ngoài scope render)
window.changeMainImage = function(element, src) {
    // Đổi ảnh chính
    const mainImg = document.getElementById('main-detail-img');
    if(mainImg) {
        mainImg.style.opacity = 0; // Hiệu ứng mờ nhẹ
        setTimeout(() => {
            mainImg.src = src;
            mainImg.style.opacity = 1;
        }, 200);
    }

    // Cập nhật class active cho thumbnail
    document.querySelectorAll('.thumb-item').forEach(el => el.classList.remove('active'));
    element.classList.add('active');
};

// ===================== INIT =====================
document.addEventListener('DOMContentLoaded', function () {
  // Xử lý Tabs
  const tabs = document.querySelectorAll('#product-tabs .nav-link');
  tabs.forEach(tab => {
    tab.addEventListener('click', function (e) {
      e.preventDefault();
      tabs.forEach(t => t.classList.remove('active'));
      this.classList.add('active');
      currentCategory = this.getAttribute('data-category');
      currentPage = 1;
      renderProducts(currentPage);
      renderPagination();
    });
  });

  if (document.getElementById('product-list')) {
      renderProducts(currentPage);
      renderPagination();
  }
  if (document.getElementById('product-detail-container')) {
      renderProductDetail();
  }
});