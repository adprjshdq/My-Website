/* English version of projectFacts. Struktur dan urutannya harus sama dengan
   projectsCore.js; id dan slug dipakai untuk mencocokkan gambar pratinjau. */
export const projectFactsEn = [
    {
        id: '01',
        slug: 'website-sekolah',
        title: 'School Website',
        categoryKey: 'multi-page',
        category: 'Multi-Page Website',
        year: '2026',
        role: 'Frontend Developer',
        summary:
            'A 10-page school website covering the profile, academics, facilities, alumni, careers, and new student admissions.',
        tech: ['HTML', 'CSS', 'JavaScript'],
        imageAlt:
            'Screenshot of the MAN 2 Kota Tasikmalaya homepage with a student photo hero and main navigation.',
        imageNote: null,
        github: 'https://github.com/adprjshdq/website_sekolah_man2.git',
        live: 'https://adiprajawebsekolah.vercel.app/',
        sections: [
            {
                label: 'Background',
                body: 'School information was scattered and hard for prospective students to access. A single official channel was needed to cover the profile, academics, facilities, alumni, careers, and the new student admission flow.',
            },
            {
                label: 'What I did',
                body: 'Built 10 static pages from scratch without a CSS framework: a homepage with a carousel, profile, academics, facilities, gallery, alumni, careers, contact, and admissions. I kept the header, footer, and typography consistent across every page, then tested them at small screen sizes.',
            },
            {
                label: 'Challenges & solutions',
                body: 'Without a component system, every navigation change had to be applied manually in each file. I consolidated the styles into one stylesheet and reused the same markup snippets, so small changes would not break the layout between pages.',
            },
        ],
        features: [
            'Homepage with carousel',
            '10 content pages',
            'Responsive navigation',
            'Contact form',
            'Student admission form',
        ],
    },
    {
        id: '02',
        slug: 'sistem-kafe',
        title: 'Cafe Management System',
        categoryKey: 'web-app',
        category: 'Web Application',
        year: '2026',
        role: 'Fullstack Developer',
        summary:
            'A cashier and kitchen application: menu, categories, transactions, payments, tables, users, and a Kitchen Display System.',
        tech: ['React', 'Laravel', 'MySQL'],
        imageAlt:
            'Screenshot of the Aroma Cafe Management System dashboard: revenue summary, orders, kitchen queue, and table occupancy.',
        imageNote: null,
        github: 'https://github.com/adprjshdq/System-Cafe-Management.git',
        live: null,
        sections: [
            {
                label: 'Background',
                body: 'The cashier and kitchen worked from different records, so order status was easily mixed up and hard to track during busy hours. A single system was needed to unite the menu, transactions, and order flow.',
            },
            {
                label: 'What I did',
                body: 'Designed the database schema for menus, categories, transactions, order items, tables, and users, then built CRUD modules, the ordering process, payments, and a Kitchen Display System with React on the front end and Laravel for the API and database.',
            },
            {
                label: 'Challenges & solutions',
                body: 'A single order can contain many items, and its status must read the same for both the cashier and the kitchen. I separated the order and order-item tables, then made the order status the single source of truth used by both views.',
            },
        ],
        features: [
            'Menu & category management',
            'Transactions & payments',
            'Kitchen Display System',
            'Table & user management',
            'Order status monitoring',
        ],
    },
    {
        id: '03',
        slug: 'portfolio',
        title: 'Personal Portfolio Website',
        categoryKey: 'frontend-ui',
        category: 'Frontend & UI Design',
        year: '2026',
        role: 'Design & Frontend',
        summary:
            'The minimalist editorial portfolio website you are reading now, complete with case study pages.',
        tech: ['React', 'Tailwind CSS', 'Vite'],
        imageAlt:
            'Screenshot of the Adipraja portfolio homepage with editorial typography and action buttons.',
        featured: false,
        imageNote: null,
        github: 'https://github.com/adprjshdq/My-Website.git',
        live: 'https://adprjshdq.vercel.app/',
        sections: [
            {
                label: 'Background',
                body: 'A portfolio is the first place people judge how I work. I wanted my own visual identity rather than a template, and an honest space to show the process behind every project.',
            },
            {
                label: 'What I did',
                body: 'Designed and built the site from scratch: an editorial layout with lime accents, entrance animations, per-section scroll reveal, active navigation, a preloader, case study modals, a contact form via Web3Forms, and a Vite build.',
            },
            {
                label: 'Challenges & solutions',
                body: 'Animation must not sacrifice accessibility. All motion stops when a visitor prefers reduced motion, the mobile drawer and modal use focus traps, every button is keyboard reachable, and content stays readable without animation.',
            },
        ],
        features: [
            'Responsive editorial design',
            'Scroll reveal & active navigation',
            'Case study modals',
            'Backendless contact form',
            'prefers-reduced-motion support',
        ],
    },
    {
        id: '04',
        slug: 'sistem-spp',
        title: 'School Tuition Payment System',
        categoryKey: 'web-app',
        category: 'Web Application',
        year: '2026',
        role: 'Fullstack Developer',
        summary:
            'Manage academic years, tuition rates, bills, payments, and reports with Midtrans online payments.',
        tech: ['Laravel', 'Tailwind CSS', 'MySQL'],
        imageAlt:
            'Screenshot of the EduPay tuition dashboard: financial summary, active student count, and completion percentage per class.',
        imageNote: null,
        github: 'https://github.com/adprjshdq/sistem-pembayaran-spp-sekolah.git',
        live: null,
        sections: [
            {
                label: 'Background',
                body: 'Manually recorded tuition payments made it hard for the school to track each student\'s arrears and compile reports per academic year. Parents also had to come to school to pay.',
            },
            {
                label: 'What I did',
                body: 'Built a Laravel application to manage academic years, classes, rates, students, bills, payments, and reports. Students can view their arrears, pay through Midtrans, then download or print a receipt.',
            },
            {
                label: 'Challenges & solutions',
                body: 'Bill amounts depend on the rate per academic year and class, while payment status comes from the payment provider. I separated bill and payment data, then updated the bill status only after a payment was confirmed.',
            },
        ],
        features: [
            'Academic years, classes & rates',
            'Automatic bills per student',
            'Midtrans online payments',
            'Downloadable & printable receipts',
            'Payment reports',
        ],
    },
    {
        id: '05',
        slug: 'barbershop-booking',
        title: 'Barbershop Booking',
        categoryKey: 'web-app',
        category: 'Web Application',
        year: '2026',
        role: 'Fullstack Developer',
        summary:
            'A barbershop booking app with real-time slots, a 5-step booking wizard, and an admin dashboard for bookings, barbers, services, schedules, and payments.',
        tech: ['React', 'Laravel', 'MySQL'],
        imageAlt:
            'Screenshot of the BarberBook dashboard with booking summary, barber schedule, and payment status.',
        imageNote: null,
        github: 'https://github.com/adprjshdq/barbershop-booking.git',
        live: null,
        sections: [
            {
                label: 'Background',
                body: 'Barbershop bookings managed through WhatsApp, phone calls, or a notebook are prone to double booking because there is no single source of schedule truth. Different service durations, barber working hours, days off, and transaction history were also recorded separately. BarberBook brings it all together: customers book slots that are genuinely free, while admins run operations from one dashboard.',
            },
            {
                label: 'What I did',
                body: 'As the sole developer, I built the Laravel REST API and the React 19 SPA from scratch. The backend covers 7 domain tables, 30 endpoints under /api/v1, Sanctum authentication, admin/customer RBAC, and a service layer for availability and booking. The frontend has 14 pages: a 5-step booking wizard for customers and an admin dashboard for bookings, barbers, services, schedules, payments, and reports.',
            },
            {
                label: 'Challenges & solutions',
                body: 'The biggest challenge was preventing two customers from taking the same slot. Booking creation is wrapped in a database transaction, the barber row is locked with lockForUpdate(), and schedule conflicts are re-checked before saving. Overlap is calculated from intersecting time intervals, not just the start hour, so a 45-minute service blocks the 10:30 slot. The same availability rules are used by the frontend and backend, with the Asia/Jakarta timezone and server-side revalidation.',
            },
        ],
        features: [
            'Customer registration, login & profile editing',
            'Service catalog with prices & durations',
            'Real-time slots per barber and date',
            '5-step booking wizard',
            'Booking history & cancellation',
            'Admin dashboard: bookings, barbers, services, schedules',
            'Cash payment checkout',
        ],
    },
    {
        id: '06',
        slug: 'ticket-travel',
        title: 'NusaExplore',
        categoryKey: 'web-app',
        category: 'Web Application',
        year: '2026',
        role: 'Fullstack Developer',
        summary:
            'Travel packages are still booked through DMs and WhatsApp: scattered information, unclear pricing, manual payment proofs, and opaque order status. NusaExplore brings it all into one digital flow, from destination discovery to e-ticket.',
        tech: ['Next.js', 'TypeScript', 'Prisma', 'Tailwind CSS'],
        imageAlt:
            'Screenshot of NusaExplore: the "Exploring Nature\'s Beauty, at Labuan Bajo" hero, featured trips, and mobile views with a map and destination list.',
        imageNote: null,
        github: 'https://github.com/adprjshdq/NusaExplore',
        live: null,
        sections: [
            {
                label: 'Background',
                body: 'Island travel packages are still largely booked through Instagram DMs and WhatsApp: information is scattered, the total price only appears after chatting, transfer receipts are sent manually, and order status is opaque. Meanwhile, admins recap orders in spreadsheets and still need a developer to change landing page content. NusaExplore unifies that process into one digital flow: travelers find a package, see transparent pricing, book, upload payment proof, and receive an e-ticket, while admins verify payments, manage destinations, and edit content from a single dashboard. In short: fewer back-and-forth chats and clear booking status for both travelers and admins.',
            },
            {
                label: 'What I did',
                bullets: [
                    'Designed the user flow, data model (User, Destination, Booking, Wishlist, SiteSetting), and booking statuses.',
                    'Built the API and authentication: JWT in an httpOnly cookie, bcrypt, role guards, and ownership checks.',
                    'Developed the landing page, search/filters, Leaflet map, booking modal, and payment proof upload.',
                    'Built the customer dashboard (orders, wishlist, profile, e-ticket) and admin studio (stats, verification, destination CRUD, CMS, users).',
                    'Handled validation, upload security, responsive layout, empty states, and end-to-end flow QA.',
                ],
            },
            {
                label: 'Challenges & solutions',
                bullets: [
                    'Prices can be manipulated from the client → the server recalculates the price from the database.',
                    'Customers could change status themselves → explicit status transitions plus role and ownership checks.',
                    'Uploads without cloud storage → extension/folder allowlist, size limits, and path sanitization.',
                    'Login in the middle of booking → booking context is preserved after authentication.',
                    'Leaflet errors during SSR → the map component is loaded dynamically without SSR.',
                    'Heavy tables and modals on mobile → card lists and bottom sheets.',
                ],
            },
        ],
        features: [
            'Discovery: search, filters, gallery, and interactive map.',
            'Booking: date/pax selection, automatic total, proof upload, booking code.',
            'Customer: order status, wishlist, profile, and PDF e-ticket.',
            'Admin: payment verification, destination CRUD, landing page CMS, and user management.',
        ],
    },
    {
        id: '07',
        slug: 'garage-system',
        title: 'MotoCare — Workshop Management System',
        categoryKey: 'web-app',
        category: 'Web Application',
        year: '2026',
        role: 'Fullstack Developer',
        summary:
            'A motorcycle workshop operations system: vehicle intake, work orders, mechanic assignments, a service catalog, and spare-part stock in one flow.',
        tech: ['Laravel', 'Blade', 'Tailwind CSS', 'MySQL'],
        imageAlt:
            'Screenshot of the MotoCare dashboard: incoming services, active work orders, a seven-day revenue trend, and low-stock warnings.',
        imageNote: null,
        github: 'https://github.com/adprjshdq/garage-system.git',
        live: null,
        sections: [
            {
                label: 'Background',
                body: 'Motorcycle workshops record vehicle intake, customer complaints, mechanic assignments, and spare-part usage in separate places. As a result, job status is hard to track, physical stock drifts from the records, and the owner has no daily operational summary. MotoCare unifies the flow from vehicle intake to completed work in a single system.',
            },
            {
                label: 'What I did',
                body: 'Built a Laravel 13 application with Blade and Tailwind CSS: an operations dashboard, vehicle intake, work orders with customer approval, mechanic assignments, a service catalog, customer and vehicle records, spare-part stock (categories, reservations, issuing, stocktakes), suppliers, and stock movements. Access is split across owner, cashier, service advisor, mechanic, and warehouse roles, with audit logging and demo data to try every flow.',
            },
            {
                label: 'Challenges & solutions',
                bullets: [
                    'Two work orders could need the same part → stock reservation and issuing run inside a database transaction with lockForUpdate(), and every change is recorded as a stock movement so physical stock and records stay in sync.',
                    'Work-order status must stay consistent across roles → status transitions and customer approvals are centralized in a service layer instead of being scattered across controllers.',
                    'Work-order and reception numbers must not collide → sequences are generated per month from a counter row locked during generation.',
                    'Each role needs different access → routes are grouped behind auth, active, and role middleware, and important actions are written to the audit log.',
                ],
            },
        ],
        features: [
            'Vehicle intake & work orders',
            'Customer approval & mechanic assignment',
            'Spare-part stock: reservation, issuing, stocktake',
            'Service catalog, customers & vehicles',
            'Suppliers & stock movements',
            'Dashboard trends & low-stock alerts',
            'Five user roles & audit log',
        ],
    },
    {
        id: '08',
        slug: 'cleanwave-laundry',
        title: 'CleanWave — Online Laundry System',
        categoryKey: 'web-app',
        category: 'Web Application',
        year: '2026',
        role: 'Fullstack Developer',
        summary:
            'An end-to-end laundry system: order by weight or per item, track laundry status in real time, verify payments, apply coupons and loyalty points, and generate admin reports.',
        tech: ['Laravel', 'Tailwind CSS', 'MySQL', 'JavaScript'],
        imageAlt:
            'Screenshot of the CleanWave landing page: the “Clean, fragrant, and neat clothes without leaving home” hero, an order-tracking form, and a laundry status card.',
        imageNote: null,
        github: 'https://github.com/adprjshdq/CleanWave-Laundry.git',
        live: null,
        sections: [
            {
                label: 'Background',
                body: 'Laundry customers usually order by chat or in person, then have to ask about their laundry status themselves. Meanwhile, the owner records orders, payments, and stock in separate places, so daily summaries and billing are easy to miss. CleanWave brings ordering, tracking, payment, and outlet operations into one system.',
            },
            {
                label: 'What I did',
                body: 'Built an HTML, CSS, and JavaScript frontend for the landing page, price catalog, an order form with a real-time subtotal calculator, and an order-tracking page. On the backend, built a Laravel application with Blade and Tailwind CSS: customer and admin authentication, weight-based and per-item service orders, coupons, loyalty points, transfer-proof uploads, payment verification, an admin panel for orders, services, and reports, PDF invoices, Excel exports, and status notifications. The MySQL database is set up through migrations and demo-data seeders.',
            },
            {
                label: 'Challenges & solutions',
                bullets: [
                    'The checkout preview total must match the stored total → item pricing, coupon discounts, delivery fees, and points are centralized in OrderService, and the order write is wrapped in a database transaction.',
                    'Points and coupon quota could be lost when an order is cancelled → points are refunded and used_count is decremented only on the transition to cancelled, while points are granted once when the order is completed.',
                    'Order and payment status must stay in sync → verifying a paid payment automatically moves a pending order to confirmed, and every status change sends a notification to the customer.',
                    'Reports need per-service summaries → aggregation queries on order_items (order count, quantity, revenue) power the overview and Excel exports.',
                ],
            },
        ],
        features: [
            'Online ordering & price calculator',
            'Status tracking with a timeline',
            'Discount coupons & loyalty points',
            'Proof upload & payment verification',
            'Admin panel for orders & services',
            'Period reports & Excel export',
            'PDF invoices & status notifications',
        ],
    },
    {
        id: '09',
        slug: 'geoattend',
        title: 'GeoAttend — Campus Attendance with QR & GPS',
        categoryKey: 'web-app',
        category: 'Web Application',
        year: '2026',
        role: 'Fullstack Developer',
        summary:
            'University attendance with 30-second dynamic QR codes, GPS geofence validation, a selfie as proof, and a complete academic admin panel.',
        tech: ['Laravel', 'Tailwind CSS', 'MySQL', 'Leaflet', 'Chart.js'],
        imageAlt:
            'Screenshot of the GeoAttend lecturer QR screen: a dynamic QR code with a 30-second auto-refresh, a manual fallback code, the list of students who just checked in, and the geofence radius.',
        imageNote: null,
        github: 'https://github.com/adprjshdq/GeoAttend.git',
        live: null,
        sections: [
            {
                label: 'Background',
                body: 'Signing a sheet or calling names makes class attendance easy to proxy and hard to prove. Lecturers also have to recap attendance manually at the end of the term, while the campus has no verifiable location or time data. GeoAttend combines dynamic QR codes, GPS geofencing, and selfies so every check-in has evidence that can be reviewed.',
            },
            {
                label: 'What I did',
                body: 'Built a Laravel 13 application with Blade and Tailwind CSS 4 for three roles: admin, lecturer, and student. Admins manage users, students, lecturers, courses, enrollments, schedules with coordinates and geofence radius, system settings, and the audit log. Lecturers open a session from a schedule, present a dynamic QR code, watch students check in in real time, correct statuses with a reason, and export CSV recaps. Students check in through a three-step wizard: scan the QR (or enter the manual code), validate their location, then take a selfie. Dashboards show attendance composition with Chart.js and a map with Leaflet.',
            },
            {
                label: 'Challenges & solutions',
                bullets: [
                    'A QR code could be photographed and shared → the token rotates every 30 seconds, is stored as a SHA-256 hash, and only unexpired tokens are accepted; a six-character manual code is provided as a fallback.',
                    'Proxy attendance and spoofed locations → all validation happens server-side: session status, time window, enrollment, duplicate attendance, Haversine distance to the class point, and the GPS accuracy limit from settings.',
                    'Two attendance requests could arrive at once → a unique session–student constraint plus a database transaction keep each student recorded only once.',
                    'Selfies are sensitive data → files are stored on a private disk and only reachable through a role-checked route.',
                    'Lecturer corrections must be auditable → a reason is required, and the old and new status are written to the audit log.',
                ],
            },
        ],
        features: [
            'Admin, lecturer & student dashboards',
            'Academic master data & geofenced schedules',
            'Class sessions & 30-second dynamic QR',
            'Check-in wizard: QR, GPS, selfie',
            'Haversine validation & GPS accuracy checks',
            'Attendance corrections with audit log',
            'CSV recaps & attendance charts',
        ],
    },
];
