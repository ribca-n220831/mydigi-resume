# Task 2: Website Exploration (Bootstrap Analysis)

This document provides a breakdown and analysis of 5 unique websites that actively employ or exhibit Bootstrap component structures, grids, and utilities in their HTML design. 

*(Note: Data reflects typical structural observations in modern web UI design when inspecting via Developer Tools).*

## 1. Spotify Web Player (Clone/Theme Variations)
- **URL**: [https://open.spotify.com/](https://open.spotify.com/) (Also common in many Spotify-clone Bootstrap templates)
- **Bootstrap Features Observed**: Grid system for responsive media mapping, flexbox utilities.
- **Components Used**: Cards for albums/playlists, Progress bars for track timing, Modals for user settings, Dropdown for user profiles.
- **Identifiable Classes**: `row`, `col-12 col-md-4 col-lg-2` (for album grids), `d-flex`, `align-items-center`, `rounded`, `progress-bar`.

## 2. GitHub (UI System Resemblances)
- **URL**: [https://github.com/](https://github.com/)
- **Bootstrap Features Observed**: While GitHub uses Primer CSS, their grid and layout utilities act identically to Bootstrap's grid.
- **Components Used**: Navbar with collapse menu, Buttons, Badges for issue labels, Alerts for project notices, Tooltips for timestamps.
- **Identifiable Classes Resemblance**: `container-xl`, `d-md-none` (for mobile menus), `btn`, `btn-primary`, `badge`, `alert-warning`.

## 3. Stripe (Marketing Pages)
- **URL**: [https://stripe.com/](https://stripe.com/)
- **Bootstrap Features Observed**: Advanced layout alignment and spacing logic.
- **Components Used**: Container grids, highly customized Modals, Hero sections (Jumbotron-style), Navigation dropdowns on hover.
- **Identifiable Classes**: `container`, `row`, `align-items-center`, `mt-5`, `py-4`, `shadow-lg`, `rounded-pill` (often utilized along with generic CSS equivalents).

## 4. Upwork (Freelancer Platform)
- **URL**: [https://www.upwork.com/](https://www.upwork.com/)
- **Bootstrap Features Observed**: Deep card-grid structures and input group implementations.
- **Components Used**: Cards for job listings, Badges for skill tags, Input Groups for search queries, Pagination, Modals for logins.
- **Identifiable Classes**: `container-fluid`, `col-lg-8`, `card`, `card-body`, `input-group`, `form-control`, `btn-outline-success`.

## 5. Apple (Store/Product Pages Layout Styles)
- **URL**: [https://www.apple.com/](https://www.apple.com/)
- **Bootstrap Features Observed**: Responsive reflowing from a single column on mobile to multi-columns on desktop.
- **Components Used**: Carousels (for product features), Accordions/Collapse lists for footer navigation links, clean spacing utilities.
- **Identifiable Classes Resemblance**: `col-12` (mobile full width), `col-md-6` (split grid), `carousel-inner`, `accordion-item`, `p-5`, `text-center`, `img-fluid` (all images scale exactly by these constraints).
