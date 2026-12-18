# Ganesh Nil — Developer Portfolio

[Portfolio](https://ganeshnil.xyz/) · [GitHub](https://github.com/GaneshNil) · [LinkedIn](https://www.linkedin.com/in/ganesh-nil-36a520290/)

A responsive static portfolio for a second-year Computer Engineering student at PVG's COET&M, Pune (B.Tech, 2025–2029).

## Featured projects

| Project | Role | Links |
| --- | --- | --- |
| Galaxy Mobile Gallery | Web Developer / AI-assisted development | [Live website](https://galaxymobilegallery.xyz/) |
| AGRO VISIONS | Team member / Full-stack development | [Live website](https://agrovisions.vercel.app/) · [Source](https://github.com/GaneshNil/SIH_26132) |
| Vaishnavi Alankar | Frontend Developer / AI-assisted development | [Live website](https://vaishnavi-alankar.vercel.app/) · [Source](https://github.com/GaneshNil/My-first-website-Vaishnavi-Alankar) |
| Student Record Management System Using Excel Files | Python Developer | [Source](https://github.com/GaneshNil/Student_Record_Management_System_Using_Excel_Files) |

## Design system

| CSS tokens | Values | Purpose |
| --- | --- | --- |
| `--lavender`, `--blue`, `--pink`, `--lilac` | #BD9EFF, #B3D1FB, #F8CCEF, #C6C3F5 | Background gradients |
| `--frost` | #F8F9FF | Opaque fallback for glass panels |
| `--ink`, `--body`, `--muted` | #242037, #403951, #514B63 | Headings, paragraphs and secondary text |
| `--accent`, `--accent-strong` | #6541AF, #533496 | Highlights and links |
| `--radius`, `--gap` | 28px (23px on small screens), 16–26px | Panel corners and spacing |

The page uses locally hosted DM Sans under the SIL Open Font License. Its glass panels combine a translucent gradient with white edge highlights, inset shadows and 16px backdrop blur. The sticky header has higher opacity so links remain legible over project images. Project details use native HTML disclosures with an almost opaque reading surface. The hero illustration and existing project images use responsive WebP sources.

## Motion

The hero settles into place with a single reflection across the laptop. Scroll progress, laptop movement, project image depth, card entrances and the education timeline follow the scroll position in both directions. Browsers without scroll timelines use one-time entry animations. Hovering over a project tilts only its preview. Supported browsers animate the native project disclosures.

The original dot and trailing ring return in violet for fine mouse pointers from 768px. The dot stays at the click position and the ring expands over controls. Keyboard input, reduced motion, forced colors and touch restore the native pointer. No animation library or idle rendering loop is required.

## Regression checks

- Check the navigation and project details at 320, 390, 768, 1024, 1440 and 1920 CSS pixels.
- Use Tab and Shift+Tab to inspect focus. Escape closes the mobile menu. Enter and Space toggle project details.
- Check the email copy confirmation on HTTPS or localhost. With JavaScript disabled the email link and navigation remain available.
- Run axe on the default page, open menu and expanded projects. Check contrast against rendered pixels wherever gradients prevent automated evaluation.
- Scroll down and reverse direction. Check the progress line, project images and timeline, then jump to a section with the keyboard.
- At 610px wide, jump from Home to Education using the menu. Visually verify all three education entries and three certifications. DOM visibility alone can miss a painting failure.
- Test reduced motion and forced colors. Repeat Lighthouse on mobile and desktop.

## Run locally

No installation or build step is required. From the project root:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000.

The site uses HTML, CSS and vanilla JavaScript. JavaScript enhances section navigation and offers copy-email on supported browsers. The portfolio content remains available without JavaScript.

## Deployment

Deploy the repository root as a static site. The existing production domain is `ganeshnil.xyz`.

Contact: [ganeshneel278@gmail.com](mailto:ganeshneel278@gmail.com)
