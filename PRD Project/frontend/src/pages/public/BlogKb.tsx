import React, { useState, useEffect } from 'react';
import {
  Search, BookOpen, Clock, Tag, ChevronRight, ThumbsUp,
  ArrowRight, Star, Server, Shield, Zap, Globe, HardDrive,
  Database, Mail, Cpu, ArrowLeft, Eye, Calendar, User, Filter
} from 'lucide-react';

/* ───────────────────────────── DATA ───────────────────────────── */
const ALL_POSTS = [
  {
    id: 1,
    featured: true,
    title: 'Optimizing Nginx for React SPAs: The Complete 2026 Guide',
    slug: 'nginx-react-spa-2026',
    excerpt: 'Configure gzip compression, cache-control headers, HTML5 history routing rewrites, and HTTP/2 push rules to eliminate load time and boost Core Web Vitals scores.',
    content: `Deploying a React Single Page Application (SPA) behind Nginx requires carefully tuned server block configuration. In this guide we cover everything from basic installation through advanced optimisation.

## 1. Basic Server Block

Start with a minimal server block that serves your built React app and handles all routes:

\`\`\`nginx
server {
    listen 80;
    server_name yourdomain.com;
    root /var/www/app/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
\`\`\`

## 2. Enable Gzip Compression

Gzip reduces JS bundle size by 70%:

\`\`\`nginx
gzip on;
gzip_types text/plain text/css application/json application/javascript;
gzip_min_length 1000;
gzip_comp_level 6;
\`\`\`

## 3. Cache-Control Headers

Never cache index.html, always cache hashed assets:

\`\`\`nginx
location ~* \.(js|css|png|jpg|svg|woff2)$ {
    expires 1y;
    add_header Cache-Control "public, immutable";
}

location = /index.html {
    add_header Cache-Control "no-cache, no-store, must-revalidate";
}
\`\`\`

## 4. HTTP/2 & SSL

Enable HTTP/2 with Let's Encrypt for multiplexed connections and reduced latency.

Following these steps will improve your Lighthouse performance score significantly and reduce server bandwidth costs.`,
    author: 'Sandeep Varma',
    role: 'DevOps Lead',
    category: 'Infrastructure',
    tags: ['Nginx', 'React', 'Vite', 'Performance', 'SEO'],
    date: 'July 28, 2026',
    readTime: '7 min read',
    views: 4820
  },
  {
    id: 2,
    featured: false,
    title: 'Securing Django REST APIs with JWT and Custom Middleware',
    slug: 'django-jwt-middleware',
    excerpt: 'Implement JWT refresh token rotation, secure cookie storage, custom auth middleware, and CSRF protection for production Django APIs.',
    content: `Stateless JWT authentication is the standard for modern REST APIs, but implementation details matter enormously for security. This article goes deep into making Django APIs production-safe.

## Why HttpOnly Cookies, Not LocalStorage

Storing JWTs in localStorage exposes them to XSS attacks. Use HttpOnly, Secure, SameSite=Strict cookies instead:

\`\`\`python
response.set_cookie(
    'access_token',
    value=access_token,
    httponly=True,
    secure=True,
    samesite='Strict',
    max_age=900  # 15 minutes
)
\`\`\`

## Custom Authentication Middleware

Create middleware that reads the cookie and populates request.user:

\`\`\`python
class CookieJWTMiddleware:
    def __call__(self, request):
        token = request.COOKIES.get('access_token')
        if token:
            # Validate and set user
            ...
        return self.get_response(request)
\`\`\`

## Refresh Token Rotation

Rotate refresh tokens on every use to detect theft. If a stolen refresh token is used, revoke the entire family.

This pattern dramatically reduces the blast radius of compromised tokens.`,
    author: 'Meera Rao',
    role: 'Backend Engineer',
    category: 'Security',
    tags: ['Django', 'JWT', 'REST API', 'Security', 'Python'],
    date: 'July 15, 2026',
    readTime: '8 min read',
    views: 3200
  },
  {
    id: 3,
    featured: false,
    title: 'Understanding NVMe SSD Performance in Cloud Hosting Environments',
    slug: 'nvme-cloud-hosting-performance',
    excerpt: 'Benchmark results comparing NVMe vs SATA SSD in shared, VPS, and cloud hosting — and what the numbers mean for your application.',
    content: `NVMe (Non-Volatile Memory Express) storage has become the gold standard for cloud hosting, but how much does it actually matter for your workload?

## NVMe vs SATA SSD: Benchmark Results

We ran fio benchmarks across three categories:

| Metric       | SATA SSD | NVMe SSD  | Improvement |
|---|---|---|---|
| Seq Read     | 550 MB/s | 3,500 MB/s | 6.4x faster |
| Seq Write    | 520 MB/s | 3,000 MB/s | 5.8x faster |
| Random 4K QD1| 20k IOPS | 450k IOPS  | 22.5x faster|
| Latency      | 80µs     | 20µs       | 4x lower    |

## Real-World Impact

For PHP/WordPress sites: NVMe reduces Time to First Byte (TTFB) by 40-60% under concurrent load. For Node.js/Python APIs: The benefit is smaller unless you do heavy file I/O. For MySQL/PostgreSQL: Huge improvement — InnoDB buffer pool misses are resolved 4x faster.

## When NVMe Matters Most

- High-traffic WooCommerce / Magento stores
- Database-heavy SaaS applications
- Build servers running CI/CD pipelines
- Anything with large media libraries`,
    author: 'Ravi Kiran',
    role: 'Infrastructure Engineer',
    category: 'Infrastructure',
    tags: ['NVMe', 'SSD', 'Benchmarks', 'VPS', 'Performance'],
    date: 'July 5, 2026',
    readTime: '6 min read',
    views: 2150
  },
  {
    id: 4,
    featured: false,
    title: 'Docker Compose for Local Dev: Mirror Your Production Environment',
    slug: 'docker-compose-local-dev',
    excerpt: 'Set up a Docker Compose stack that exactly mirrors your WebEcho VPS production environment, eliminating "works on my machine" bugs forever.',
    content: `The most common source of deployment bugs is environment mismatch between development and production. Docker Compose solves this completely.

## Sample Stack: Django + React + PostgreSQL + Redis + Nginx

\`\`\`yaml
version: '3.9'
services:
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: webecho_db
      POSTGRES_USER: admin
      POSTGRES_PASSWORD: secret

  redis:
    image: redis:7-alpine

  backend:
    build: ./backend
    depends_on: [db, redis]
    environment:
      DATABASE_URL: postgresql://admin:secret@db/webecho_db
      REDIS_URL: redis://redis:6379

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf
\`\`\`

## Key Practices

1. Use the same PostgreSQL version as your VPS
2. Pin all image versions — never use :latest in production
3. Use .env files and never commit secrets
4. Run health checks on db before starting backend

This setup ensures what you test locally is exactly what runs on WebEcho VPS.`,
    author: 'Karthik Nair',
    role: 'Full Stack Developer',
    category: 'DevOps',
    tags: ['Docker', 'Django', 'DevOps', 'VPS', 'PostgreSQL'],
    date: 'June 22, 2026',
    readTime: '9 min read',
    views: 5600
  },
  {
    id: 5,
    featured: false,
    title: 'LiteSpeed vs Apache vs Nginx: Which Web Server in 2026?',
    slug: 'litespeed-vs-apache-vs-nginx-2026',
    excerpt: 'A data-driven comparison of the three dominant web servers for PHP, WordPress, and static file delivery — benchmarked on identical WebEcho hardware.',
    content: `Web server choice has a measurable impact on performance, especially under concurrent load. We benchmarked LiteSpeed Enterprise, Apache 2.4, and Nginx 1.25 on identical WebEcho VPS nodes.

## Benchmark Methodology

- Hardware: 4 vCPU, 8 GB RAM, NVMe SSD VPS
- Load tool: wrk with 100 concurrent connections
- Test sites: WordPress 6.5 with 20 plugins, plain PHP, static HTML

## Results Summary

| Server     | WordPress Req/s | PHP Req/s | Static Req/s |
|---|---|---|---|
| LiteSpeed  | 2,840 | 8,200 | 45,000 |
| Nginx      | 1,100 | 5,800 | 42,000 |
| Apache     | 680   | 3,200 | 28,000 |

## Conclusion

- **LiteSpeed** wins convincingly for WordPress/PHP due to its built-in PHP LSAPI and object cache
- **Nginx** is the best choice for Node.js/Python reverse proxy and static file serving
- **Apache** is worth using only if you need .htaccess mod_rewrite compatibility

WebEcho shared and WordPress plans use LiteSpeed by default for maximum performance.`,
    author: 'Priya Mehta',
    role: 'Systems Architect',
    category: 'Infrastructure',
    tags: ['LiteSpeed', 'Nginx', 'Apache', 'WordPress', 'Benchmarks'],
    date: 'June 10, 2026',
    readTime: '5 min read',
    views: 7890
  },
  {
    id: 6,
    featured: false,
    title: 'Setting Up Automated Daily Backups with Rclone and S3',
    slug: 'rclone-s3-automated-backups',
    excerpt: 'A step-by-step guide to configuring rclone cron jobs to backup your VPS data to S3-compatible object storage with AES-256 encryption.',
    content: `Never lose data again. This guide walks through setting up automated, encrypted, versioned backups from your WebEcho VPS to any S3-compatible storage.

## Install and Configure Rclone

\`\`\`bash
curl https://rclone.org/install.sh | sudo bash
rclone config  # Interactive setup for your S3 bucket
\`\`\`

## Backup Script

Create /root/backup.sh:

\`\`\`bash
#!/bin/bash
DATE=$(date +%Y-%m-%d)
BACKUP_DIR="/tmp/backup_$DATE"

# Dump database
mysqldump -u root -pYOURPASS --all-databases | gzip > $BACKUP_DIR/db_$DATE.sql.gz

# Sync to S3 with AES-256 encryption
rclone copy $BACKUP_DIR s3remote:my-backup-bucket/vps/$DATE --s3-sse AES256

# Cleanup local temp
rm -rf $BACKUP_DIR
\`\`\`

## Schedule with Cron

\`\`\`bash
0 2 * * * /root/backup.sh >> /var/log/backup.log 2>&1
\`\`\`

## Verify Backups Weekly

Always test restores. A backup that can't be restored is useless.`,
    author: 'Arjun Pillai',
    role: 'Site Reliability Engineer',
    category: 'DevOps',
    tags: ['Backups', 'Rclone', 'S3', 'Linux', 'Automation'],
    date: 'May 28, 2026',
    readTime: '6 min read',
    views: 3780
  },
  {
    id: 7,
    featured: false,
    title: 'WordPress Speed Optimization: From 4s to 0.8s Load Time',
    slug: 'wordpress-speed-optimization-2026',
    excerpt: 'Real-world case study optimizing a WooCommerce store from 4-second loads to sub-1-second performance using caching, CDN, and database tuning.',
    content: `We took a live WooCommerce store with 2,000 products and reduced its load time from 4.2 seconds to 0.83 seconds. Here is exactly what we did.

## Starting Point: Diagnosis

Tools used: GTmetrix, Query Monitor, Query Analyzer.

Problems identified:
- 184 SQL queries per page load
- No object caching (Redis)
- 4.2MB unoptimized images
- No CDN, all assets served from origin

## Step 1: Enable LiteSpeed Cache + Redis

On WebEcho WordPress plans, LiteSpeed Cache plugin + Redis object cache is pre-installed. Just activate and configure:
- Full-page cache: ON
- Object cache: Redis
- Browser cache TTL: 1 year for static assets

## Step 2: Image Optimization

Use Imagify or ShortPixel to WebP-convert all images. Enabled lazy loading for below-fold images. Reduced image payload from 4.2MB to 680KB.

## Step 3: Database Cleanup

Removed 15,000 post revisions, 8,000 transients, and 3,200 orphaned metadata rows using WP-Sweep.

## Step 4: CDN Integration

Routed all static assets through Cloudflare CDN. TTFB dropped from 380ms to 28ms for cached assets.

## Final Result: 0.83s load time, 98 PageSpeed score.`,
    author: 'Divya Krishnan',
    role: 'WordPress Performance Engineer',
    category: 'WordPress',
    tags: ['WordPress', 'WooCommerce', 'LiteSpeed', 'Redis', 'CDN', 'Performance'],
    date: 'May 12, 2026',
    readTime: '10 min read',
    views: 12400
  },
  {
    id: 8,
    featured: false,
    title: 'Understanding DDoS Attacks and How WebEcho Protects You',
    slug: 'ddos-protection-explained',
    excerpt: 'A technical breakdown of DDoS attack types — volumetric, protocol, and application layer — and the multi-tier mitigation WebEcho deploys for all plans.',
    content: `DDoS (Distributed Denial of Service) attacks cost businesses millions per hour in downtime. Understanding how they work helps you appreciate the defence layers protecting your WebEcho infrastructure.

## Three Categories of DDoS

**1. Volumetric Attacks (Layer 3/4)**
Flood the network pipe with UDP floods, ICMP floods, or amplification attacks (DNS, NTP). Scale: 100Gbps to 1Tbps+.

**2. Protocol Attacks (Layer 4)**
Exhaust firewall/load balancer state tables with SYN floods, Smurf attacks, fragmented packet attacks.

**3. Application Layer Attacks (Layer 7)**
Low-and-slow HTTP floods targeting specific API endpoints, database calls, or login forms. Hardest to detect — traffic looks legitimate.

## WebEcho's Protection Stack

- **Anycast Scrubbing:** All traffic routes through 3 global scrubbing centres before reaching servers
- **BGP Blackholing:** Automatically black-holes attacking IPs at the carrier level
- **Rate Limiting:** Per-IP, per-endpoint rate limits on all ingress traffic
- **WAF Rules:** OWASP ModSecurity rulesets blocking known attack patterns
- **Capacity:** 1.2 Tbps total mitigation capacity across the network

All plans receive this protection with zero configuration required.`,
    author: 'Nikhil Sharma',
    role: 'Network Security Engineer',
    category: 'Security',
    tags: ['DDoS', 'Security', 'Firewall', 'WAF', 'Network'],
    date: 'April 30, 2026',
    readTime: '7 min read',
    views: 6300
  }
];

