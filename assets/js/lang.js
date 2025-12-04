/**
 * lang.js - Logic xử lý đa ngôn ngữ (Manual Mapping)
 * Dành cho template Ningbo Yibifu gốc (Sử dụng ID và Class để tìm phần tử)
 */

let currentLang = localStorage.getItem("site_lang") || "en";

// Hàm hỗ trợ gán text
function setText(selector, text) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => { if (text) el.innerText = text; });
}

// Hàm hỗ trợ gán HTML
function setHTML(selector, html) {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => { if (html) el.innerHTML = html; });
}

function updateContent() {
    const text = currentLang === "cn" ? lang_cn : lang_en;

    // =========================================================
    // 1. HEADER & MENU
    // =========================================================
    setText('.logo h1', text.company_name);
    
    // Menu
    const menuItems = document.querySelectorAll('#navmenu ul li a');
    // Cẩn thận: querySelectorAll lấy cả link trong dropdown, nên ta dùng selector cụ thể hơn hoặc check text
    // Cách an toàn nhất cho HTML này:
    setText('a[href="#hero"]', text.nav_home);
    setText('a[href="index.html#hero"]', text.nav_home);
    
    setText('a[href="about.html"]', text.nav_about);
    setText('a[href="index.html#about"]', text.nav_about);

    setText('a[href="#services"]', text.nav_services);
    setText('a[href="index.html#services"]', text.nav_services);

    setText('a[href="#portfolio"]', text.nav_portfolio);
    setText('a[href="index.html#portfolio"]', text.nav_portfolio);

    setText('a[href="product.html"]', text.nav_product);
    setText('a[href="index.html#product"]', text.nav_product);

    setText('a[href="contact.html"]', text.nav_contact);
    setText('a[href="#contact"]', text.nav_contact);

    // =========================================================
    // 2. HERO SECTION
    // =========================================================
    if (document.querySelector('#hero')) {
        setText('#hero h1', text.hero_title);
        setText('#hero p[data-aos-delay="300"]', text.hero_desc);
        setText('#hero .btn-primary', text.hero_btn_start);
        
        const btnWatch = document.querySelector('#hero .btn-secondary span');
        if (btnWatch) btnWatch.innerText = text.hero_btn_watch; // Chỉ sửa text trong span để giữ icon

        const stats = document.querySelectorAll('#hero .stat-item .stat-label');
        if (stats.length >= 3) {
            stats[0].innerText = text.stat_years;
            stats[1].innerText = text.stat_projects;
            stats[2].innerText = text.stat_clients;
        }
        
        setText('#hero .floating-card h5', text.hero_card_title);
    }

    // =========================================================
    // 3. ABOUT SECTION
    // =========================================================
    if (document.querySelector('#about')) {
        setText('#about .section-title .subtitle', text.nav_about);
        setText('#about .section-title h2', text.about_heading_home);
        setText('#about .section-title p', text.about_subheading_home);
        
        setText('#about .content h2', text.about_content_title);
        setText('#about .content .lead', text.about_content_lead);
        
        const ps = document.querySelectorAll('#about .content p:not(.lead)');
        if (ps.length >= 2) {
            ps[0].innerText = text.about_content_p1;
            ps[1].innerText = text.about_content_p2;
        }

        const aboutStats = document.querySelectorAll('#about .stats-row .stat-label');
        if (aboutStats.length >= 3) {
            aboutStats[0].innerText = text.stat_years;
            aboutStats[1].innerText = text.stat_projects;
            aboutStats[2].innerText = text.stat_partners;
        }

        setText('#about .cta-section a', text.btn_read_more);
        
        setText('#about .image-wrapper .text h4', text.award_title);
        setText('#about .image-wrapper .text p', text.award_desc);
    }

    // =========================================================
    // 4. SERVICES SECTION
    // =========================================================
    if (document.querySelector('#services')) {
        setText('#services .section-title .subtitle', text.nav_services);
        setText('#services .section-title h2', text.services_title);
        setText('#services .section-title p', text.services_desc);

        const items = document.querySelectorAll('#services .service-item');
        if (items.length >= 6) {
            items[0].querySelector('h3').innerText = text.service_1_title;
            items[0].querySelector('p').innerText = text.service_1_desc;
            items[1].querySelector('h3').innerText = text.service_2_title;
            items[1].querySelector('p').innerText = text.service_2_desc;
            items[2].querySelector('h3').innerText = text.service_3_title;
            items[2].querySelector('p').innerText = text.service_3_desc;
            items[3].querySelector('h3').innerText = text.service_4_title;
            items[3].querySelector('p').innerText = text.service_4_desc;
            items[4].querySelector('h3').innerText = text.service_5_title;
            items[4].querySelector('p').innerText = text.service_5_desc;
            items[5].querySelector('h3').innerText = text.service_6_title;
            items[5].querySelector('p').innerText = text.service_6_desc;
        }

        document.querySelectorAll('#services .service-link').forEach(l => l.style.display = 'none');
    }

    // =========================================================
    // 5. WHY US SECTION
    // =========================================================
    if (document.querySelector('#why-us')) {
        setText('#why-us .section-title .subtitle', text.why_subtitle);
        setText('#why-us .section-title h2', text.why_title);
        setText('#why-us .section-title p', text.why_desc);
        
        setText('#why-us .content h2', text.why_partner_title);
        setText('#why-us .content p', text.why_partner_desc);

        const feats = document.querySelectorAll('#why-us .feature-item');
        if (feats.length >= 4) {
            feats[0].querySelector('h3').innerText = text.feat_1_title;
            feats[0].querySelector('p').innerText = text.feat_1_desc;
            feats[1].querySelector('h3').innerText = text.feat_2_title;
            feats[1].querySelector('p').innerText = text.feat_2_desc;
            feats[2].querySelector('h3').innerText = text.feat_3_title;
            feats[2].querySelector('p').innerText = text.feat_3_desc;
            feats[3].querySelector('h3').innerText = text.feat_4_title;
            feats[3].querySelector('p').innerText = text.feat_4_desc;
        }
    }

// =========================================================
    // 6. PORTFOLIO SECTION (Đã cập nhật Filter & Products)
    // =========================================================
    if (document.querySelector('#portfolio')) {
        setText('#portfolio .section-title .subtitle', text.nav_portfolio);
        setText('#portfolio .section-title h2', text.products_title);
        setText('#portfolio .section-title p', text.products_desc);

        // --- Filters (Sử dụng data-lang selector để chính xác) ---
        setText('[data-lang="filter_all"]', text.filter_all);
        setText('[data-lang="filter_metal"]', text.filter_metal);
        setText('[data-lang="filter_food"]', text.filter_food);
        setText('[data-lang="filter_plastic"]', text.filter_plastic);

        // --- PRODUCTS MAPPING ---
        
        // 1. Metal Products (Class: .filter-design)
        const metalItems = document.querySelectorAll('.filter-design .project-details');
        if (metalItems.length >= 2) {
            // Metal 1
            if(metalItems[0].querySelector('h3')) metalItems[0].querySelector('h3').innerText = text.home_prod_m1_title;
            if(metalItems[0].querySelector('p'))  metalItems[0].querySelector('p').innerText  = text.home_prod_m1_desc;
            
            // Metal 2
            if(metalItems[1].querySelector('h3')) metalItems[1].querySelector('h3').innerText = text.home_prod_m2_title;
            if(metalItems[1].querySelector('p'))  metalItems[1].querySelector('p').innerText  = text.home_prod_m2_desc;
        }

        // 2. Food Products (Class: .filter-strategy)
        const foodItems = document.querySelectorAll('.filter-strategy .project-details');
        if (foodItems.length >= 2) {
            // Food 1
            if(foodItems[0].querySelector('h3')) foodItems[0].querySelector('h3').innerText = text.home_prod_f1_title;
            if(foodItems[0].querySelector('p'))  foodItems[0].querySelector('p').innerText  = text.home_prod_f1_desc;
            
            // Food 2
            if(foodItems[1].querySelector('h3')) foodItems[1].querySelector('h3').innerText = text.home_prod_f2_title;
            if(foodItems[1].querySelector('p'))  foodItems[1].querySelector('p').innerText  = text.home_prod_f2_desc;
        }

        // 3. Plastic Products (Class: .filter-development)
        const plasticItems = document.querySelectorAll('.filter-development .project-details');
        if (plasticItems.length >= 2) {
            // Plastic 1
            if(plasticItems[0].querySelector('h3')) plasticItems[0].querySelector('h3').innerText = text.home_prod_p1_title;
            if(plasticItems[0].querySelector('p'))  plasticItems[0].querySelector('p').innerText  = text.home_prod_p1_desc;
            
            // Plastic 2
            if(plasticItems[1].querySelector('h3')) plasticItems[1].querySelector('h3').innerText = text.home_prod_p2_title;
            if(plasticItems[1].querySelector('p'))  plasticItems[1].querySelector('p').innerText  = text.home_prod_p2_desc;
        }

        // --- CTA Section ---
        setText('.portfolio-conclusion h4', text.portfolio_cta_title);
        setText('.portfolio-conclusion p', text.portfolio_cta_desc);
        
        const ctaBtn = document.querySelector('.portfolio-conclusion .primary-action span');
        if (ctaBtn) ctaBtn.innerText = text.portfolio_cta_btn_start;
        
        const secBtn = document.querySelector('.portfolio-conclusion .secondary-action');
        if (secBtn) secBtn.innerText = text.portfolio_cta_btn_view;
    }

    // =========================================================
    // 7. CONTACT SECTION
    // =========================================================
    if (document.querySelector('#contact')) {
        setText('#contact .section-title .subtitle', text.nav_contact);
        setText('#contact .section-title h2', text.contact_page_title);
        setText('#contact .section-title p', text.contact_desc);

        setText('#contact .info-item h4', text.info_box_title);
        setText('#contact .info-item p', text.info_box_desc);

        const details = document.querySelectorAll('#contact .contact-details .detail-item');
        if (details.length >= 3) {
            details[0].querySelector('.detail-label').innerText = text.label_email;
            details[1].querySelector('.detail-label').innerText = text.label_phone;
            details[2].querySelector('.detail-label').innerText = text.label_address;
            details[2].querySelector('.detail-value').innerHTML = text.office_address; 
        }

        setText('#contact .form-header h3', text.contact_form_header);
        
        const labels = document.querySelectorAll('#contact form label');
        if (labels.length > 0) {
             if(labels[0]) labels[0].innerText = text.lbl_name;
             if(labels[1]) labels[1].innerText = text.lbl_email;
             if(labels[2]) labels[2].innerText = text.lbl_subject;
             if(labels[3]) labels[3].innerText = text.lbl_message;
        }

        const inputs = document.querySelectorAll('#contact form input, #contact form textarea');
        inputs.forEach(inp => {
            if(inp.name === 'name') inp.placeholder = text.lbl_name;
            if(inp.name === 'email') inp.placeholder = text.lbl_email;
            if(inp.name === 'subject') inp.placeholder = text.lbl_subject;
            if(inp.name === 'message') inp.placeholder = text.lbl_message;
        });

        const formBtn = document.querySelector('#contact form button span');
        if (formBtn) formBtn.innerText = text.btn_send;
        
        setText('#contact .loading', text.msg_loading);
        setText('#contact .sent-message', text.msg_sent);
    }

    // =========================================================
    // 8. FOOTER - [SỬA LỖI Ở ĐÂY]
    // =========================================================
    setText('#footer .footer-about p', text.about_desc_short);
    
    // SỬA: Sử dụng chỉ số [0], [1], [2] thay vì [1], [2], [3]
    const fHeadings = document.querySelectorAll('#footer h4');
    if (fHeadings.length >= 3) {
        fHeadings[0].innerText = text.footer_quick;    // Useful Links
        fHeadings[1].innerText = text.footer_products; // Our Products
        fHeadings[2].innerText = text.nav_contact;     // Contact Us
    }

    const usefulLinks = document.querySelectorAll('.footer-links:nth-of-type(2) ul li a'); 
        if(usefulLinks.length > 0) {
            // Dựa vào href để gán đúng text
            usefulLinks.forEach(link => {
                const href = link.getAttribute('href');
                if(href.includes('index')) link.innerText = text.nav_home;
                if(href.includes('about')) link.innerText = text.nav_about;
                if(href.includes('services')) link.innerText = text.nav_services;
                if(href.includes('terms')) link.innerText = text.nav_terms;
                if(href.includes('privacy')) link.innerText = text.nav_privacy;
                if(href.includes('contact')) link.innerText = text.nav_contact;
            });
        }

    const fInfo = document.querySelectorAll('#footer .footer-contact p');
        
        // Kiểm tra xem có đủ thẻ không để tránh lỗi
        if (fInfo.length >= 3) {
            // 3 dòng đầu là địa chỉ
            fInfo[0].innerText = text.footer_addr_1;
            fInfo[1].innerText = text.footer_addr_2;
            fInfo[2].innerText = text.footer_addr_3;
            
            // Dòng thứ 4 (index 3) bây giờ là Email (vì đã xóa Phone)
            if (fInfo[3]) {
                fInfo[3].innerHTML = `<strong>${text.label_email}</strong> <span>${text.office_email}</span>`;
            }
        }
    
    const prodLinks = document.querySelectorAll('.footer-links:nth-of-type(3) ul li a');
    if (prodLinks.length >= 3) {
        prodLinks[0].innerText = text.cat_metal;
        prodLinks[1].innerText = text.cat_plastic;
        prodLinks[2].innerText = text.cat_food;
    }

    const copyText = document.querySelector('.copyright p');
    if (copyText) {
        const cName = document.querySelector('.copyright .sitename').innerText;
        copyText.innerHTML = `© Copyright <strong class="px-1 sitename">${cName}</strong> <span>${text.copyright_text}</span>`;
    }
}

function switchLanguage(lang) {
    if (lang !== 'en' && lang !== 'cn') return;
    currentLang = lang;
    localStorage.setItem("site_lang", lang);
    updateContent();
}

document.addEventListener('DOMContentLoaded', updateContent);