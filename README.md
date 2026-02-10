# 📄 Resume-as-Code

A modern, developer-friendly resume system. Edit your resume in Markdown, preview changes live in your browser, and export to a perfectly formatted PDF.

## ✨ Features

- **📝 Markdown-based** - Write your resume in clean, version-controllable Markdown
- **👁️ Live Preview** - See changes instantly in your browser as you type
- **🎨 Professional Styling** - "Scientific Pro" design with clean typography
- **📄 PDF Export** - One-command export to perfectly formatted PDF
- **🔄 Hot Reload** - Automatic browser refresh on file changes
- **📱 Responsive** - Optimized for both screen and print

## 🚀 Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Start Live Preview
```bash
npm run dev
```
This will open your browser at `http://localhost:3000` with live preview.

### 3. Export to PDF
```bash
npm run build
```
This generates `resume.pdf` in the project root.

## 📁 Project Structure

```
resumeMaker/
├── resume.md          # Your resume content (edit this!)
├── style.css          # Professional styling with print optimization
├── index.html         # Live preview page
├── build-pdf.js       # PDF export script
├── package.json       # Dependencies and scripts
└── vite.config.js     # Dev server configuration
```

## ✏️ Editing Your Resume

1. Open `resume.md` in your favorite text editor
2. Make your changes
3. Save the file
4. See the changes instantly in your browser

### Writing Tips

- **Use X-Y-Z Formula**: Accomplished [X] by doing [Y], resulting in [Z]
- **Be Specific**: Use numbers and metrics
- **F-Pattern Layout**: Most important info at the top and left
- **Keep it Concise**: One page is ideal, two pages max

## 🎨 Customization

### Modify Colors
Edit CSS variables in `style.css`:
```css
:root {
  --primary-color: #1a1a1a;
  --accent-color: #2563eb;
  /* ... more variables */
}
```

### Change Font
Replace the Google Fonts import in `style.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=YourFont:wght@400;600;700&display=swap');
```

## 🖨️ PDF Export Options

### Option 1: Using the Build Script (Recommended)
```bash
npm run build
```

### Option 2: Print from Browser
1. Open live preview (`npm run dev`)
2. Press `Ctrl+P` (or `Cmd+P` on Mac)
3. Select "Save as PDF"
4. Ensure "Background graphics" is enabled

## 🛠️ Tech Stack

- **Vite** - Lightning-fast dev server with HMR
- **Marked** - Markdown parser for live preview
- **md-to-pdf** - PDF generation engine
- **Inter Font** - Professional, readable typography

## 📝 License

MIT - Feel free to use this template for your own resume!

---

**Made with ❤️ for developers who love clean code and beautiful resumes**
