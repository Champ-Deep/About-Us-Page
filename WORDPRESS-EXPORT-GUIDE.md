# WordPress Export Guide
## Converting About Us Pages to WordPress

This guide provides multiple approaches to integrate these About Us pages into WordPress websites for both Lake B2B and Champions Group.

---

## 📋 Quick Overview

The About Us pages are built with:
- **HTML5** semantic structure
- **CSS3** with responsive design
- **Vanilla JavaScript** for interactivity
- **Font Awesome** icons
- **Google Fonts** (Inter & Montserrat)

---

## 🚀 Method 1: Page Template Approach (Recommended)

### Step 1: Create Custom Page Template

1. **In your WordPress theme folder**, create new PHP files:
   ```
   page-lake-b2b-about.php
   page-champions-group-about.php
   ```

2. **Copy the HTML content** from the respective HTML files, but wrap it in WordPress template structure:

```php
<?php
/*
Template Name: Lake B2B About Us
*/

get_header(); ?>

<div class="lake-b2b-about-wrapper">
    <!-- Copy HTML content from lake-b2b.html here -->
    <!-- Replace static content with WordPress functions where needed -->
</div>

<?php get_footer(); ?>
```

### Step 2: Enqueue Styles and Scripts

Add to your theme's `functions.php`:

```php
function about_us_assets() {
    if (is_page_template('page-lake-b2b-about.php')) {
        wp_enqueue_style('lake-b2b-about', get_template_directory_uri() . '/css/lake-b2b-about.css');
        wp_enqueue_script('lake-b2b-about', get_template_directory_uri() . '/js/lake-b2b-about.js', array('jquery'), '1.0', true);
    }
    
    if (is_page_template('page-champions-group-about.php')) {
        wp_enqueue_style('champions-about', get_template_directory_uri() . '/css/champions-about.css');
        wp_enqueue_script('champions-about', get_template_directory_uri() . '/js/champions-about.js', array('jquery'), '1.0', true);
    }
}
add_action('wp_enqueue_scripts', 'about_us_assets');
```

### Step 3: Upload Assets

1. Create folders in your theme:
   ```
   /wp-content/themes/your-theme/css/
   /wp-content/themes/your-theme/js/
   ```

2. Copy CSS and JS files:
   - `main.css` → `about-us-main.css`
   - `lake-b2b.css` → `lake-b2b-about.css`
   - `champions-group.css` → `champions-about.css`
   - `main.js` → `about-us-main.js`
   - `lake-b2b.js` → `lake-b2b-about.js`
   - `champions-group.js` → `champions-about.js`

### Step 4: Create WordPress Pages

1. Go to **Pages > Add New**
2. Create pages titled "About Lake B2B" and "About Champions Group"
3. Select the respective page templates
4. Publish the pages

---

## 🔧 Method 2: Plugin Approach

### Create Custom Plugin

1. **Create plugin folder**: `/wp-content/plugins/about-us-pages/`

2. **Main plugin file** (`about-us-pages.php`):

```php
<?php
/**
 * Plugin Name: Professional About Us Pages
 * Description: Lake B2B and Champions Group About Us pages
 * Version: 1.0
 * Author: Your Name
 */

// Prevent direct access
if (!defined('ABSPATH')) {
    exit;
}

class AboutUsPages {
    
    public function __construct() {
        add_action('init', array($this, 'init'));
        add_action('wp_enqueue_scripts', array($this, 'enqueue_assets'));
        add_shortcode('lake_b2b_about', array($this, 'lake_b2b_shortcode'));
        add_shortcode('champions_group_about', array($this, 'champions_group_shortcode'));
    }
    
    public function init() {
        // Register custom post type or pages if needed
    }
    
    public function enqueue_assets() {
        wp_enqueue_style('about-us-main', plugin_dir_url(__FILE__) . 'css/main.css');
        wp_enqueue_script('about-us-main', plugin_dir_url(__FILE__) . 'js/main.js', array('jquery'), '1.0', true);
        
        // Conditional loading based on page
        if (is_page('lake-b2b-about')) {
            wp_enqueue_style('lake-b2b-about', plugin_dir_url(__FILE__) . 'css/lake-b2b.css');
            wp_enqueue_script('lake-b2b-about', plugin_dir_url(__FILE__) . 'js/lake-b2b.js', array('jquery'), '1.0', true);
        }
        
        if (is_page('champions-group-about')) {
            wp_enqueue_style('champions-about', plugin_dir_url(__FILE__) . 'css/champions-group.css');
            wp_enqueue_script('champions-about', plugin_dir_url(__FILE__) . 'js/champions-group.js', array('jquery'), '1.0', true);
        }
    }
    
    public function lake_b2b_shortcode($atts) {
        ob_start();
        include plugin_dir_path(__FILE__) . 'templates/lake-b2b-about.php';
        return ob_get_clean();
    }
    
    public function champions_group_shortcode($atts) {
        ob_start();
        include plugin_dir_path(__FILE__) . 'templates/champions-group-about.php';
        return ob_get_clean();
    }
}

new AboutUsPages();
```

