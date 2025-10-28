# Digital Business Card

A modern, responsive digital business card built with React and styled with custom CSS. Features Font Awesome icons for social media links and a clean, professional design.

## 🚀 Features

- **Responsive Design**: Optimized for all screen sizes
- **Modern UI**: Clean and professional card-style layout
- **Font Awesome Icons**: Social media and contact icons
- **React Components**: Modular component architecture
- **Custom Styling**: Tailored CSS for a unique look

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

## 🛠️ Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/digitalBusinessCard.git
cd digitalBusinessCard/digital-business-card
```

2. Install dependencies:
```bash
npm install
```

3. Install Font Awesome packages:
```bash
npm install @fortawesome/react-fontawesome @fortawesome/free-solid-svg-icons @fortawesome/free-brands-svg-icons
```

## 🎯 Usage

1. Start the development server:
```bash
npm run dev
```

2. Open your browser and navigate to:
```
http://localhost:5173
```

## 📁 Project Structure

```
digital-business-card/
├── components/
│   ├── about.jsx          # About section component
│   ├── info.jsx           # Profile info and contact buttons
│   ├── interests.jsx      # Interests section component
│   └── footer.jsx         # Social media links footer
├── src/
│   ├── App.jsx            # Main application component
│   ├── App.css            # Global styles
│   └── main.jsx           # Application entry point
├── public/
│   └── index.html         # HTML template
├── package.json           # Project dependencies
└── README.md             # Project documentation
```

## 🎨 Customization

### Update Personal Information

Edit `components/info.jsx`:
```javascript
<h2 className="name--text">Your Name</h2>
<p className="job--title">Your Job Title</p>
<a href="https://yourwebsite.com" className="website--link">yourwebsite.com</a>
```

### Update About Section

Edit `components/about.jsx` to customize your bio.

### Update Interests

Edit `components/interests.jsx` to list your interests.

### Update Social Links

Edit `components/footer.jsx` to add your social media profiles:
```javascript
<a href="https://github.com/yourusername" target="_blank" rel="noopener noreferrer">
  <FontAwesomeIcon icon={faGithub} />
</a>
```

### Styling

Modify `src/App.css` to change colors, fonts, spacing, and other visual elements.

## 🎨 Color Scheme

- Background: `#1A1B21`
- Text Primary: `#FFFFFF`
- Text Secondary: `#F3BF99`
- Footer Background: `#161619`
- Button Primary: `#5093E2`

## 🧩 Components

- **Info**: Displays profile picture, name, job title, website, and contact buttons (Email & LinkedIn)
- **About**: Shows a brief professional bio
- **Interests**: Lists personal and professional interests
- **Footer**: Contains social media icon links

## 📦 Technologies Used

- **React** - JavaScript library for building user interfaces
- **Vite** - Fast build tool and dev server
- **Font Awesome** - Icon library for social media and contact icons
- **CSS3** - Custom styling

## 🚀 Build for Production

To create an optimized production build:

```bash
npm run build
```

The build files will be in the `dist/` directory.

## 🌐 Deployment

You can deploy this project to:
- **Vercel**: `vercel --prod`
- **Netlify**: Drag and drop the `dist/` folder
- **GitHub Pages**: Use `gh-pages` package

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👤 Author

**Your Name**
- GitHub: [@hi8esh](https://github.com/hi8esh)
- LinkedIn: [Hitesh Singh Solanki](https://linkedin.com/in/hi8esh)
- Twitter: [@hi8esh_](https://twitter.com/hi8esh_)

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Contact
- GitHub: [github.com/hi8esh](https://github.com/hi8esh)  
- Repository issues: [Report an issue](https://github.com/hi8esh/digital-business-card/issues)  
- Email: [hiteshsinghsolanki@outlook.com](mailto:hiteshsinghsolanki@outlook.com)