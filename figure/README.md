# MBOOT image assets (`figure/`)

Keep the landing-page photos in this folder. The current page still uses its original Unsplash stock-image URLs so the approved appearance is preserved; external downloads were unavailable during this project build. No substitute images were added.

## Replacing a stock photo with your own image

1. Add your licensed/owned image directly into this `figure/` folder. Use descriptive lowercase names such as `hero-business-workspace.webp`.
2. Open `public/legacy.js` and search for the Unsplash photo ID or URL listed below. Feature-inventory images are also declared in this file's `featureCategories` data.
3. Replace the URL with `/figure/your-file-name.webp`.
4. The Vite configuration automatically copies files from this folder into `public/figure/` when the dev server starts and before a production build. Markdown files and `.gitkeep` are not copied. Restart `npm run dev` after adding new images so the copy runs again.
5. Keep the existing crop and layout classes unless you intend to redesign that section.

## Current stock-photo references

These are the distinct Unsplash URLs referenced by the page. Several use the same photo with different crop sizes. Search the photo ID in `public/legacy.js` to locate each occurrence.

| Unsplash photo ID | Current source URL | Notes |
|---|---|---|
| `photo-1441986300917-64674bd600d8` | `https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80` | Stock reference. |
| `photo-1497366216548-37526070297c` | `https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80` | Stock reference. |
| `photo-1521737604893-d14cc237f11d` | `https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=80` | Stock reference. |
| `photo-1551288049-bebda4e38f71` | `https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80` | Stock reference. |
| `photo-1554118811-1e0d58224f24` | `https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=1000&q=85` and `...w=1100...` | Local business / café imagery; same source photo, different widths. |
| `photo-1556740738-b6a63e27c4df` | `https://images.unsplash.com/photo-1556740738-b6a63e27c4df?auto=format&fit=crop&w=700&q=80` and `...w=800...` | Workflow / staged-action imagery. |
| `photo-1556740749-887f6717d7e4` | `https://images.unsplash.com/photo-1556740749-887f6717d7e4?auto=format&fit=crop&w=800&q=80` | POS / counter imagery. |
| `photo-1556742049-0cfed4f6a45d` | `https://images.unsplash.com/photo-1556742049-0cfed4f6a45d` (multiple crop widths) | Hero and business workflow imagery. |
| `photo-1556742502-ec7c0e9f34b1` | `https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?auto=format&fit=crop&w=700&q=80` | Approval / payment interaction imagery. |
| `photo-1586281380349-632531db7ed4` | `https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80` | Stock reference. |
| `photo-1600880292203-757bb62b4baf` | `https://images.unsplash.com/photo-1600880292203-757bb62b4baf?auto=format&fit=crop&w=800&q=80` | Team collaboration imagery. |

## Suggested placement guide

| Landing-page area | Photo to use |
|---|---|
| Hero background | Wide, high-resolution business counter, owner at work, or workspace image. |
| Business context / team cards | Team collaboration, owner/customer interaction, staff at work. |
| Sourced / staged / signed workflow | POS counter, receipt/payment interaction, staff reviewing records. |
| Local business showcase | Café, restaurant, or retail interior/counter. |
| Capability inventory | Neutral office, workspace, data, and collaboration photos appropriate to each capability. |

**Licensing:** verify the current license and commercial-use terms for each stock image before publishing.
