# Android Documentation Website - Development Guide

## Project Overview
This is a comprehensive Android learning documentation website built with Next.js, React, TypeScript, and Tailwind CSS. It features a three-column layout inspired by Flutter and Android Developer documentation sites.

## Architecture

### Technology Stack
- **Framework**: Next.js 16 with React
- **Language**: TypeScript
- **Styling**: Tailwind CSS with custom Android color palette
- **Font**: Poppins (Google Fonts)
- **State Management**: React Context for theme management
- **Content**: JSON-based content structure

### Project Structure
```
src/
├── components/
│   ├── layout/           # Main layout components
│   │   ├── TopNavbar.tsx
│   │   ├── LeftSidebar.tsx
│   │   └── RightSidebar.tsx
│   ├── common/           # Reusable components
│   │   ├── SearchBar.tsx
│   │   ├── CategoryMenu.tsx
│   │   ├── ContentDisplay.tsx
│   │   ├── CodeBlock.tsx
│   │   ├── MCQBlock.tsx
│   │   └── ThemeProvider.tsx
│   └── LandingPage.tsx
├── pages/
│   ├── _app.tsx          # App entry point
│   ├── _document.tsx     # HTML template
│   ├── index.tsx         # Landing page
│   └── docs.tsx          # Documentation layout
├── hooks/
│   └── useTheme.ts       # Theme management hook
├── types/
│   └── index.ts          # TypeScript type definitions
└── styles/
    └── globals.css       # Global styles

public/
└── content/
    └── android-basics.json  # Documentation content
```

## Key Features

### 1. Top Navigation Bar
- Android logo with "Docs" badge
- Category dropdown menus with subcategories
- Search icon (expandable search bar)
- Dark mode toggle
- Responsive design

### 2. Left Sidebar
- Lists all topics for the selected category
- Shows topic descriptions
- Highlights currently selected topic
- Scrollable for long lists
- Responsive: hidden on small screens

### 3. Main Content Area
- Displays selected topic content
- Supports multiple content types:
  - Definitions (highlighted boxes)
  - Paragraphs with explanations
  - Code examples (with copy button)
  - MCQ questions with explanations
  - Related resource links
- Responsive layout with proper spacing
- Cards for visual separation

### 4. Right Sidebar
- Table of contents with nested headings
- Smooth scroll to heading functionality
- Highlights current heading
- Responsive: hidden on small screens

### 5. Dark Mode
- Toggle in top navbar
- Persisted in localStorage
- Uses Tailwind CSS dark mode class
- Smooth transitions

### 6. Landing Page
- Hero section with call-to-action
- Category cards grid
- Features showcase
- Links to Android Studio and official docs

## Content Structure

Content is stored in JSON format in `public/content/android-basics.json`:

```json
{
  "categories": [
    {
      "id": "basics",
      "title": "Basics",
      "slug": "basics",
      "subcategories": [
        {
          "id": "fundamentals",
          "title": "Fundamentals",
          "slug": "fundamentals",
          "topics": [
            {
              "id": "intro-android",
              "title": "Introduction to Android",
              "slug": "intro-android",
              "description": "...",
              "sections": [...],
              "headings": [...],
              "relatedLinks": [...]
            }
          ]
        }
      ]
    }
  ]
}
```

## Color Scheme

### Android Color Palette (Primary)
- `android-50`: #e8f5e9 (Very light)
- `android-500`: #4caf50 (Main green)
- `android-700`: #388e3c (Dark green)
- `android-light`: #a4de6c (Light green for badges)

### Additional Colors
- Primary: #4caf50
- Secondary: #2196F3
- Accent: #FF9800
- Dark mode background: #121212

### Typography
- Font Family: Poppins
- H1: 2.5rem, weight 700, dark green (#1b5e20)
- H2: 1.875rem, weight 600, medium green (#2e7d32)
- H3: 1.5rem, weight 600, green (#388e3c)
- H4: 1.25rem, weight 500, light green (#43a047)

## How to Run

### Development
```bash
npm run dev
```
Visit http://localhost:3000

### Build for Production
```bash
npm run build
npm start
```

### Lint
```bash
npm run lint
```

## Development Tasks (VS Code)

- **Start Development Server**: Ctrl+Shift+B (or Cmd+Shift+B on Mac)
- **Build Production**: Available in Tasks menu

## Adding New Content

1. Edit `public/content/android-basics.json`
2. Add new categories, subcategories, or topics
3. Each section needs:
   - `id`: Unique identifier
   - `title`: Display name
   - `slug`: URL-friendly name
   - `description`: Brief explanation
   - `sections`: Array of content blocks
   - `headings`: Array for table of contents

### Section Types
- `definition`: Highlighted definition box
- `paragraph`: Regular paragraph text
- `example`: Example section with code
- `code`: Code block with language support
- `mcq`: Multiple choice question

## Future Enhancements

- [ ] Search functionality implementation
- [ ] Code syntax highlighting (Prism.js)
- [ ] Code execution environment
- [ ] Practice exercises system
- [ ] User progress tracking
- [ ] Comments/discussions
- [ ] Video embedding support
- [ ] PDF export
- [ ] Mobile app version
- [ ] Analytics integration
- [ ] SEO optimization
- [ ] Internationalization (i18n)

## Contributing

When adding new features:
1. Maintain the existing folder structure
2. Follow the component organization
3. Use Tailwind CSS for styling
4. Ensure responsive design
5. Test dark mode compatibility
6. Add TypeScript types for all props
7. Keep JSON content properly formatted

## Common Customization Points

### Change Primary Color
Edit `tailwind.config.js` - change `android` color values

### Modify Heading Styles
Edit `src/styles/globals.css` - modify h1-h4 styles

### Add Categories
Edit `public/content/android-basics.json` - add to categories array

### Update Font
Edit `src/styles/globals.css` and `tailwind.config.js`

## Troubleshooting

### Build Errors
```bash
rm -rf .next
npm run build
```

### TypeScript Errors
```bash
npm run lint
```

### Development Server Not Running
- Check port 3000 is not in use
- Try: `npm run dev`

## Performance Notes
- Next.js automatically optimizes images
- Static content is pre-rendered at build time
- Dynamic content loads via JSON
- Tailwind CSS is purged for production
- No external dependencies for core functionality

## Browser Support
- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

---

**Last Updated**: June 3, 2026
