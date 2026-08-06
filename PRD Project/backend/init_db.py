import os
import django
import datetime

# Configure settings
os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'core.settings')
django.setup()

from django.contrib.auth.models import User
from whmcs_mock.models import Profile, Product, BlogPost, KBArticle, ActiveService

def seed_db():
    print("Starting database seeding...")

    # 1. Create default admin user
    admin_email = "admin@webecho.com"
    if not User.objects.filter(username=admin_email).exists():
        admin = User.objects.create_superuser(
            username=admin_email,
            email=admin_email,
            password="adminpass123",
            first_name="WebEcho Admin"
        )
        Profile.objects.get_or_create(user=admin, company="THE CTC AGENCY", gstin="36AAAAC1234A1Z1")
        print(f"Created admin credentials: Username: {admin_email} | Password: adminpass123")
    else:
        print("Admin user already exists.")

    # 2. Create default test client user
    client_email = "sarincse04@gmail.com"
    if not User.objects.filter(username=client_email).exists():
        client = User.objects.create_user(
            username=client_email,
            email=client_email,
            password="123456#",
            first_name="John Doe"
        )
        Profile.objects.get_or_create(user=client, company="DevCorp Solutions", gstin="36AAAAC1234A1Z1", phone="+917660011013")
        
        # Provision one default active service for testing
        ActiveService.objects.get_or_create(
            user=client,
            name="VPS 2 (Enhanced)",
            ip_address="103.45.210.12",
            status="Active",
            category="vps",
            root_password="wp_SecurePass_2026",
            details="2 Cores CPU, 4GB RAM, 80GB NVMe",
            expiry=datetime.date.today() + datetime.timedelta(days=365)
        )
        print(f"Created client credentials: Username: {client_email} | Password: 123456#")
    else:
        print("Test client already exists.")

    # 3. Seed Products
    products_data = [
        ('shared', 'Starter Plan', 79, 'Perfect for starting a personal blog'),
        ('shared', 'Business Plan', 149, 'Optimized resources for small companies'),
        ('wordpress', 'WP Starter', 149, 'LiteSpeed caching for single blog'),
        ('wordpress', 'WP Business', 299, 'Optimized Redis caching clusters'),
        ('vps', 'VPS 1 (Standard)', 499, '1 Core, 2GB RAM, 40GB NVMe'),
        ('vps', 'VPS 2 (Enhanced)', 899, '2 Cores, 4GB RAM, 80GB NVMe'),
        ('cloud', 'Cloud Basic', 799, ' Clustered hosting Node'),
        ('dedicated', 'Intel Dedicated Server', 9999, 'Intel Xeon 16 Cores, 64GB ECC RAM'),
        ('reseller', 'Starter Reseller', 999, '25 WHM Accounts, WHMCS licensed'),
    ]
    for cat, name, price, desc in products_data:
        Product.objects.get_or_create(category=cat, name=name, price=price, description=desc)
    print("Seed products loaded.")

    # 4. Seed Blogs
    BlogPost.objects.get_or_create(
        title="Optimizing Nginx blocks for React SPAs",
        category="Infrastructure",
        excerpt="Configure gzip compression, cache policies, and route rewrites to boost loading times and SEO rankings.",
        content="Deploying a React Single Page Application (SPA) behind an Nginx reverse proxy requires carefully tuned configuration files. In this post, we explain how to optimize cache control headers for index.html (no-cache) and assets (max-age), set up gzip encoding structures, and redirect fallback parameters so that HTML5 history routing maps correctly without throwing 404 errors.",
        author="Sandeep Varma, DevOps Lead",
        read_time="5 min read"
    )
    BlogPost.objects.get_or_create(
        title="Securing Django APIs using JWT and Custom Middleware Layers",
        category="Security",
        excerpt="Implement JWT refresh token rotations, secure cookie policies, and protect REST endpoints from CSRF vectors.",
        content="Stateless JWT auth is standard in modern REST APIs, but store locations present significant security risks. In this article, we explain how to save JWT tokens in Secure, HttpOnly, SameSite cookies, write custom Django middleware layers to validate headers, track user requests, prevent CSRF exploits, and rotate refresh signatures automatically.",
        author="Meera Rao, Backend Engineer",
        read_time="8 min read"
    )
    print("Seed blog posts loaded.")

    # 5. Seed KB Articles
    KBArticle.objects.get_or_create(
        title="Configuring DNS Name Servers for Custom Domains",
        category="Domains",
        content="To configure domain routing to WebEcho hosting servers, log in to your Client Portal Dashboard, navigate to My Domains, click the gear icon for settings, and select Name Servers. Default WebEcho servers are: ns1.webecho.com and ns2.webecho.com. Allow up to 24 hours for DNS propagation worldwide.",
        likes=34
    )
    KBArticle.objects.get_or_create(
        title="Resetting VPS root password via console",
        category="VPS Hosting",
        content="If you lose SSH credential keys to your VPS, navigate to the Active Services portal tab, click Console manager, select 'Console VNC Access', and reboot the machine into Single-User Mode. Alternatively, select the 'Reset Root Password' action button which generates a cryptographically random credentials pack.",
        likes=21
    )
    print("Seed Knowledge Base guides loaded.")
    print("Database seeding completed successfully.")

if __name__ == "__main__":
    seed_db()
