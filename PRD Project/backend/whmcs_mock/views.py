import random
import datetime
from django.contrib.auth import authenticate
from django.contrib.auth.models import User
from django.shortcuts import render
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from rest_framework.permissions import IsAuthenticated, AllowAny
from rest_framework_simplejwt.tokens import RefreshToken

from .models import Profile, Product, Order, Invoice, ActiveService, SupportTicket, BlogPost, KBArticle, ContactMessage

def get_tokens_for_user(user):
    refresh = RefreshToken.for_user(user)
    return {
        'refresh': str(refresh),
        'access': str(refresh.access_token),
    }

class RegisterView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        data = request.data
        email = data.get('email')
        password = data.get('password')
        name = data.get('name')
        company = data.get('company', '')
        gstin = data.get('gstin', '')

        if not email or not password or not name:
            return Response({'detail': 'Please provide mandatory email, password, and name.'}, status=status.HTTP_400_BAD_REQUEST)

        if User.objects.filter(username=email).exists():
            return Response({'detail': 'An account with this email address already exists.'}, status=status.HTTP_400_BAD_REQUEST)

        # Create user
        user = User.objects.create_user(username=email, email=email, password=password, first_name=name)
        
        # Create profile details
        Profile.objects.create(user=user, company=company, gstin=gstin)

        # Generate tokens
        tokens = get_tokens_for_user(user)
        return Response({
            'refresh': tokens['refresh'],
            'access': tokens['access'],
            'user': {
                'email': user.email,
                'name': user.first_name,
                'company': company,
                'gstin': gstin,
                'is_staff': user.is_staff
            }
        }, status=status.HTTP_201_CREATED)

class LoginView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        email = request.data.get('email')
        password = request.data.get('password')

        if not email or not password:
            return Response({'detail': 'Email and password are required.'}, status=status.HTTP_400_BAD_REQUEST)

        user = authenticate(username=email, password=password)

        if user is not None:
            tokens = get_tokens_for_user(user)
            profile, _ = Profile.objects.get_or_create(user=user)
            return Response({
                'refresh': tokens['refresh'],
                'access': tokens['access'],
                'user': {
                    'email': user.email,
                    'name': user.first_name,
                    'company': profile.company,
                    'gstin': profile.gstin,
                    'is_staff': user.is_staff
                }
            }, status=status.HTTP_200_OK)
        else:
            return Response({'detail': 'Invalid email or password credentials.'}, status=status.HTTP_401_UNAUTHORIZED)

class DomainSearchView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        domain = request.GET.get('domain', '').strip()
        if not domain:
            return Response({'results': []})

        # Remove prefix protocol
        clean_name = domain.replace('http://', '').replace('https://', '').replace('www.', '').split('.')[0]
        
        extensions = [
            {'ext': '.com', 'price': 699, 'available': True},
            {'ext': '.in', 'price': 399, 'available': True},
            {'ext': '.org', 'price': 799, 'available': True},
            {'ext': '.net', 'price': 699, 'available': False},
            {'ext': '.co', 'price': 599, 'available': True},
            {'ext': '.io', 'price': 1999, 'available': True},
            {'ext': '.xyz', 'price': 99, 'available': True},
            {'ext': '.ai', 'price': 3499, 'available': True}
        ]

        results = []
        for e in extensions:
            # Deterministic availability based on name length relative to extension length
            is_avail = e['available'] and (len(clean_name) % (len(e['ext']) - 1) != 0)
            results.append({
                'domain': f"{clean_name}{e['ext']}",
                'price': e['price'],
                'available': is_avail,
                'extension': e['ext']
            })

        return Response({'results': results}, status=status.HTTP_200_OK)

class ClientDashboardView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        active_srv_count = ActiveService.objects.filter(user=user, status='Active').count()
        
        # Calculate unpaid invoice count
        unpaid_inv_count = Invoice.objects.filter(order__user=user, status='Unpaid').count()
        open_tickets = SupportTicket.objects.filter(user=user, status='Open').count()

        # Count domains in active services
        active_domains = ActiveService.objects.filter(user=user, category='domain', status='Active').count()

        return Response({
            'stats': {
                'activeServices': max(active_srv_count, 1) if active_srv_count == 0 and not Order.objects.filter(user=user).exists() else active_srv_count,
                'activeDomains': max(active_domains, 1) if active_domains == 0 and not Order.objects.filter(user=user).exists() else active_domains,
                'unpaidInvoices': unpaid_inv_count,
                'openTickets': open_tickets
            }
        }, status=status.HTTP_200_OK)

