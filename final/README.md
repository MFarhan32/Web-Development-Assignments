# Lab Final - Layers Bakery (Express, EJS and MongoDB)

- **Name:** Muhammad Farhan
- **Roll number:** FA24-BCS-067

## My personal numbers

| Number | Formula | Value | Meaning |
| --- | --- | --- | --- |
| N | last two digits of roll number | **67** | |
| P | (67 mod 5) + 8 | **10** | products in the database |
| Q | (67 mod 5) + 3 | **5** | largest quantity of one product in a cart |
| T | 67 x 100 | **6700** | order amount (Rs.) from which shipping is free |

They are calculated in `config.js`.

## Reference site

Layers Bakery - https://layers.pk/

![Website Front Page Screenshot](public/images/frontPage.png)

## How to run

1. Copy `.env.example` to `.env` and fill in the values:

   | Variable | Meaning |
   | --- | --- |
   | `PORT` | port of the server, 3000 if it is not set |
   | `MONGO_URI` | MongoDB connection string, with the database name `layers_final` |
   | `SESSION_SECRET` | long random text used to sign the session cookie |

2. Run:

   ```
   npm install
   npm run seed
   npm start
   ```

3. Open http://localhost:3000

`npm run seed` deletes all products of the database in `MONGO_URI` and inserts the 10 products again.
`npm run css` builds the Tailwind file again after a change in `src/input.css` or in the views.

## Routes

| Route | What it does |
| --- | --- |
| `GET /` | home page with all products from the database |
| `GET /products/:id` | page of one product, or "Product not found" (404) |
| `GET /cart` | cart page with subtotal, shipping and grand total |
| `POST /cart/add/:id` | adds a product to the cart |
| `POST /cart/update/:id` | changes the quantity, 0 or less removes the item |
| `POST /cart/remove/:id` | removes one product from the cart |
| `POST /cart/clear` | empties the cart |
| any other URL | "Page not found" (404) |

## Files changed

Compared with the baseline copy of `assignment-2`.

**New files**

- `app.js` - Express server, middleware, 404 and error handlers
- `config.js` - my personal numbers and the shipping charges
- `seed.js` - fills the database with 10 products
- `models/Product.js` - Mongoose model
- `routes/productRoutes.js` - home and product pages
- `routes/cartRoutes.js` - cart page and add, update, remove, clear
- `middleware/requestLogger.js` - prints every request
- `middleware/setLocals.js` - cart count and flash messages for the header
- `public/js/product.js` - total price on the product page when the quantity changes
- `views/partials/head.ejs`, `header.ejs`, `footer.ejs`, `product-card.ejs`
- `views/cart.ejs`, `views/404.ejs`, `views/500.ejs`
- `.env.example`, `.gitignore`

**Changed files**

- `index.html` -> `views/index.ejs`
- `product.html` -> `views/product.ejs`
- `src/input.css` - styles for the cart, messages and error pages
- `output.css` -> `public/css/output.css` (built by Tailwind)
- images in `src/` -> `public/images/`
- `package.json`, `package-lock.json`, `README.md`

**Deleted files**

- the Assignment 2 PDF and `command to run Tailwind css.txt` (now `npm run css`)

## AI tools used

- Claude (Anthropic) - used to write and test the code
