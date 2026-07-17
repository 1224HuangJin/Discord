---
# Main Rendering Mode: Instructs VitePress to use the built-in, eye-catching "Home Layout" template, 
# instead of the default sidebar-styled documentation layout.
# Documentation: https://vitepress.dev/reference/default-theme-home-page
layout: home

# =========================================================================
# Hero Section Configuration (The main visual block at the top)
# =========================================================================
hero:
  # Main Title: The primary name of your project, rendered in a bold, large font with a gradient.
  name: "My Awesome Project"
  
  # Subtitle: A concise description or slogan displayed right after the main project name.
  text: "A VitePress Site"
  
  # Tagline: A smaller supporting sentence below the subtitle for extra branding or positioning.
  tagline: My great project tagline
  
  # Hero Image: The brand logo or product screenshot shown on the right side (desktop) or center (mobile).
  image:
    src: "https://avatars.githubusercontent.com/u/169712528" # For local images, ensure the file exists in your 'public' directory.
    alt: "... Logo" # Alternative text for screen readers or when the image fails to load.
    
  # Call to Action (CTA) Buttons: Links that guide users to core sections of your site.
  actions:
    # Brand Theme Button: Uses the prominent accent theme color to attract the most attention (for core docs).
    - theme: brand
      text: Markdown Examples
      link: /en/markdown-examples
    # Alternative Theme Button: Uses a low-profile, semi-transparent background for secondary reference pages.
    - theme: alt
      text: API Examples
      link: /en/api-examples

# =========================================================================
# Features Grid Configuration (The grid matrix below the Hero section)
# =========================================================================
features:
  # First Feature Card
  - title: Feature A
    details: Lorem ipsum dolor sit amet, consectetur adipiscing elit
  # Second Feature Card
  - title: Feature B
    details: Lorem ipsum dolor sit amet, consectetur adipiscing elit
  # Third Feature Card
  - title: Feature C
    details: Lorem ipsum dolor sit amet, consectetur adipiscing elit

# =========================================================================
# Web Page Metadata Configuration (SEO & Social Share Cards)
# Injects tags into the HTML <head> of this specific page. When this link is shared on platforms 
# like Discord, Twitter (X), Telegram, etc., these Open Graph (og:) metas generate a rich preview card.
# =========================================================================
head:
  # Open Graph Protocol: Declares that the current webpage type is a standalone website.
- - meta
  - property: og:type
    content: website
    
  # Open Graph Protocol: Sets the primary title shown on social media preview cards.
- - meta
  - property: og:title
    content: Vitepress Exemple Website示例网站 - 1224HuangJin
    
  # Open Graph Protocol: Specifies the preview image (thumbnail URL) for social share links.
- - meta
  - property: og:image
    content: https://avatars.githubusercontent.com/u/169712528
    
  # Open Graph Protocol: Sets the canonical/official absolute URL of this webpage.
- - meta
  - property: og:url
    content: https://google.com/
    
  # Standard SEO: Injects the HTML <title> attribute to help search engines index your site properly.
- - meta
  - name: title
    content: Vitepress 示例网站 - 1224HuangJin
    
  # Twitter Card Layout: Instructs Twitter (X) to render a rich, large horizontal image card summary.
- - meta
  - name: twitter:card
    content: summary_large_image
    
  # Shortcut Icon: Assigns a unique Favicon for the browser tab browser when viewing the English homepage.
- - link
  - rel: icon
    type: image/icon
    href: https://avatars.githubusercontent.com/u/169712528
---

---

<!-- 
=========================================================================
Append Dynamic Content via Relative Path Inclusion
=========================================================================
-->
<!-- A VitePress-specific global inclusion syntax.
     Since the English homepage is located inside a sub-folder (e.g., '/en/index.md'), 
     the path utilizes `../README.md` to navigate one level up into the root directory. 
     This automatically grabs your global README content and appends it beautifully to the bottom of the page. -->
<!--@include: ../README.md-->