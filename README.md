# ABK Creative Agency Website

Welcome! This is the repository for the **ABK (Art, Brains, and Knowledge)** agency website. 

This guide is designed for **non-developers** (designers, copywriters, and project managers) so you can easily preview the site, update text, swap out images, and contribute directly.

---

## 🚀 How to View the Site Locally

You don't need any special programming tools to see how the website looks.

1. Download or clone this folder to your computer.
2. Open the folder and double-click the **`index.html`** file.
3. The website will open instantly in your default web browser (Chrome, Safari, Edge, etc.).

---

## 📝 How to Edit Text Content

All the text on the website is contained in the **`index.html`** file. You can edit it using any standard text editor (like Notepad on Windows, TextEdit on Mac, or VS Code).

### Steps to Change Text:
1. Right-click **`index.html`** and choose **Open With...** -> select **Notepad** (or another text editor).
2. Use **Ctrl + F** (Windows) or **Cmd + F** (Mac) to search for the sentence or word you want to change.
   - *Example: Search for "Building Impactful Stories" to find the main heading.*
3. Carefully edit the text between the HTML tags.
   - **Do NOT** change the tags themselves (anything inside `< >` symbols, like `<h1>` or `<p>`).
   - *Example:* Change `<span>Impactful Stories</span>` to `<span>Our Creative Work</span>`.
4. Save the file (**Ctrl + S** or **Cmd + S**).
5. Refresh the website in your browser to see your changes!

---

## 🖼️ How to Change Images

All website images are stored inside the **`assets/img/`** folder. 

### Steps to Swap an Image:
1. Prepare your new image. For the best result, resize it to match the approximate dimensions and orientation of the original image.
2. Rename your new image file to match the exact name of the file you want to replace.
   - **`logo.png`**: The company logo at the top and bottom.
   - **`handshake.png`**: The illustration in the "Let's make things happen" section.
   - **`connect-graphic.png`**: The circular connection illustration next to the contact form.
   - **`portfolio-bc.png`**: Portfolio image for "Digital Transformation".
   - **`portfolio-zontes.png`**: Portfolio image for "Automobile".
   - **`portfolio-nomad.png`**: Portfolio image for "Travel Community".
   - **`portfolio-aao.png`**: Portfolio image for "Warehouse Management".
   - **`blog-wordpress.jpg`**, **`blog-wix.jpg`**, **`blog-translation.webp`**: Images for the blog cards.
3. Drag and drop your new image into **`assets/img/`** and select **Replace / Overwrite** the existing file.
4. Refresh your browser to verify that the new image displays correctly.

---

## 💻 Folder Tour (For Context)
- **`index.html`**: The main page structure and all the words you read.
- **`css/`**: Holds stylesheets that control colors, fonts, margins, and sizes.
  - `variables.css`: Change color values or fonts here.
  - `main.css`: Structure of the navigation bar, layouts, and footer.
  - `components.css`: Styling for individual cards, buttons, carousels, and forms.
- **`js/`**:
  - `main.js`: Controls animation behaviors, the testimonial carousel slider, and validation popup alerts on the contact form.
- **`assets/img/`**: Stores all graphics, logos, and photos.
- **`PRODUCT.md` & `DESIGN.md`**: Strategic reference sheets about the brand's identity and design guidelines.
