# Akshit — Eclipse Cybersecurity Portfolio (V2)

A cinematic, dark-minimalist personal portfolio website for **Akshit**, preserving the Eclipsio solar eclipse aesthetic with live GitHub repository integration, verified projects, and Formspree email delivery.

## Central Configuration

All personal details, social profiles, live links, Formspree endpoint, and curated projects live in one file:

`src/config/portfolioConfig.ts`

### 1. Enable Real Contact Form Email Delivery (Formspree)
1. Create a free form at [formspree.io](https://formspree.io/) configured to deliver submissions to `akshitroot@gmail.com`.
2. Copy your Formspree form URL (e.g. `https://formspree.io/f/abcd1234`).
3. Open `src/config/portfolioConfig.ts` and replace `YOUR_FORM_ID` in `contact.formspreeEndpoint`:
   ```ts
   formspreeEndpoint: 'https://formspree.io/f/abcd1234',
   ```
4. Until `YOUR_FORM_ID` is replaced, the Contact form honestly displays a configuration notice rather than simulating delivery.

### 2. Add Your Resume PDF & Profile Portrait
- Place your resume PDF at `public/assets/resume.pdf` (downloaded as `Akshit_Resume.pdf`).
- Place your portrait image at `public/assets/profile.webp`. Until uploaded, the About section displays the illuminated **A Monogram** fallback.

### 3. Live GitHub Integration
The Projects section fetches public repositories from `https://api.github.com/users/akshitroot/repos?type=owner&sort=updated&per_page=100` (with pagination and temporary session caching), hydrating stars, forks, and updated timestamps onto matching curated projects and surfacing any newly published original repositories while gracefully falling back to local configuration if rate-limited or offline.

## Local Development & Deployment

```bash
npm install
npm run dev
npm run build
```

The production build outputs to `dist/` using relative paths (`base: './'`) for **Vercel**, **Netlify**, and **GitHub Pages**.