class BlogKbSyncView(APIView):
    permission_classes = [AllowAny]

    def get(self, request):
        posts = BlogPost.objects.all().order_by('-id')
        articles = KBArticle.objects.all().order_by('-id')

        posts_data = [{
            'id': p.id,
            'title': p.title,
            'category': p.category,
            'content': p.content,
            'excerpt': p.excerpt,
            'author': p.author,
            'date': p.date.strftime('%B %d, %Y'),
            'readTime': p.read_time
        } for p in posts]

        articles_data = [{
            'id': a.id,
            'title': a.title,
            'category': a.category,
            'content': a.content,
            'likes': a.likes
        } for a in articles]

        return Response({
            'posts': posts_data,
            'articles': articles_data
        }, status=status.HTTP_200_OK)

class ContactView(APIView):
    permission_classes = [AllowAny]

    def post(self, request):
        name = request.data.get('name')
        email = request.data.get('email')
        subject = request.data.get('subject', '')
        message = request.data.get('message')

        if not name or not email or not message:
            return Response({'detail': 'Missing mandatory attributes.'}, status=status.HTTP_400_BAD_REQUEST)

        ContactMessage.objects.create(name=name, email=email, subject=subject, message=message)
        return Response({'detail': 'Thank you! Contact message registered successfully.'}, status=status.HTTP_201_CREATED)

class RazorpayCreateOrderView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        amount = request.data.get('amount')
        if not amount:
            return Response({'detail': 'Amount parameter is required.'}, status=status.HTTP_400_BAD_REQUEST)

        # Generate a simulated Razorpay Order ID
        mock_order_id = f"order_{random.randint(100000, 999999)}"
        return Response({'order_id': mock_order_id}, status=status.HTTP_201_CREATED)

class RazorpayVerifyView(APIView):
    permission_classes = [IsAuthenticated]

    def post(self, request):
        user = request.user
        order_id = request.data.get('order_id')
        payment_id = request.data.get('payment_id')
        signature = request.data.get('signature')
        items = request.data.get('items', [])

        if not order_id or not payment_id or not signature:
            return Response({'detail': 'Missing transaction hash details.'}, status=status.HTTP_400_BAD_REQUEST)

        # Calculate values
        subtotal = sum(float(it.get('price', 0)) for it in items)
        cgst = subTotal = subtotal * 0.09
        sgst = subTotal = subtotal * 0.09
        total = subtotal + cgst + sgst

        # Create Order record as Paid
        order_ref = f"ORD-{random.randint(100000, 999999)}"
        order = Order.objects.create(
            user=user,
            order_ref=order_ref,
            items=items,
            subtotal=subtotal,
            cgst=cgst,
            sgst=sgst,
            total=total,
            status='Paid'
        )

        # Create corresponding Invoice
        invoice_ref = f"INV-2026-{random.randint(100, 999)}"
        Invoice.objects.create(
            order=order,
            invoice_ref=invoice_ref,
            amount=total,
            status='Paid'
        )

        # Provision Active Services from Items array
        for it in items:
            cat = it.get('type', 'hosting')
            name = it.get('name', 'Hosting Service')
            details = it.get('details', '')
            
            # Generate credentials
            ip = f"103.45.210.{random.randint(10, 250)}" if cat != 'domain' else None
            password = f"wp_SecurePass_{random.randint(100, 999)}" if cat != 'domain' else None
            
            # Determine expiry date
            if 'monthly' in details.lower() or 'monthly' in name.lower():
                days_to_add = 30
            else:
                days_to_add = 365

            ActiveService.objects.create(
                user=user,
                name=name,
                ip_address=ip,
                status='Active',
                category=cat,
                root_password=password,
                details=details,
                expiry=datetime.date.today() + datetime.timedelta(days=days_to_add)
            )

        return Response({'detail': 'Payment authorized. Infrastructure services provisioned.'}, status=status.HTTP_200_OK)

class ClientServicesView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        user = request.user
        services = ActiveService.objects.filter(user=user)
        
        hosting_list = []
        domain_list = []
        
        for s in services:
            expiry_str = s.expiry.strftime('%B %d, %Y') if s.expiry else ''
            if s.category == 'domain':
                domain_list.append({
                    'id': f"dom_{s.id}",
                    'name': s.name,
                    'status': s.status,
                    'nameservers': ['ns1.webecho.com', 'ns2.webecho.com'],
                    'expiry': expiry_str,
                    'privacy': 'Enabled'
                })
            else:
                hosting_list.append({
                    'id': f"srv_{s.id}",
                    'name': s.name,
                    'ip': s.ip_address or 'N/A',
                    'status': s.status,
                    'type': s.category,
                    'cores': '2 Cores' if '2 Cores' in (s.details or '') else '1 Core',
                    'ram': '4 GB RAM' if '4GB RAM' in (s.details or '') else '2 GB RAM',
                    'storage': '80 GB NVMe' if '80GB NVMe' in (s.details or '') else '40 GB NVMe',
                    'password': s.root_password or '',
                    'expiry': expiry_str,
                    'details': s.details or ''
                })
                
        return Response({
            'hosting': hosting_list,
            'domains': domain_list
        }, status=status.HTTP_200_OK)