### Plugin Structure:
```
about-us-pages/
├── about-us-pages.php
├── css/
│   ├── main.css
│   ├── lake-b2b.css
│   └── champions-group.css
├── js/
│   ├── main.js
│   ├── lake-b2b.js
│   └── champions-group.js
└── templates/
    ├── lake-b2b-about.php
    └── champions-group-about.php
```

---

## 🎨 Method 3: Elementor Integration

### Step 1: Create Custom Elementor Widgets

1. **Create widget class**:

```php
class Lake_B2B_About_Widget extends \Elementor\Widget_Base {
    
    public function get_name() {
        return 'lake_b2b_about';
    }
    
    public function get_title() {
        return __('Lake B2B About', 'text-domain');
    }
    
    public function get_icon() {
        return 'fa fa-building';
    }
    
    public function get_categories() {
        return ['general'];
    }
    
    protected function render() {
        echo '<div class="lake-b2b-theme">';
        // Include your HTML structure here
        echo '</div>';
    }
}
```

### Step 2: Register Widgets

```php
function register_about_us_widgets() {
    \Elementor\Plugin::instance()->widgets_manager->register_widget_type(new Lake_B2B_About_Widget());
    \Elementor\Plugin::instance()->widgets_manager->register_widget_type(new Champions_Group_About_Widget());
}
add_action('elementor/widgets/widgets_registered', 'register_about_us_widgets');
```

---

## 📱 Method 4: Gutenberg Blocks

### Create Custom Blocks

1. **Register block**:

```php
function about_us_blocks() {
    wp_register_script(
        'about-us-blocks-editor',
        plugins_url('blocks/editor.js', __FILE__),
        array('wp-blocks', 'wp-element', 'wp-editor')
    );
    
    register_block_type('about-us/lake-b2b', array(
        'editor_script' => 'about-us-blocks-editor',
        'render_callback' => 'render_lake_b2b_block'
    ));
}
add_action('init', 'about_us_blocks');
```

2. **Block JavaScript** (`blocks/editor.js`):

```javascript
const { registerBlockType } = wp.blocks;
const { createElement } = wp.element;

registerBlockType('about-us/lake-b2b', {
    title: 'Lake B2B About Section',
    icon: 'building',
    category: 'common',
    
    edit: function() {
        return createElement('div', {
            style: { padding: '20px', background: '#f0f9ff' }
        }, 'Lake B2B About Section - Edit in Customizer');
    },
    
    save: function() {
        return null; // Rendered via PHP
    }
});
```

---

## 🔄 Content Management with ACF

### Install Advanced Custom Fields

1. **Install ACF Pro Plugin**
2. **Create field groups** for dynamic content

### Field Group Configuration

```php
if(function_exists('acf_add_local_field_group')):

acf_add_local_field_group(array(
    'key' => 'group_lake_b2b_about',
    'title' => 'Lake B2B About Content',
    'fields' => array(
        array(
            'key' => 'field_company_tagline',
            'label' => 'Company Tagline',
            'name' => 'company_tagline',
            'type' => 'text',
        ),
        array(
            'key' => 'field_mission_statement',
            'label' => 'Mission Statement',
            'name' => 'mission_statement',
            'type' => 'textarea',
        ),
        array(
            'key' => 'field_team_members',
            'label' => 'Team Members',
            'name' => 'team_members',
            'type' => 'repeater',
            'sub_fields' => array(
                array(
                    'key' => 'field_member_name',
                    'label' => 'Name',
                    'name' => 'member_name',
                    'type' => 'text',
                ),
                array(
                    'key' => 'field_member_role',
                    'label' => 'Role',
                    'name' => 'member_role',
                    'type' => 'text',
                ),
                array(
                    'key' => 'field_member_bio',
                    'label' => 'Bio',
                    'name' => 'member_bio',
                    'type' => 'textarea',
                ),
                array(
                    'key' => 'field_member_photo',
                    'label' => 'Photo',
                    'name' => 'member_photo',
                    'type' => 'image',
                ),
            ),
        ),
    ),
    'location' => array(
        array(
            array(
                'param' => 'page_template',
                'operator' => '==',
                'value' => 'page-lake-b2b-about.php',
            ),
        ),
    ),
));

endif;
```

---

## 🛠️ WordPress Integration Steps

### 1. Theme Compatibility

Add to your theme's CSS to ensure compatibility:

```css
/* WordPress compatibility */
.about-us-wrapper .wp-block-group {
    margin: 0;
    padding: 0;
}

.about-us-wrapper * {
    box-sizing: border-box;
}

/* Override theme conflicts */
.about-us-wrapper h1,
.about-us-wrapper h2,
.about-us-wrapper h3 {
    font-family: inherit !important;
    line-height: inherit !important;
}
```

