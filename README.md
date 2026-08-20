# Food-Truck

FoodCar is a responsive food ordering website built with HTML, CSS, and vanilla JavaScript. Users can browse meals, filter the menu by category, add items to a shopping cart, apply a coupon, and complete a demo checkout flow.

## Features

- Responsive food delivery landing page
- Menu categories for burgers, pizza, Indian food, desserts, and drinks
- Add, remove, and update item quantities in the cart
- Cart data stored in the browser with `localStorage`
- Coupon application section
- Demo checkout and order confirmation flow
- Contact form with user feedback toast
- Mobile navigation menu
- Local food assets and remote Unsplash food images

## Project Structure

```text
Food-Truck/
|-- asset/       # Images and icons used by the website
|-- inde.html    # Main webpage
|-- script.js    # Menu, cart, coupon, checkout, and form logic
|-- style.css    # Layout, responsive styles, and visual design
|-- README.md    # Project documentation
```

## Run Locally

No build tools or dependencies are required.

1. Clone or download the repository.
2. Open `inde.html` directly in a web browser.

For a smoother development experience, open the project in VS Code and use a Live Server extension, or run any local static web server from this folder.

Example with Python:

```bash
python -m http.server 8000
```

Then visit <http://localhost:8000/inde.html>.

## Notes

- This is a frontend demo; orders and contact messages are not sent to a backend.
- The shopping cart is saved in `localStorage` under the key `foodcarCart`.
- Some menu images are loaded from Unsplash and require an internet connection.

## Technologies

- HTML5
- CSS3
- JavaScript (ES6)
- Browser `localStorage` API
