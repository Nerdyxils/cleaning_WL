# CleanUp+ - Professional Cleaning Company Website

A modern, responsive single-page website template for cleaning companies. Built with React and Vite, featuring a clean design with teal-green (#3B8A7F) and red/pink (#ef2d56) brand colors.

## 🚀 Features

- **Fully Responsive Design** - Works perfectly on all devices
- **Modern UI/UX** - Clean, professional design with smooth animations
- **Single Page Layout** - Easy navigation with smooth scrolling
- **Contact Form** - Functional contact form with validation
- **Portfolio Section** - Before/after cleaning showcase
- **Testimonials** - Client feedback display
- **SEO Optimized** - Semantic HTML structure
- **Easy Customization** - Well-commented code for easy modifications

## 🎨 Design Sections

1. **Header** - Navigation menu with call-to-action button
2. **Hero Section** - Eye-catching headline with background image
3. **Services** - Three main service offerings with icons
4. **Portfolio** - Before/after cleaning transformations
5. **Testimonials** - Client reviews and ratings
6. **Contact** - Contact form and company information
7. **Footer** - Links, social media, and company details

## 🛠️ Technology Stack

- **Frontend Framework** - React 18
- **Build Tool** - Vite
- **Styling** - CSS3 with CSS Variables
- **Typography** - Poppins font family
- **Icons** - Emoji icons (easily replaceable with custom icons)

## 📁 Project Structure

```
cleaning-website/
├── public/
│   └── images/          # Place your images here
├── src/
│   ├── components/      # React components
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── Services.jsx
│   │   ├── Portfolio.jsx
│   │   ├── Testimonials.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx          # Main app component
│   ├── App.css          # Global styles
│   └── main.jsx         # Entry point
├── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- npm or yarn

### Installation

1. **Clone or download the project**
   ```bash
   cd cleaning-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The built files will be in the `dist/` folder, ready for deployment.

## 🖼️ Adding Images

1. **Create the images folder** (already created at `public/images/`)
2. **Add your images** with these recommended names:
   - `cleaning1.jpg` - Hero background image
   - `cleaning2.jpg` - Portfolio before image 1
   - `cleaning3.jpg` - Portfolio after image 1
   - `cleaning4.jpg` - Portfolio before image 2
   - `cleaning5.jpg` - Portfolio after image 2
   - `cleaning6.jpg` - Portfolio before image 3
   - `avatar1.jpg` - Testimonial avatar 1
   - `avatar2.jpg` - Testimonial avatar 2
   - `avatar3.jpg` - Testimonial avatar 3

3. **Update image paths** in the components if you use different names

## 🎨 Customization Guide

### Brand Colors

Update the CSS variables in `src/App.css`:

```css
:root {
  --primary-color: #3B8A7F;      /* Your teal-green */
  --accent-color: #ef2d56;       /* Your red/pink */
  /* ... other variables */
}
```

### Company Information

Update the following files with your company details:

- **Company Name**: Update in `Hero.jsx`, `Header.jsx`, and `Footer.jsx`
- **Contact Details**: Update in `Contact.jsx` and `Footer.jsx`
- **Services**: Modify the services array in `Services.jsx`
- **Testimonials**: Update the testimonials array in `Testimonials.jsx`

### Logo

Replace the text logo in `Header.jsx` and `Footer.jsx` with your actual logo image:

```jsx
// Replace this:
<span className="logo-text">CleanUp+</span>

// With this:
<img src="/images/your-logo.png" alt="Your Company Name" className="logo-image" />
```

### Fonts

The website uses Poppins font family. To change it:

1. Update the font import in your HTML or CSS
2. Modify the `--font-family` variable in `src/App.css`

## 📱 Responsive Design

The website is fully responsive with breakpoints at:
- **Desktop**: 1200px and above
- **Tablet**: 768px to 1199px
- **Mobile**: 480px to 767px
- **Small Mobile**: Below 480px

## 🎭 Animations

The website includes:
- **Fade-in animations** for each section
- **Hover effects** on buttons and cards
- **Smooth transitions** throughout the interface
- **Scroll-triggered animations** for better user experience

## 🔧 Advanced Customization

### Adding New Sections

1. Create a new component in `src/components/`
2. Add the component to `App.jsx`
3. Create corresponding CSS file
4. Import and style as needed

### Modifying Animations

Update the CSS animations in the respective component CSS files. All animations use CSS keyframes for smooth performance.

### Form Functionality

The contact form currently simulates submission. To make it functional:

1. Add form handling logic in `Contact.jsx`
2. Integrate with your backend API
3. Add proper error handling and validation

## 🌐 Deployment

### Netlify
1. Connect your GitHub repository
2. Set build command: `npm run build`
3. Set publish directory: `dist`

### Vercel
1. Import your GitHub repository
2. Vercel will automatically detect Vite settings
3. Deploy with default settings

### Traditional Hosting
1. Run `npm run build`
2. Upload the `dist` folder contents to your web server

## 📞 Support

This is a white-label portfolio project. For customization help or questions, refer to the commented code throughout the project.

## 📄 License

This project is created for portfolio demonstration purposes. Feel free to use and modify for your cleaning company website.

## 🎯 SEO Tips

- Update meta tags in `index.html`
- Add proper alt text to all images
- Use semantic HTML structure (already implemented)
- Optimize images for web use
- Add structured data markup if needed

---

**Built with ❤️ using React and Vite**
