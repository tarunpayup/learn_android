# Android Documentation Website

A comprehensive Android learning platform built with Next.js, React, TypeScript, and Tailwind CSS. Inspired by Flutter and Android Developer documentation sites.

## 🎯 Features

- **📚 Comprehensive Documentation**: Well-organized Android topics from basics to advanced concepts
- **🎨 Beautiful UI**: Modern design with Android color palette
- **🌙 Dark Mode**: Toggle between light and dark themes
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **🔍 Search Functionality**: Find topics and content quickly
- **💻 Code Examples**: Interactive code blocks with copy functionality
- **❓ MCQ Practice**: Test your knowledge with multiple-choice questions
- **📎 Internal Linking**: Table of contents with smooth scroll navigation
- **🎯 Category Navigation**: Browse topics through intuitive category dropdowns

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
├── src/
│   ├── components/     # React components
│   ├── hooks/          # Custom React hooks
│   ├── pages/          # Next.js pages
│   ├── styles/         # Global CSS
│   └── types/          # TypeScript types
├── public/
│   └── content/        # JSON documentation files
└── .github/
    └── copilot-instructions.md  # Development guide
```

## 🎨 Design System

### Colors
- **Primary**: Android Green (#4caf50)
- **Secondary**: Blue (#2196F3)
- **Accent**: Orange (#FF9800)
- **Dark Mode Background**: #121212

### Typography
- **Font**: Poppins (Google Fonts)
- **Headings**: H1, H2, H3, H4 with different colors

## 📝 Adding Content

Content is managed as JSON in `public/content/`:

1. Create or edit `android-basics.json`
2. Follow the structure:
   - Categories → Subcategories → Topics → Sections
3. Supported section types:
   - `definition`: Highlighted definitions
   - `paragraph`: Regular text content
   - `example`: Example explanations
   - `code`: Code blocks (Java, Kotlin, etc.)
   - `mcq`: Multiple choice questions

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 📚 Documentation

See [.github/copilot-instructions.md](.github/copilot-instructions.md) for detailed development guide.

## 🌐 Site Navigation

- **Home** (`/`): Landing page with category overview
- **Docs** (`/docs`): Main documentation with three-column layout
  - Top Navbar: Categories and dark mode
  - Left Sidebar: Topic selection
  - Center: Content display
  - Right Sidebar: Table of contents

## 🎯 Key Components

### TopNavbar
- Logo and site title
- Category dropdown menus
- Search bar (expandable)
- Dark mode toggle

### LeftSidebar
- Topic list for selected category
- Shows descriptions
- Highlights current topic

### ContentDisplay
- Renders different content types
- Code highlighting and copy button
- MCQ questions with explanations
- Related resources section

### RightSidebar
- Hierarchical table of contents
- Smooth scroll to sections
- Active section highlighting

## 🔧 Customization

### Change Primary Color
Edit `tailwind.config.js` and update the `android` color values.

### Modify Typography
Edit `src/styles/globals.css` for heading and text styles.

### Add New Categories
Update `public/content/android-basics.json` with new categories.

### Update Font
Change the font import in `src/styles/globals.css` and `tailwind.config.js`.

## 🌙 Dark Mode

- Automatically detects system preference
- Toggle available in top navbar
- Preference persisted in localStorage
- Smooth transitions between themes

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

Sidebars are hidden on mobile for better readability.

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Docker
```bash
docker build -t android-docs .
docker run -p 3000:3000 android-docs
```

### Traditional Server
```bash
npm run build
npm start
```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Build Failures
```bash
rm -rf .next node_modules
npm install
npm run build
```

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📞 Support

For issues and questions, please open an issue on GitHub or contact the development team.

## 🎓 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Android Developer](https://developer.android.com)
- [TypeScript](https://www.typescriptlang.org)

---

**Built with ❤️ for Android Developers**

Last Updated: June 3, 2026