### 2. Contact Form Integration

Replace the contact form with WordPress form plugins:

**Option A: Contact Form 7**
```html
[contact-form-7 id="123" title="Lake B2B Contact"]
```

**Option B: Gravity Forms**
```html
[gravityform id="1" title="false"]
```

**Option C: WPForms**
```html
[wpforms id="123"]
```

### 3. Dynamic Content

Replace static content with WordPress functions:

```php
<!-- Replace static company name -->
<h1><?php echo get_field('company_name') ?: 'Lake B2B'; ?></h1>

<!-- Replace static mission -->
<p><?php echo get_field('mission_statement') ?: 'Default mission text'; ?></p>

<!-- Dynamic team members -->
<?php if(have_rows('team_members')): ?>
    <div class="team-grid">
        <?php while(have_rows('team_members')): the_row(); ?>
            <div class="team-card">
                <div class="team-photo">
                    <?php $photo = get_sub_field('member_photo'); ?>
                    <img src="<?php echo $photo['url']; ?>" alt="<?php echo $photo['alt']; ?>" loading="lazy">
                </div>
                <div class="team-info">
                    <h3><?php the_sub_field('member_name'); ?></h3>
                    <p class="team-role"><?php the_sub_field('member_role'); ?></p>
                    <p class="team-bio"><?php the_sub_field('member_bio'); ?></p>
                </div>
            </div>
        <?php endwhile; ?>
    </div>
<?php endif; ?>
```

---

## 📋 Migration Checklist

### Pre-Migration
- [ ] Backup WordPress site
- [ ] Test on staging environment
- [ ] Check theme compatibility
- [ ] Plan content migration strategy

### Assets Migration
- [ ] Upload CSS files to theme/plugin
- [ ] Upload JavaScript files to theme/plugin
- [ ] Upload placeholder images
- [ ] Test font loading (Google Fonts)
- [ ] Test Font Awesome icons

### Functionality Testing
- [ ] Mobile responsiveness
- [ ] Contact form submission
- [ ] Navigation smooth scrolling
- [ ] Image gallery/modal
- [ ] Animated counters
- [ ] Testimonial slider
- [ ] All hover effects
- [ ] Accessibility features

### WordPress Integration
- [ ] Create/configure pages
- [ ] Set up ACF fields
- [ ] Test content editing
- [ ] Configure contact forms
- [ ] Test with common plugins
- [ ] Check SEO compatibility

### Performance Optimization
- [ ] Minify CSS/JS files
- [ ] Optimize images
- [ ] Test loading speeds
- [ ] Configure caching
- [ ] Test on various devices

---

## 🎯 Best Practices

### 1. WordPress Coding Standards
- Use WordPress hooks and filters
- Follow WordPress PHP coding standards
- Sanitize and escape all data
- Use WordPress functions where available

### 2. Performance Optimization
- Conditionally load assets only where needed
- Use WordPress's built-in jQuery
- Optimize images for web
- Implement lazy loading

### 3. Theme Compatibility
- Test with popular themes (Astra, GeneratePress, etc.)
- Use CSS specificity carefully
- Provide fallbacks for missing features
- Test with common plugins

### 4. Content Management
- Make content easily editable
- Use WordPress media library
- Implement proper image sizes
- Provide clear admin interfaces

### 5. SEO Considerations
- Use proper heading hierarchy
- Include alt text for images
- Implement structured data
- Optimize meta descriptions

---

## 🆘 Troubleshooting

### Common Issues

**CSS Conflicts:**
```css
/* Add higher specificity if needed */
.about-us-wrapper.about-us-wrapper h1 {
    /* Your styles */
}
```

**JavaScript Conflicts:**
```javascript
// Use noConflict mode if needed
jQuery(document).ready(function($) {
    // Your jQuery code
});
```

**Image Issues:**
```php
// WordPress image optimization
add_filter('wp_get_attachment_image_attributes', 'add_lazy_loading');
function add_lazy_loading($attr) {
    $attr['loading'] = 'lazy';
    return $attr;
}
```

**Mobile Issues:**
- Check viewport meta tag
- Test responsive breakpoints
- Verify touch interactions

---

## 📞 Support

For additional help with WordPress integration:

1. **Documentation**: Refer to WordPress Codex
2. **Community**: WordPress.org support forums
3. **Professional Help**: Consider hiring a WordPress developer
4. **Testing**: Always test on staging before production

---

## 📝 Notes

- These pages are designed to be WordPress-friendly
- All code follows web standards
- Responsive design works across devices
- Accessibility features included
- SEO-optimized structure
- Easy to customize and maintain

Remember to test thoroughly in your specific WordPress environment before going live!