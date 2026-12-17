# Krishna Sahu — AI & Machine Learning Developer Portfolio

Clean static web portfolio built with semantic HTML5, modular CSS, and vanilla JavaScript. Works directly via `index.html` and is deployed on Vercel.

## Features

- **Custom Branding**: Interlocking KS monogram logo and favicon paired with a minimalist geometric sans-serif wordmark.
- **Dedicated Sections**: Separate **Education** (B.Tech, 12th, 10th) and **Work Experience** timelines, plus **Verified Certifications** (8 credentials).
- **Working Contact Form**: Integrated with **Web3Forms API** for direct email submissions with loading and confirmation states.
- **Resume View**: Dedicated `resume.html` page with a print-to-PDF option.

## Project Structure

```text
.
├── assets/
│   └── favicon.svg      # KS monogram site icon
├── css/
│   ├── theme.css        # Color palette variables, typography & utility tokens
│   └── sections.css     # Responsive section layouts, cards, timeline & form styles
├── js/
│   ├── data.js          # Editable profile links, Web3Forms config & featured projects
│   └── main.js          # Project grid rendering, filters, scroll-spy & contact form
├── index.html           # Main portfolio document
├── resume.html          # Formatted, print-to-PDF resume view
└── README.md
