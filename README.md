# Web development: from plain HTML to a full-stack store

My Web Technologies coursework (Fall 2026, COMSATS University Islamabad, Lahore Campus). The main assignments take one bakery store from a static page to an Express app with accounts, a cart and orders saved in MongoDB.

![HTML](https://img.shields.io/badge/HTML-E34F26?logo=html5&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black) ![Node.js](https://img.shields.io/badge/Node.js-5FA04E?logo=nodedotjs&logoColor=white) ![Express](https://img.shields.io/badge/Express-5-000000?logo=express) ![MongoDB](https://img.shields.io/badge/MongoDB-47A248?logo=mongodb&logoColor=white)

![The bakery store home page](docs/images/home.webp)

## How the store grew

| Step | What I added |
| --- | --- |
| [Assignment 2](assignment-2) | Responsive store and product pages with Tailwind CSS |
| [Midterm](midterm) | Category filter in CSS only, sticky product details, live search and price sorting |
| [Assignment 3](assignment-3) | Express server, EJS layouts and partials, cart and a validated checkout form |
| [Assignment 4](assignment-4) | MongoDB, sign-up and login, sessions, and orders for signed-in users only |

| Product page | Search, sort and filters |
| --- | --- |
| ![Product page with quantity and instructions](docs/images/product.webp) | ![Category filters with search and price sorting](docs/images/filters.webp) |

## Assignment 4: the full-stack version

- Passwords are hashed with bcrypt
- Sessions use an HTTP-only cookie and end after 30 minutes
- An order is refused with a 401 until the customer logs in
- Products, users and orders each have a Mongoose model

```mermaid
flowchart LR
    A[Browser] --> B[Express]
    B --> C[EJS pages]
    B --> D[JSON API]
    D --> E{Logged in?}
    E -- no --> F[401, please log in]
    E -- yes --> G[(Order saved in MongoDB)]
```

| Method | Route | What it does |
| --- | --- | --- |
| GET | `/api/products` | All products |
| GET | `/api/products/:id` | One product |
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Start a session |
| POST | `/api/orders` | Place an order, login needed |

### Run it

You need Node.js and a MongoDB database.

```bash
git clone https://github.com/MFarhan32/Web-Development-Assignments.git
cd Web-Development-Assignments/assignment-4
npm install
```

Create a `.env` file:

```
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=a_long_random_string
```

Then add the products once and start the store at http://localhost:3000:

```bash
node server/seed.js
npm start
```

Assignment 3 needs no database: run `npm install` and `npm start` in its folder.

## Everything in this repository

| Folder | Topic |
| --- | --- |
| [assignment-1](assignment-1) | Personal CV page in semantic HTML and hand-written CSS |
| [assignment-2](assignment-2), [assignment-3](assignment-3), [assignment-4](assignment-4) | The bakery store, step by step |
| [midterm](midterm) | Filters, search and layout added to the store |
| [lab-1](lab-1), [lab-2](lab-2) | Store pages, first in HTML and then with Tailwind CSS |
| [lab-3](lab-3) | DOM and events: email validation, live search, quantity stepper |
| [lab-4](lab-4) | Express API reading products from MongoDB |
| [practice](practice) | Node's `http` module, Express, EJS and layouts |

The store is a learning rebuild of [layers.pk](https://layers.pk/). The brand, photos and product names belong to Layers.

## Author

Muhammad Farhan, [mfarhan.tech](https://www.mfarhan.tech)
