# WebEcho API Reference Documentation

This document describes the backend REST API endpoints available on the WebEcho platform, including parameters, payloads, validation logic, and database operations.

## Base URL
All API endpoints are served relative to:
`http://localhost:8000`

---

## 🔑 Authentication Security (JWT)
Protected endpoints require a JSON Web Token (JWT) in the HTTP headers:
```http
Authorization: Bearer <JWT_ACCESS_TOKEN>
```
Tokens are acquired using the **Login** or **Registration** endpoints and rotated periodically.

---

## 1. Customer Registration
* **Endpoint**: `POST` `/api/whmcs/client/register/`
* **Access**: Public
* **Purpose**: Registers a new customer account and creates their client profile.

### Request Body
```json
{
  "email": "customer@example.com",
  "password": "securepassword123",
  "name": "John Doe",
  "company": "Optional Company Name",
  "gstin": "Optional GSTIN Number"
}
```

### Step-by-Step Logic
1. **Extraction**: Reads `email`, `password`, `name`, `company`, and `gstin`.
2. **Validation**: Halts with HTTP 400 if `email`, `password`, or `name` is missing.
3. **Uniqueness Check**: Halts with HTTP 400 if the email is already registered in the Django `User` table.
4. **User Creation**: Invokes `User.objects.create_user()` which hashes the password using secure PBKDF2/SHA256 protocols.
5. **Profile Creation**: Creates a One-to-One linked `Profile` row storing company details.
6. **JWT Generation**: Calls SimpleJWT to compile custom `access` and `refresh` signatures.

### Response (HTTP 201 Created)
```json
{
  "refresh": "eyJhbGciOiJIUzI1NiIsIn...",
  "access": "eyJhbGciOiJIUzI1NiIsIn...",
  "user": {
    "email": "customer@example.com",
    "name": "John Doe",
    "company": "Optional Company Name",
    "gstin": "Optional GSTIN Number",
    "is_staff": false
  }
}
```

---

## 2. Customer Login
* **Endpoint**: `POST` `/api/whmcs/client/login/`
* **Access**: Public
* **Purpose**: Authenticates credentials and returns session tokens.

### Request Body
```json
{
  "email": "customer@example.com",
  "password": "securepassword123"
}
```

### Response (HTTP 200 OK)
```json
{
  "refresh": "eyJhbGciOiJIUzI1NiIsIn...",
  "access": "eyJhbGciOiJIUzI1NiIsIn...",
  "user": {
    "email": "customer@example.com",
    "name": "John Doe",
    "company": "Optional Company Name",
    "gstin": "Optional GSTIN Number",
    "is_staff": false
  }
}
```

---

## 3. Client Dashboard Stats
* **Endpoint**: `GET` `/api/whmcs/client/dashboard/`
* **Access**: Protected (Requires JWT header)
* **Purpose**: Compiles statistics counts for the active user's control panel.

### Response (HTTP 200 OK)
```json
{
  "stats": {
    "activeServices": 2,
    "activeDomains": 1,
    "unpaidInvoices": 0,
    "openTickets": 0
  }
}
```

---

## 4. Domain Search
* **Endpoint**: `GET` `/api/whmcs/domains/search/?domain=<domain_name>`
* **Access**: Public
* **Purpose**: Queries domain availability and returns TLD price matrices.

### Response (HTTP 200 OK)
```json
{
  "results": [
    { "domain": "example.com", "price": 699, "available": true, "extension": ".com" },
    { "domain": "example.in", "price": 399, "available": false, "extension": ".in" }
  ]
}
```

---

## 5. Blog & Knowledge Base Sync
* **Endpoint**: `GET` `/api/whmcs/blog_kb/sync/`
* **Access**: Public
* **Purpose**: Pulls database articles, guides, and news logs in a unified payload.

---

## 6. Contact Form Message
* **Endpoint**: `POST` `/api/whmcs/contact/messages/`
* **Access**: Public
* **Purpose**: Saves customer support inquiries to the database.

### Request Body
```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "subject": "Custom Node Question",
  "message": "I would like to inquire about Dedicated server custom backbones."
}
```

---

## 7. Razorpay Create Order
* **Endpoint**: `POST` `/api/whmcs/payment/razorpay/create-order/`
* **Access**: Protected (Requires JWT header)
* **Purpose**: Registers the intent to pay and returns a checkout order reference.

### Request Body
```json
{
  "amount": 1099.00
}
```

### Response (HTTP 201 Created)
```json
{
  "order_id": "order_654129"
}
```

---

## 8. Razorpay Payment Verification
* **Endpoint**: `POST` `/api/whmcs/payment/razorpay/verify/`
* **Access**: Protected (Requires JWT header)
* **Purpose**: Verifies transaction hash and provisions virtualization details dynamically.

### Request Body
```json
{
  "order_id": "order_654129",
  "payment_id": "pay_987102",
  "signature": "sig_cb10f9ad282a",
  "items": [
    { "type": "vps", "name": "VPS 2 (Enhanced)", "price": 899, "details": "2 Cores, 4GB RAM" }
  ]
}
```

### Step-by-Step Backend Operations
1. **Total Computations**: The system calculates pricing matrices: `subtotal` from items list, plus 9% CGST and 9% SGST.
2. **Order Log**: Creates a database record in the `Order` table mapped as `'Paid'`.
3. **Invoice Log**: Generates a corresponding billing `Invoice` linked to the order.
4. **Provisioning Loop**: Iterates through each purchased item:
   - For server products (`vps`, `hosting`, `dedicated`, etc.), the system generates:
     - A random backend node IP address within `103.45.210.X`.
     - A secure random root password prefix string (`wp_SecurePass_XXX`).
     - Sets the expiry date to exactly 1 year (`today + 365 days`).
   - Inserts the new record into the `ActiveService` table.
