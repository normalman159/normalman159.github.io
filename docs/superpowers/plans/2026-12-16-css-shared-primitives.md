# Kế hoạch chuẩn hóa CSS dùng chung và giảm trùng lặp định nghĩa class

**Mục tiêu.** Loại bỏ việc viết lại và hardcode các định nghĩa CSS lặp lại giữa 6 file trong `assets/css/` bằng một lớp **Design Tokens + Shared Primitives** kết hợp với các tiện ích Tailwind v4 có sẵn từ `al_folio_core`, đồng thời tuân thủ tuyệt đối các ràng buộc kiến trúc của `al-folio` v1.x.

**Hiện trạng.** Hiện tại 6 stylesheet riêng lẻ (`assets/css/home-overview.css`, `assets/css/personal-cv.css`, `assets/css/project-index.css`, `assets/css/publication-index.css`, `assets/css/publication-project.css`, `assets/css/research-overview.css`) tự định nghĩa lại các pattern giống nhau dưới các tên class BEM khác nhau:
- **Base trang, link & `:focus-visible`**: lặp lại `padding-bottom: 2rem`, style link gạch chân `--global-theme-color`, và focus ring `2px solid var(--global-theme-color)` ở 4–6 file.
- **Header trang có đường kẻ dưới**: `.personal-cv__header`, `.publication-index__header`, `.research-overview__header` lặp `border-bottom: 1px solid var(--global-divider-color)` và `h1` `clamp(2rem, 4.5vw, 3rem)`.
- **Nút bấm / action link**: `.home-overview__action`, `.home-overview__contact`, `.personal-cv__pdf`, `.project-index__primary`, `.publication-action`, `.publications .links .btn` lặp lại `border`, `border-radius`, `padding`, `inline-flex`/`inline-block`.
- **Card viền mỏng**: `.home-overview__project`, `.research-overview__directions article`, `.project-index__item--featured`, `.publication-pipeline li`, `.publication-case`, `.publication-case-predictions > div`.
- **Danh sách ngăn cách bởi `border-top` (`+`)**: `.personal-cv__sections section + section`, `.personal-cv__entry + .personal-cv__entry`, `.project-index__item + .project-index__item`, `.research-overview__work article`, `.publication-citation`.
- **Reset list**: `margin: 0; padding: 0; list-style: none;` lặp trên 7 selector.
- **Magic numbers**: `border-radius` dùng rời rạc (`0.2rem`, `0.3rem`, `0.375rem`, `0.4rem`, `0.45rem`, `0.5rem`), `scroll-margin-top` hardcode `5rem` hoặc `--cv-navbar-offset`.

## 1. Ràng buộc kiến trúc (`al-folio` v1.x)

- **Không thêm `_sass/`, `assets/tailwind/`, `tailwind.config.js`** hay script `build:css` / `build:tailwind` trong `package.json` (bị chặn bởi `test/style_contract.js` và `docs/BOUNDARIES.md`).
- **Không thêm file mới trong `_layouts/`** ngoài `_layouts/publication-project.liquid`.
- **Tận dụng hạ tầng sẵn có của `al_folio_core`**:
  - Các biến màu/theme toàn cục (`--global-theme-color`, `--global-divider-color`, `--global-bg-color`, `--global-text-color`, `--global-text-color-light`, `--global-code-bg-color`).
  - `assets/css/tailwind.css` đã được prebuild trong gem (chỉ dùng các utility chuẩn có sẵn trong `tailwind.css`, không dùng arbitrary values như `rounded-[0.45rem]` vì starter không chạy Tailwind CLI).
- **Giữ nguyên cấu hình minifier**: `jekyll-minifier.compress_css: false` trong `_config.yml` (theo `test/integration_css_minify.sh`).

## 2. Thiết kế lớp CSS dùng chung (`assets/css/site-shared.css`)