const ALL_ARTICLES = [
  {
    id: 1,
    title: 'Configuring DNS Nameservers for Custom Domains',
    category: 'Domains',
    icon: Globe,
    content: `To point your domain to WebEcho hosting servers, update your nameservers at your registrar:

WebEcho Default Nameservers:
  ns1.webecho.in
  ns2.webecho.in

Steps:
1. Log in to your domain registrar (GoDaddy, Namecheap, etc.)
2. Navigate to DNS Management → Nameservers
3. Replace existing nameservers with the two above
4. Save changes

DNS propagation takes 15 minutes to 48 hours depending on your previous TTL settings. You can monitor propagation at whatsmydns.net.

If you purchased your domain through WebEcho, nameservers are configured automatically.`,
    likes: 34
  },
  {
    id: 2,
    title: 'Resetting VPS Root Password via Emergency Console',
    category: 'VPS Hosting',
    icon: Server,
    content: `If you lose SSH access to your VPS, follow these steps:

Method 1 — Portal Reset (Recommended):
1. Log in to Client Portal → My Services
2. Click your VPS → Manage
3. Select "Reset Root Password"
4. A new password is emailed to your registered address within 2 minutes

Method 2 — VNC Console:
1. Client Portal → My Services → VNC Console
2. Reboot VM into Single-User Mode (GRUB)
3. Mount root filesystem read-write:
   mount -o remount,rw /
4. Run: passwd root
5. Reboot normally

Always disable root SSH login after recovery and use SSH key pairs instead.`,
    likes: 21
  },
  {
    id: 3,
    title: 'Managing SSL Certificate Auto-Renewals',
    category: 'Security',
    icon: Shield,
    content: `All WebEcho hosting plans include free DV SSL certificates powered by Let's Encrypt.

Auto-Renewal Details:
- Certificates are renewed automatically 15 days before expiry
- No action required from your side

Troubleshooting Failed Renewals:
1. Ensure port 80 is open on your server firewall
2. Check that your domain's A record points to your WebEcho server IP
3. Verify no .htaccess rules block /.well-known/acme-challenge/

If auto-renewal fails 3 times, you receive an email alert. You can then trigger a manual renewal:
1. Client Portal → My Services → SSL Manager
2. Click "Force Renew"

For wildcard certificates (*.domain.com), contact support for DNS-01 validation setup.`,
    likes: 42
  },
  {
    id: 4,
    title: 'Setting Up Free Business Email with Webmail',
    category: 'Email',
    icon: Mail,
    content: `WebEcho hosting plans include unlimited email accounts via cPanel/DirectAdmin.

Creating an Email Account:
1. Log in to cPanel → Email Accounts
2. Click "Create"
3. Enter username (e.g., hello), domain, and password
4. Set quota (or unlimited)
5. Click Create

Accessing Webmail:
- Visit: https://yourdomain.com/webmail
- Or use Roundcube at: webmail.webecho.in

Configuring in Gmail (Send/Receive):
Settings → Accounts → Add a mail account
IMAP: imap.yourdomain.com, Port 993, SSL
SMTP: smtp.yourdomain.com, Port 465, SSL

Setting up DKIM/SPF to prevent spam marking:
1. cPanel → Email Deliverability
2. Click "Repair" for your domain
3. Wait 30 minutes for DNS propagation`,
    likes: 18
  },
  {
    id: 5,
    title: 'Enabling Redis Object Cache on WordPress Plans',
    category: 'WordPress',
    icon: Zap,
    content: `WebEcho WordPress plans include a pre-installed Redis server. Activating object caching dramatically speeds up database-heavy sites.

Step 1 — Install Plugin:
Install "Redis Object Cache" plugin from WordPress.org (it is pre-installed on all WebEcho WP plans).

Step 2 — Add to wp-config.php:
define('WP_REDIS_HOST', '127.0.0.1');
define('WP_REDIS_PORT', 6379);
define('WP_REDIS_DATABASE', 0);

Step 3 — Enable via Plugin Settings:
WordPress Admin → Settings → Redis → Enable Object Cache

Verification:
You should see "Connected" status. Run a few pages and check the Redis Stats — hit ratio should be above 80% after warmup.

Expected Performance Gain: 40-70% reduction in database queries per page load.`,
    likes: 67
  },
  {
    id: 6,
    title: 'Uploading Files via FTP / SFTP',
    category: 'Getting Started',
    icon: HardDrive,
    content: `Use FTP or SFTP to upload files directly to your hosting account.

Recommended Client: FileZilla (free, Windows/Mac/Linux)

Credentials from Client Portal:
1. Client Portal → My Services → Manage → FTP Details
2. Note: Host, Username, Password, Port

FileZilla Connection:
Host: ftp.yourdomain.com (or your server IP)
Username: your FTP username
Password: your FTP password
Port: 21 (FTP) or 22 (SFTP — recommended)

Important Directories:
- public_html/  → Your website root (what visitors see)
- public_html/wp-content/ → WordPress themes/plugins

Always use SFTP (port 22) instead of FTP for encrypted file transfer. FTP sends credentials in plain text.`,
    likes: 29
  },
  {
    id: 7,
    title: 'Creating MySQL Databases and Users in cPanel',
    category: 'Databases',
    icon: Database,
    content: `Setting up a MySQL database for your application:

Step 1 — Create Database:
cPanel → MySQL Databases → Create New Database
Name: (prefix_dbname) e.g., user1_shopdb

Step 2 — Create User:
Scroll down → Create New User
Username + strong password → Create User

Step 3 — Add User to Database:
Add User to Database → Select user and database
Grant ALL PRIVILEGES → Make Changes

Step 4 — Connection Details:
Host: localhost (always use localhost, not server IP, for security)
Database: prefix_dbname
Username: prefix_username
Password: your password
Port: 3306

Step 5 — Remote Access (if needed):
cPanel → Remote MySQL → Add your IP address

Note: Never use the root MySQL user in your application's config.`,
    likes: 55
  },
  {
    id: 8,
    title: 'Installing an SSL Certificate on a Custom Port App',
    category: 'Security',
    icon: Shield,
    content: `If you run a Node.js, Django, or custom app on a port (e.g., 3000, 8000), serve it securely via HTTPS using Nginx as a reverse proxy.

Step 1 — Get SSL with Certbot:
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com

Step 2 — Nginx Reverse Proxy Config:
server {
    listen 443 ssl;
    server_name yourdomain.com;
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}

Step 3 — Redirect HTTP to HTTPS:
server {
    listen 80;
    server_name yourdomain.com;
    return 301 https://$host$request_uri;
}

Step 4 — Auto-Renew:
Certbot adds a cron job automatically. Test with:
sudo certbot renew --dry-run`,
    likes: 38
  },
  {
    id: 9,
    title: 'Monitoring Server Resources: CPU, RAM, Disk',
    category: 'VPS Hosting',
    icon: Cpu,
    content: `Keep your VPS healthy by monitoring key metrics.

Built-in Linux Commands:
- CPU: top or htop (install: apt install htop)
- RAM: free -h
- Disk: df -h and du -sh /var/www/*
- Network: netstat -tulpn or ss -tulpn

Install Monitoring Agent (Recommended):
WebEcho VPS plans support Netdata for real-time graphs:

curl https://my-netdata.io/kickstart.sh > /tmp/netdata-kickstart.sh
bash /tmp/netdata-kickstart.sh --stable-channel

Access dashboard at: http://your-server-ip:19999

Set Up Alerts:
Configure email alerts in /etc/netdata/health.d/ for CPU > 80%, RAM > 90%, Disk > 85%.

Pro tip: Set disk alert at 80%, not 95%. Full disks cause database corruption and application crashes with no warning.`,
    likes: 44
  },
  {
    id: 10,
    title: 'Migrating WordPress to WebEcho Hosting',
    category: 'WordPress',
    icon: Zap,
    content: `Migrate any WordPress site to WebEcho in under 30 minutes with zero downtime.

Method 1 — Automatic (Recommended):
1. Install "All-in-One WP Migration" on both old and new site
2. Old site: Export → Download .wpress file
3. New site: Import → Upload .wpress file
4. Done! Update nameservers last (zero downtime trick)

Method 2 — Manual:
Step 1: Export database from old host (phpMyAdmin → Export → SQL)
Step 2: Download all files via FTP from old host
Step 3: Create new database on WebEcho cPanel
Step 4: Import SQL dump to new database
Step 5: Upload files to WebEcho public_html/
Step 6: Edit wp-config.php with new DB credentials
Step 7: Update Site URL:
  UPDATE wp_options SET option_value = 'https://newdomain.com' WHERE option_name IN ('siteurl', 'home');
Step 8: Update nameservers — site is now live on WebEcho

Our migration team also offers free assisted migration for Business and Pro plan customers. Contact support.`,
    likes: 89
  }
];

