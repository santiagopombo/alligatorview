# Alligator View — Cloudflare Pages Deployment

## File Structure
```
alligator-view/
├── index.html        ← Main page
├── styles.css        ← All styles
├── main.js           ← All JavaScript
├── images/
│   ├── exterior.jpg
│   ├── deck-ocean-view.jpg
│   └── deck-dining-table.jpg
└── README.md
```

## Deploy to Cloudflare Pages (5 minutes)

1. Go to **pages.cloudflare.com** and sign in (free account)
2. Click **"Create a project"** → **"Direct Upload"**
3. Name your project (e.g. `alligator-view`)
4. Drag and drop the entire `alligator-view/` folder
5. Click **Deploy**
6. Your site is live at `alligator-view.pages.dev`

## Connect a Custom Domain

1. In Cloudflare Pages → your project → **Custom Domains**
2. Click **"Set up a custom domain"**
3. Enter your domain (e.g. `alligatorview.com`)
4. If you bought the domain through Cloudflare: it connects automatically
5. If you bought it elsewhere (GoDaddy, Namecheap): add the CNAME record they show you

## Update the Site

To update any content:
1. Edit `index.html`, `styles.css`, or `main.js` in any text editor
2. Go back to Cloudflare Pages → your project → **"Upload assets"**
3. Upload only the changed file(s)
4. Changes are live in ~30 seconds

## Wire Up the Contact Form (Optional)

The form currently shows a success message but doesn't send emails.
To make it send real emails, use **Web3Forms** (free, no server needed):

1. Go to **web3forms.com** → get a free access key
2. Open `index.html` and find the `<form>` tag
3. Change it to:
   ```html
   <form class="contact-form" id="contactForm"
         action="https://api.web3forms.com/submit"
         method="POST">
     <input type="hidden" name="access_key" value="YOUR_KEY_HERE"/>
     <input type="hidden" name="subject" value="New Enquiry — Alligator View"/>
     <input type="hidden" name="to" value="spombo1@yahoo.com"/>
   ```
4. Remove the `e.preventDefault()` line from `main.js`
5. Re-upload both files

## Add More Photos

1. Put new `.jpg` files in the `images/` folder
2. In `index.html`, find the gallery section and add:
   ```html
   <div class="gallery-item" data-idx="5">
     <img src="images/your-new-photo.jpg" alt="Description"/>
     <div class="gallery-item-label">Label</div>
   </div>
   ```
3. Upload the new image file + updated `index.html` to Cloudflare