- [x] Tạo `assets/css/site-shared.css` gồm 2 phần rõ ràng:
  1. **Design Tokens (`:root`)**:
     - `--site-radius-xs: 0.2rem;`
     - `--site-radius-sm: 0.375rem;`
     - `--site-radius-md: 0.45rem;`
     - `--site-radius-lg: 0.5rem;`
     - `--site-radius-pill: 999px;`
     - `--site-space-section: 1.75rem;`
     - `--site-space-page-bottom: 2rem;`
     - `--site-scroll-offset: 5rem;`
     - `--site-focus-outline: 2px solid var(--global-theme-color);`
  2. **Shared Primitives** (tên class trung tính, không gắn tên trang):
     - `.site-page`: chuẩn hóa `padding-bottom`, link underline (`--global-theme-color`, `text-underline-offset: 0.16em`, `overflow-wrap: anywhere`), và `:focus-visible`.
     - `.site-page-header`: header có `padding-bottom`, `border-bottom: 1px solid var(--global-divider-color)`, và `h1` responsive `clamp(2rem, 4.5vw, 3rem)`.
     - `.site-btn` + biến thể `.site-btn--primary`, `.site-btn--outline`: gom style nút bấm/action link dùng chung.
     - `.site-card`: gom style khung viền `1px solid var(--global-divider-color)`, `border-radius: var(--site-radius-md)`, `padding`.
     - `.site-pill`: gom style thẻ tag/chip bo tròn (`border-radius: var(--site-radius-pill)`).
     - `.site-divider-list > * + *`: gom pattern `margin-top` + `padding-top` + `border-top: 1px solid var(--global-divider-color)`.
     - `.site-list-reset`: gom `margin: 0; padding: 0; list-style: none;`.

## 3. Áp dụng Hybrid và thu gọn 6 file CSS theo trang

- [x] **Kết hợp Tailwind utilities có sẵn**: đối với các khối chỉ cần `display: flex`, `flex-wrap`, `grid`, `gap-*`, `mt-*`, ưu tiên dùng utility class chuẩn có sẵn trong Tailwind build từ `al_folio_core` ngay trong markup của `_pages/*.md` thay vì tạo thêm class BEM chỉ để dàn layout. Repo cấu hình `style_engine: tailwind`, Tailwind `4.1.18`, `preflight: false` và entry `assets/tailwind/app.css`; stylesheet build được kiểm tra là có mặt ở `/assets/css/tailwind.css` bởi `test/integration_css_minify.sh`. Markup hiện dùng utility `flex`, `flex-wrap` và `grid`; các khoảng cách theo ngữ cảnh vẫn do CSS trang điều khiển.
- [x] **Liên kết `site-shared.css`** cùng với CSS riêng (nếu còn) trên các trang/layout:
  - `_pages/about.md` (`home-overview.css`, `publication-index.css`)
  - `_pages/cv.md` (`personal-cv.css`)
  - `_pages/projects.md` (`project-index.css`)
  - `_pages/publications.md` (`publication-index.css`)
  - `_pages/research.md` (`research-overview.css`)
  - `_layouts/publication-project.liquid` (`publication-project.css`)
- [x] **Cắt bỏ các rule trùng lặp** trong 6 file CSS theo trang, chỉ giữ lại phần thực sự đặc thù:
  - `home-overview.css`: giữ style `.home-overview__internship` (viền trái dày) và `.home-overview__news-item` (grid thời gian/nội dung).
  - `personal-cv.css`: giữ `--cv-navbar-offset`, grid 2 cột `.personal-cv__layout`, sticky `.personal-cv__toc`, `.personal-cv__jump` trên mobile và `.personal-cv__award-year`.
  - `project-index.css`: giữ responsive grid 2 cột của `.project-index__item--with-preview` và `.project-index__preview`.
  - `publication-index.css`: giữ các selector tích hợp `jekyll-scholar` (`ol.bibliography`, `.badge`, `.author > em`) và logic ẩn/hiện theo `:has(#bibsearch)` / `li.unloaded`.
  - `publication-project.css`: giữ `.publication-pipeline`, `.publication-results-table` (cuộn ngang, `tabular-nums`, căn cột), `.publication-case-predictions`, và `.publication-citation`.
  - `research-overview.css`: giữ grid 3 cột `@media (min-width: 900px)` cho `.research-overview__directions`.
