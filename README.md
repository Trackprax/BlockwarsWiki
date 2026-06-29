# 🎮 Blockwars Wiki

The ultimate fanmade wiki for Blockwars! A community-driven encyclopedia with guides, strategies, items, and tactics.

## 📖 Features

✅ **Interactive Wiki** - Browse guides, strategies, and information  
✅ **Admin Panel** - Easy-to-use customization without coding  
✅ **Image Upload** - Add images frequently  
✅ **Custom Cards** - Create interactive redirect cards  
✅ **Hyperlinks** - Add links throughout content  
✅ **Dark Theme** - Cool red and neon aesthetic  
✅ **Responsive Design** - Works on mobile and desktop  

## 🚀 Getting Started

1. Open `index.html` in your browser to view the wiki
2. Click "⚙️ CUSTOMIZE" to access the admin panel (top right)
3. Edit pages, upload images, and create cards

## 📄 Pages

- **Getting Started** - Your first match and controls
- **Controls** - Keyboard bindings and controls
- **Tips & Tricks** - Advanced strategies
- **Weapons** - All available weapons
- **Armor** - Armor sets and protection
- **Kits** - Pre-built loadouts
- **Maps** - Available maps and layouts
- **Ore Locations** - Resource locations
- **Team Play** - Teamwork and coordination

## 🔧 Admin Panel

### Edit Pages
- Select a page from the dropdown
- Edit title, content, and add an image
- Save your changes

### Create Cards
- Add interactive cards that redirect people
- Customize title, emoji icon, description
- Choose where the card links to

### Upload Images
- Upload images to use throughout your wiki
- Max 5MB per image
- Supported formats: JPG, PNG, GIF, WebP

## 🌐 Hosting on GitHub Pages

Your wiki is already set up to be deployed on GitHub Pages! Your site will be live at:
```
https://Trackprax.github.io/BlockwarsWiki
```

## 📝 Data Storage

All your edits are stored locally in your browser using localStorage. When you update:
- Pages are saved in `blockwarsPages`
- Cards are saved in `blockwarsCards`
- Images are saved in `blockwarsImages`

**Note:** Data persists on the same device/browser. For multiple devices, consider using a backend database.

## 🎨 Customization

Edit `style.css` to customize colors, fonts, and layout:
- `--primary-color`: Change red (#ff0000) to your preferred color
- `--secondary-color`: Dark background color
- Font family and sizes can be adjusted

## 📂 File Structure

```
BlockwarsWiki/
├── index.html          # Homepage
├── guides.html         # Guides page
├── items.html          # Items page
├── admin.html          # Admin panel
├── style.css           # Main stylesheet
├── script.js           # Wiki functionality
├── admin-script.js     # Admin panel functionality
└── README.md           # This file
```

## 🎯 Usage Tips

1. **Add Hyperlinks** - Use format `[Link Text](https://example.com)` in content
2. **Add Images** - Upload in admin panel, then paste URL in page editor
3. **Create Cards** - Make navigation cards that link to different sections
4. **SEO** - Add keywords in page content for better search results

## 🐛 Troubleshooting

**Pages not saving?** - Check if localStorage is enabled in your browser  
**Images not showing?** - Ensure image URLs are correct (use full URLs)  
**Admin panel not loading?** - Clear browser cache and refresh  

## 📖 Learn More

- [GitHub Pages Documentation](https://pages.github.com/)
- [HTML/CSS Reference](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [JavaScript Basics](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

## 📝 License

This wiki is open-source and free to use and modify!

---

**Made with ❤️ for the Blockwars community**