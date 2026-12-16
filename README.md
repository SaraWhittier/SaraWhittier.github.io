# Sara Whittier | Environmental science portfolio

## Start here

1. Extract the ZIP first. On Windows, right-click the ZIP and choose **Extract All**.
2. Double-click **index.html** to preview the website in your browser. All files work offline. No installation, account, or build step is needed.
3. In VS Code, choose **File → Open Folder** and select the extracted folder containing the HTML files.
4. Try your first edit. Open **index.html**, find “I study how landscapes change”, change a few words, and save with Ctrl+S. Refresh the browser with Ctrl+R.

## Before publishing

- Read the first-person writing aloud and adjust it to your voice. The project stories are draft copy. Confirm dates, roles, research details, and any permissions needed for research materials. The Georgia DNR role and hellbender page come from earlier background and were absent from the résumé used here. Confirm that entry or remove its cards, detail page, and timeline entry.
- The résumé PDF is a condensed draft without a phone number or email. Check your degree status and replace the PDF with your preferred public copy before sharing. To preserve all download links, save it as **assets/Sara-Whittier-Resume.pdf**.
- Add a professional contact method if you want one. Look for the contact comment near the bottom of **about.html** and replace it with your own version of the following link. Replace the example email in both places.

```html
<p><a href="mailto:you@example.com">you@example.com</a></p>
```

- Remove any information you want to keep private. Avoid sensitive species locations, private contact details, and GPS metadata in photos. Keep unpublished work off the site unless you have approval to share it.
- The WebP images are AI-generated placeholders. The person on the ridge is fictional. The ocean drawing is a schematic. None of these files are field evidence or research results.

## Where to edit

| File | Content |
| --- | --- |
| index.html | Homepage, introduction, buttons, and featured projects |
| about.html | Personal story, education, skills, and space for contact links |
| projects.html | All project cards and filters |
| okefenokee.html, coral.html, hellbenders.html, ocean.html | Individual case studies |
| project-template.html | Unlinked starting point for a new case study |
| experience.html | Timeline of selected roles |
| gallery.html | Image grid and captions |
| style.css | Color variables at the top, then typography, layouts, and phone styles |
| script.js | Mobile menu, filters, homepage slides, and enlarged gallery images |
| assets/ | Images, fonts, licenses, and downloadable résumé |

The header and footer are repeated in each HTML file so every page loads independently. Use **Ctrl+Shift+F** in VS Code to find repeated wording across the folder. Keep the active navigation marker on the correct link.

## Replace a photograph

Replace the file in **assets** with a new image using the same name and format. Use a wide landscape composition for **ridge.webp** with the subject toward the right. The three smaller photographs are **swamp.webp**, **coral.webp**, and **stream.webp**. A 3 to 2 horizontal crop works well.

A JPG also works. Copy it to **assets**, then use a folder-wide search to change every matching filename, including the references in **script.js**. Renaming a JPG extension to WebP does not convert it.

Update each image description in the HTML alt attributes, gallery captions, project captions, and the scenes list in **script.js**. Cards have intentionally empty alt text because their adjacent titles identify the links. Replace the gallery introduction, footer notice, and other illustration labels when you replace the corresponding images. Search for “AI”, “illustration”, and “placeholder” to find them.

## Add a project

1. Copy **project-template.html** and name it something short, such as **groundwater.html**. Keep the copy alongside **index.html**.
2. Update the browser title, description, discipline, project question, sections, image, and caption. Search for square brackets to find the writing prompts.
3. In **projects.html**, copy a full card from the opening `<a class="card"` through its closing `</a>`. Paste it into the same grid. Change its link, image, category, title, summary, and tags.
4. Choose one or more space-separated tags from `geology`, `ecology`, `spatial`, and `field`. The filters use these tags. A project with `data-tags="geology spatial"` appears under both Geology and Spatial analysis.
5. To feature the project, copy its card into **index.html** in place of an existing one. Three featured cards make one desktop row.
6. Test the card, filters, and page at a narrow browser width. To share a filtered view, use a link like `projects.html#spatial`.

## Publish on GitHub Pages when ready

1. Create a GitHub repository or use a repository you control. Back up existing work before replacing files. If you want a personal homepage at `https://USERNAME.github.io/`, use the repository name `USERNAME.github.io` with your real username. A repository named `portfolio` normally produces `https://USERNAME.github.io/portfolio/`.
2. Upload the extracted website files and the entire **assets** directory to the top level of the repository. The first thing you should see there is **index.html**, alongside the other files. Keep **README.md** and **project-template.html** locally if you prefer. The included empty **.nojekyll** file skips Jekyll processing.
3. Commit the changes to your publishing branch, usually **main**. In the repository, open **Settings → Pages**. Under **Build and deployment**, choose **Deploy from a branch**, select the branch and **/(root)**, then save.
4. Check the published link on the Pages settings screen after deployment completes. Try all filters, project links, the résumé download, mobile navigation, and gallery. If something is missing, check the capitalization of file names and the directory structure.
5. To update the site later, commit edits to the same branch.

Treat published content as public even if the repository itself is private. GitHub Free supports Pages for public repositories. See [GitHub’s publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site).

## Included assets

DM Sans and Lora are included locally under the SIL Open Font License. Keep each font’s OFL.txt file with its folder when redistributing. The mountain mark, contour decoration, and ocean illustration are SVG files that can be edited in a text editor. The decorative contours do not represent a surveyed location.
