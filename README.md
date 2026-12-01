# Alligator View

Static villa website hosted with ChatGPT Sites. Website files live in dist/.

## Contact form

The contact form posts to https://formsubmit.co/spombo1@gmail.com with spam protection enabled. The first submission triggers an activation email to that inbox. The owner must confirm it before enquiries can be delivered. Submit a test enquiry after activation and verify receipt. No client-side simulated success message remains. Both displayed email links point to spombo1@gmail.com.

## Publishing

The Sites project identity is in .openai/hosting.json. Publish through the Sites workflow. The separate GitHub repository keeps the website files at its root and images under images/. GitHub pushes alone do not automatically deploy to Sites.

## Languages

English content is in dist/index.html and Spanish in dist/es.html. Keep both pages in sync for content changes. language.js detects the browser’s primary language on the first root-page visit (Spanish for es variants, otherwise English), and remembers explicit EN/ES choices where local storage is available. Direct /es.html links always open Spanish. Shared styles and image assets serve both pages.
