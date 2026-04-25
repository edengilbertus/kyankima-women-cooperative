# Deployment Guide: Kyankima Women's Cooperative Website

## Deploying to Netlify (Free Hosting)

For Question 3 Part 3, you need to deploy the website to a free hosting platform and document every step with annotated screenshots. Follow these steps exactly:

---

### Step 1: Prepare Your Files

Make sure your project folder (`Number 1 and 2`) contains these files:
```
Number 1 and 2/
├── index.html
├── about.html
├── products.html
├── health.html
├── faqs.html
├── contact.html
├── css/
│   └── style.css
└── js/
    └── main.js
```

**Screenshot Instruction:** Take a screenshot of the folder contents in Finder/File Explorer.

---

### Step 2: Create a Netlify Account

1. Open your browser and go to **https://www.netlify.com**
2. Click **"Sign up"** in the top right
3. Choose **"Sign up with email"** (or use GitHub/Google)
4. Enter your email address and create a password
5. Verify your email

**Screenshot Instruction:** Take a screenshot of the Netlify sign-up page and the email verification confirmation.

---

### Step 3: Deploy via Drag and Drop

1. After signing in, you'll see the Netlify dashboard
2. Look for the section that says **"Want to deploy a new site without connecting to Git? Drag and drop your site output folder here"**
3. Open your File Explorer/Finder and navigate to the `Number 1 and 2` folder
4. **Drag the entire folder** and drop it onto the Netlify deploy area
5. Wait for the upload and build to complete (usually 10-30 seconds)

**Screenshot Instruction:** Take screenshots of:
- The Netlify dashboard before deployment
- The drag-and-drop action
- The deployment progress/success message

---

### Step 4: Verify the Live Site

1. Netlify will generate a random URL like `random-name-12345.netlify.app`
2. Click the URL to open your live site
3. Test all pages: Home, About Us, Products, Health Tips, FAQs, Contact Us
4. Test the mobile menu by resizing your browser window
5. Test the FAQ accordion by clicking questions
6. Test the product filter tabs

**Screenshot Instruction:** Take a screenshot of the live site homepage showing the Netlify URL in the browser address bar.

---

### Step 5: (Optional) Set a Custom Site Name

1. Go to **Site Settings** > **Site details** > **Change site name**
2. Change the random name to something like `kyankima-women`
3. Your URL will now be: **https://kyankima-women.netlify.app**

**Screenshot Instruction:** Take a screenshot of the site name change and the new URL.

---

### Step 6: Verify HTTPS is Enabled

1. In the Netlify dashboard, go to **Site Settings** > **Domain management**
2. Confirm that HTTPS/SSL is shown as active (Netlify enables this automatically)
3. Your site now has the padlock icon in the browser, proving encryption is active

**Screenshot Instruction:** Take a screenshot showing the HTTPS padlock in the browser address bar.

---

## Submission Checklist

- [ ] Screenshot 1: Project folder contents
- [ ] Screenshot 2: Netlify account creation
- [ ] Screenshot 3: Drag-and-drop deployment
- [ ] Screenshot 4: Deployment success
- [ ] Screenshot 5: Live site with URL visible
- [ ] Screenshot 6: HTTPS padlock visible
- [ ] Direct clickable URL: `https://[your-site-name].netlify.app`

---

## Troubleshooting

**Site shows a blank page?**
- Make sure `index.html` is in the root of the folder you dragged, not inside a subfolder.

**CSS not loading?**
- Check that the `css/` folder with `style.css` was included in the drag-and-drop.

**Images/icons not showing?**
- Font Awesome icons require internet connection. They load from a CDN.