const BLOG_CATEGORIES = ['All', 'Infrastructure', 'Security', 'DevOps', 'WordPress'];
const KB_CATEGORIES = ['All', 'Getting Started', 'Domains', 'VPS Hosting', 'WordPress', 'Security', 'Email', 'Databases'];

/* ───────────────────────────── COMPONENT ───────────────────────────── */
export default function BlogKb() {
  const [activeView, setActiveView] = useState<'blog' | 'kb'>('blog');
  const [blogSearch, setBlogSearch] = useState('');
  const [kbSearch, setKbSearch] = useState('');
  const [blogCategory, setBlogCategory] = useState('All');
  const [kbCategory, setKbCategory] = useState('All');
  const [selectedPost, setSelectedPost] = useState<any | null>(null);
  const [selectedArticle, setSelectedArticle] = useState<any | null>(null);
  const [articles, setArticles] = useState<any[]>(ALL_ARTICLES);

  const handleLike = (id: number) => {
    setArticles(prev => prev.map(a => a.id === id ? { ...a, likes: a.likes + 1 } : a));
    if (selectedArticle?.id === id) setSelectedArticle((a: any) => ({ ...a, likes: a.likes + 1 }));
  };

  const filteredPosts = ALL_POSTS.filter(p => {
    const matchCat = blogCategory === 'All' || p.category === blogCategory;
    const matchSearch = p.title.toLowerCase().includes(blogSearch.toLowerCase()) ||
      p.excerpt.toLowerCase().includes(blogSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(blogSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  const filteredArticles = articles.filter(a => {
    const matchCat = kbCategory === 'All' || a.category === kbCategory;
    const matchSearch = a.title.toLowerCase().includes(kbSearch.toLowerCase()) ||
      a.content.toLowerCase().includes(kbSearch.toLowerCase());
    return matchCat && matchSearch;
  });

  const featuredPost = ALL_POSTS.find(p => p.featured);

  return (
    <div className="min-h-screen pt-24 pb-20">

      {/* ── Page Header ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 border-b border-white/5 pb-8">
          <div>
            <h1 className="text-3xl sm:text-4xl font-black text-white leading-tight">
              {activeView === 'blog' ? (
                <>WebEcho <span className="bg-gradient-to-r from-brand-blue to-brand-purple bg-clip-text text-transparent">Blog</span></>
              ) : (
                <>Knowledge <span className="bg-gradient-to-r from-brand-purple to-brand-cyan bg-clip-text text-transparent">Base</span></>
              )}
            </h1>
            <p className="text-gray-400 text-sm mt-2">
              {activeView === 'blog'
                ? `${ALL_POSTS.length} articles on infrastructure, security, WordPress, and DevOps`
                : `${articles.length} support guides and step-by-step tutorials`}
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="flex p-1 rounded-xl bg-white/5 border border-white/10 shrink-0">
            {(['blog', 'kb'] as const).map(view => (
              <button key={view}
                onClick={() => { setActiveView(view); setSelectedPost(null); setSelectedArticle(null); }}
                className={`px-6 py-2.5 rounded-lg text-xs font-bold transition-all ${activeView === view
                  ? 'bg-gradient-to-r from-brand-blue to-brand-purple text-white shadow-lg'
                  : 'text-gray-400 hover:text-white'}`}>
                {view === 'blog' ? '✍️ Blog' : '📚 Knowledge Base'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ══════════════════ BLOG VIEW ══════════════════ */}
        {activeView === 'blog' && (
          selectedPost ? (
            /* ── Blog Post Detail ── */
            <div className="max-w-3xl mx-auto">
              <button onClick={() => setSelectedPost(null)}
                className="flex items-center gap-2 text-sm text-brand-blue hover:text-white transition-colors mb-8 group">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Blog
              </button>

              <div className="glass-panel rounded-3xl border border-white/5 p-8 sm:p-12 space-y-8">
                {/* Meta */}
                <div className="space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/20 text-brand-blue text-[10px] font-bold uppercase tracking-wider">
                      {selectedPost.category}
                    </span>
                    {selectedPost.tags.map((t: string) => (
                      <span key={t} className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-500 text-[10px] font-semibold flex items-center gap-1">
                        <Tag className="w-2.5 h-2.5" />{t}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white leading-tight">{selectedPost.title}</h2>
                  <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                    <span className="flex items-center gap-1.5"><User className="w-3.5 h-3.5" />{selectedPost.author} · {selectedPost.role}</span>
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{selectedPost.date}</span>
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5" />{selectedPost.readTime}</span>
                    <span className="flex items-center gap-1.5"><Eye className="w-3.5 h-3.5" />{selectedPost.views.toLocaleString()} views</span>
                  </div>
                </div>

                <hr className="border-white/5" />

                {/* Content */}
                <div className="prose-custom text-sm text-gray-300 leading-relaxed whitespace-pre-line space-y-4">
                  {selectedPost.content}
                </div>
              </div>
            </div>
          ) : (
            /* ── Blog Listing ── */
            <div className="space-y-10">

              {/* Featured Post */}
              {featuredPost && blogCategory === 'All' && !blogSearch && (
                <div className="relative rounded-3xl overflow-hidden border border-brand-blue/20 bg-gradient-to-br from-brand-blue/10 via-brand-purple/5 to-transparent p-8 sm:p-12 glass-panel">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-brand-purple/10 rounded-full blur-3xl pointer-events-none" />
                  <span className="inline-block px-3 py-1 rounded-full bg-brand-blue/20 border border-brand-blue/30 text-brand-blue text-[10px] font-black uppercase tracking-widest mb-4">
                    ⭐ Featured Post
                  </span>
                  <div className="flex flex-col lg:flex-row gap-8">
                    <div className="flex-1 space-y-4">
                      <span className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">{featuredPost.category}</span>
                      <h2 className="text-2xl sm:text-3xl font-black text-white leading-snug">{featuredPost.title}</h2>
                      <p className="text-gray-400 text-sm leading-relaxed max-w-2xl">{featuredPost.excerpt}</p>
                      <div className="flex flex-wrap items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><User className="w-3 h-3" />{featuredPost.author}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{featuredPost.readTime}</span>
                        <span className="flex items-center gap-1"><Eye className="w-3 h-3" />{featuredPost.views.toLocaleString()} views</span>
                      </div>
                      <button onClick={() => setSelectedPost(featuredPost)}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-brand-blue to-brand-purple text-white font-bold text-sm hover:shadow-lg hover:shadow-brand-blue/20 transition-all hover:scale-105">
                        Read Full Post <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="hidden lg:flex flex-col gap-2 shrink-0">
                      {featuredPost.tags.map((t: string) => (
                        <span key={t} className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-400 text-xs font-semibold flex items-center gap-1.5">
                          <Tag className="w-3 h-3" />{t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Filters */}
              <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
                {/* Search */}
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus-within:border-brand-blue/40 transition-colors w-full sm:max-w-sm">
                  <Search className="w-4 h-4 text-gray-500 shrink-0" />
                  <input
                    value={blogSearch}
                    onChange={e => setBlogSearch(e.target.value)}
                    placeholder="Search posts..."
                    className="flex-1 bg-transparent text-white text-sm outline-none placeholder-gray-600"
                  />
                </div>
                {/* Category Tabs */}
                <div className="flex flex-wrap gap-2">
                  {BLOG_CATEGORIES.map(cat => (
                    <button key={cat} onClick={() => setBlogCategory(cat)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${blogCategory === cat
                        ? 'bg-brand-blue text-white'
                        : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'}`}>
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              {/* Post Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredPosts.filter(p => !p.featured || blogCategory !== 'All' || blogSearch).map(post => (
                  <div key={post.id}
                    className="group flex flex-col p-6 rounded-2xl glass-panel border border-white/5 hover:border-brand-blue/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-blue/5">
                    <div className="flex items-center justify-between mb-4">
                      <span className="px-2.5 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-[9px] font-black uppercase tracking-wider">
                        {post.category}
                      </span>
                      <span className="text-[10px] text-gray-600 flex items-center gap-1">
                        <Eye className="w-3 h-3" />{post.views.toLocaleString()}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-white leading-snug mb-3 group-hover:text-brand-blue transition-colors line-clamp-2">
                      {post.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {post.tags.slice(0, 3).map(t => (
                        <span key={t} className="px-2 py-0.5 rounded bg-white/5 text-[9px] text-gray-500">{t}</span>
                      ))}
                    </div>
                    <div className="flex items-center justify-between pt-4 mt-4 border-t border-white/5">
                      <div className="text-[10px] text-gray-600 space-y-0.5">
                        <p className="font-semibold text-gray-500">{post.author}</p>
                        <p className="flex items-center gap-1"><Clock className="w-2.5 h-2.5" />{post.readTime}</p>
                      </div>
                      <button onClick={() => setSelectedPost(post)}
                        className="flex items-center gap-1 text-xs font-bold text-brand-blue hover:text-white group-hover:gap-2 transition-all">
                        Read <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
                {/* Include featured post in filtered view when filtering/searching */}
                {filteredPosts.length === 0 && (
                  <p className="text-gray-500 text-sm col-span-3 text-center py-16">No posts matched your search.</p>
                )}
              </div>
            </div>
          )
        )}

        {/* ══════════════════ KNOWLEDGE BASE VIEW ══════════════════ */}
        {activeView === 'kb' && (
          selectedArticle ? (
            /* ── KB Article Detail ── */
            <div className="max-w-2xl mx-auto">
              <button onClick={() => setSelectedArticle(null)}
                className="flex items-center gap-2 text-sm text-brand-blue hover:text-white transition-colors mb-8 group">
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
                Back to Knowledge Base
              </button>
              <div className="glass-panel rounded-3xl border border-white/5 p-8 space-y-6">
                <div>
                  <span className="text-[10px] font-bold text-brand-purple uppercase tracking-widest">{selectedArticle.category}</span>
                  <h2 className="text-2xl font-black text-white mt-2 leading-tight">{selectedArticle.title}</h2>
                </div>
                <hr className="border-white/5" />
                <pre className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap font-sans">
                  {selectedArticle.content}
                </pre>
                <div className="flex items-center justify-between pt-4 border-t border-white/5">
                  <span className="text-xs text-gray-500">Was this article helpful?</span>
                  <button onClick={() => handleLike(selectedArticle.id)}
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-brand-blue/10 hover:bg-brand-blue border border-brand-blue/20 text-white font-bold text-xs transition-all hover:scale-105">
                    <ThumbsUp className="w-3.5 h-3.5" /> Helpful ({selectedArticle.likes})
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* ── KB Listing ── */
            <div className="space-y-8">
              {/* Hero Banner */}
              <div className="rounded-2xl bg-gradient-to-r from-brand-purple/10 to-brand-blue/10 border border-brand-purple/20 p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-purple to-brand-blue flex items-center justify-center shrink-0">
                  <BookOpen className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1 text-center sm:text-left">
                  <h2 className="text-xl font-black text-white">WebEcho Support Knowledge Base</h2>
                  <p className="text-gray-400 text-sm mt-1">{articles.length} step-by-step guides for managing your hosting, domains, and servers.</p>
                </div>
                <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 focus-within:border-brand-blue/40 transition-colors w-full sm:w-72">
                  <Search className="w-4 h-4 text-gray-500 shrink-0" />
                  <input
                    value={kbSearch}
                    onChange={e => setKbSearch(e.target.value)}
                    placeholder="Search guides..."
                    className="flex-1 bg-transparent text-white text-sm outline-none placeholder-gray-600"
                  />
                </div>
              </div>

              {/* Category Filter */}
              <div className="flex flex-wrap gap-2">
                {KB_CATEGORIES.map(cat => (
                  <button key={cat} onClick={() => setKbCategory(cat)}
                    className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${kbCategory === cat
                      ? 'bg-brand-purple text-white'
                      : 'bg-white/5 border border-white/10 text-gray-400 hover:text-white'}`}>
                    {cat}
                  </button>
                ))}
              </div>

              {/* Articles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredArticles.map(art => {
                  const Icon = art.icon;
                  return (
                    <div key={art.id}
                      className="group flex flex-col gap-4 p-6 rounded-2xl glass-panel border border-white/5 hover:border-brand-purple/20 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-xl bg-brand-purple/10 border border-brand-purple/20 flex items-center justify-center shrink-0 group-hover:bg-brand-purple/20 transition-colors">
                          <Icon className="w-5 h-5 text-brand-purple" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <span className="text-[9px] font-black text-brand-purple uppercase tracking-wider">{art.category}</span>
                          <h4 className="text-sm font-bold text-white mt-0.5 leading-snug group-hover:text-brand-blue transition-colors">
                            {art.title}
                          </h4>
                        </div>
                      </div>
                      <p className="text-xs text-gray-400 leading-relaxed line-clamp-3 flex-1">
                        {art.content.split('\n')[0]}
                      </p>
                      <div className="flex items-center justify-between pt-3 border-t border-white/5">
                        <span className="flex items-center gap-1.5 text-[10px] text-gray-500">
                          <ThumbsUp className="w-3 h-3" /> {art.likes} helpful
                        </span>
                        <button onClick={() => setSelectedArticle(art)}
                          className="flex items-center gap-1 text-xs font-bold text-brand-blue hover:text-white group-hover:gap-2 transition-all">
                          View Guide <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
                {filteredArticles.length === 0 && (
                  <p className="text-gray-500 text-sm col-span-3 text-center py-16">No articles matched your search.</p>
                )}
              </div>
            </div>
          )
        )}

      </div>
    </div>
  );
}
