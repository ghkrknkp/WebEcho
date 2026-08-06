from django.db import models
from django.contrib.auth.models import User

class Profile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name='profile')
    phone = models.CharField(max_length=20, blank=True, null=True)
    company = models.CharField(max_length=100, blank=True, null=True)
    gstin = models.CharField(max_length=15, blank=True, null=True)
    address = models.TextField(blank=True, null=True)

    def __str__(self):
        return self.user.username

class Product(models.Model):
    CATEGORY_CHOICES = [
        ('shared', 'Shared Hosting'),
        ('wordpress', 'WordPress Hosting'),
        ('vps', 'VPS Hosting'),
        ('cloud', 'Cloud Hosting'),
        ('dedicated', 'Dedicated Server'),
        ('reseller', 'Reseller Hosting'),
        ('email', 'Business Email'),
        ('ssl', 'SSL Certificate'),
    ]
    category = models.CharField(max_length=20, choices=CATEGORY_CHOICES)
    name = models.CharField(max_length=100)
    price = models.DecimalField(max_digits=10, decimal_places=2)
    description = models.TextField()
    specs = models.JSONField(default=dict, blank=True)

    def __str__(self):
        return f"{self.name} - ₹{self.price}"

class Order(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='orders')
    order_ref = models.CharField(max_length=20, unique=True)
    items = models.JSONField() # JSON array of items
    subtotal = models.DecimalField(max_digits=10, decimal_places=2)
    discount = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    cgst = models.DecimalField(max_digits=10, decimal_places=2)
    sgst = models.DecimalField(max_digits=10, decimal_places=2)
    total = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, default='Pending') # Pending, Paid, Failed
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.order_ref} - {self.user.username}"

class Invoice(models.Model):
    order = models.OneToOneField(Order, on_delete=models.CASCADE, related_name='invoice')
    invoice_ref = models.CharField(max_length=20, unique=True)
    amount = models.DecimalField(max_digits=10, decimal_places=2)
    status = models.CharField(max_length=20, default='Unpaid') # Unpaid, Paid
    date = models.DateField(auto_now_add=True)

    def __str__(self):
        return f"{self.invoice_ref} - ₹{self.amount}"

class ActiveService(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='services')
    name = models.CharField(max_length=100)
    ip_address = models.GenericIPAddressField(blank=True, null=True)
    status = models.CharField(max_length=20, default='Active') # Active, Suspended, Rebooting
    category = models.CharField(max_length=50) # vps, hosting, domain, etc
    root_password = models.CharField(max_length=50, blank=True, null=True)
    details = models.TextField(blank=True, null=True)
    expiry = models.DateField()

    def __str__(self):
        return f"{self.name} - {self.user.username}"

class SupportTicket(models.Model):
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='tickets')
    ticket_ref = models.CharField(max_length=20, unique=True)
    subject = models.CharField(max_length=200)
    priority = models.CharField(max_length=10) # Low, Medium, High
    status = models.CharField(max_length=20, default='Open') # Open, In Progress, Resolved
    messages = models.JSONField(default=list) # JSON array of conversation logs
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.ticket_ref} - {self.subject}"

class BlogPost(models.Model):
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=50)
    content = models.TextField()
    excerpt = models.TextField()
    author = models.CharField(max_length=100)
    date = models.DateField(auto_now_add=True)
    read_time = models.CharField(max_length=20)

    def __str__(self):
        return self.title

class KBArticle(models.Model):
    title = models.CharField(max_length=200)
    category = models.CharField(max_length=50)
    content = models.TextField()
    likes = models.IntegerField(default=0)

    def __str__(self):
        return self.title

class ContactMessage(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField()
    subject = models.CharField(max_length=200)
    message = models.TextField()
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.name} - {self.subject}"
