# 🚀 Production Deployment Guide

This guide will help you deploy your Life Memorial website to production with proper security, performance, and scalability.

## 📋 Pre-Deployment Checklist

### **Security Requirements**
- [ ] HTTPS/SSL certificates configured
- [ ] Environment variables set securely
- [ ] Admin passwords changed from defaults
- [ ] Database credentials secured
- [ ] File upload restrictions configured
- [ ] Rate limiting implemented

### **Performance Requirements**
- [ ] Image optimization enabled
- [ ] CDN configured for static assets
- [ ] Database indexes optimized
- [ ] Caching strategy implemented
- [ ] Bundle size optimized

### **Infrastructure Requirements**
- [ ] Database server provisioned
- [ ] File storage configured
- [ ] Backup strategy implemented
- [ ] Monitoring and logging set up
- [ ] CI/CD pipeline configured

## 🏗️ Deployment Options

### **Option 1: Vercel (Recommended for Next.js)**

#### **Prerequisites**
- GitHub repository
- Vercel account

#### **Steps**
1. **Connect Repository**
   ```bash
   # Install Vercel CLI
   npm i -g vercel
   
   # Login to Vercel
   vercel login
   ```

2. **Configure Environment Variables**
   - Go to Vercel Dashboard → Your Project → Settings → Environment Variables
   - Add all variables from `config/production.config.ts`

3. **Deploy**
   ```bash
   # Deploy to production
   vercel --prod
   ```

#### **Vercel Configuration**
```json
// vercel.json
{
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "framework": "nextjs",
  "env": {
    "NODE_ENV": "production"
  }
}
```

### **Option 2: Netlify**

#### **Steps**
1. **Connect Repository**
   - Connect your GitHub repo to Netlify
   - Set build command: `npm run build`
   - Set publish directory: `.next`

2. **Environment Variables**
   - Go to Site Settings → Environment Variables
   - Add all production environment variables

3. **Deploy**
   - Netlify will auto-deploy on git push

### **Option 3: Self-Hosted (VPS/Dedicated Server)**

#### **Prerequisites**
- Ubuntu 20.04+ server
- Domain name with DNS configured
- SSL certificate (Let's Encrypt)

#### **Server Setup**
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 for process management
sudo npm install -g pm2

# Install Nginx
sudo apt install nginx -y

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib -y
```

#### **Application Deployment**
```bash
# Clone repository
git clone https://github.com/yourusername/life-memorial.git
cd life-memorial

# Install dependencies
npm install

# Build application
npm run build

# Start with PM2
pm2 start npm --name "life-memorial" -- start
pm2 save
pm2 startup
```

#### **Nginx Configuration**
```nginx
# /etc/nginx/sites-available/life-memorial
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;
    return 301 https://$server_name$request_uri;
}

server {
    listen 443 ssl http2;
    server_name yourdomain.com www.yourdomain.com;
    
    ssl_certificate /etc/letsencrypt/live/yourdomain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/yourdomain.com/privkey.pem;
    
    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
    
    location /_next/static {
        alias /var/www/life-memorial/.next/static;
        expires 365d;
        access_log off;
    }
}
```

## 🗄️ Database Setup

### **PostgreSQL (Recommended)**

#### **Installation**
```bash
# Ubuntu/Debian
sudo apt install postgresql postgresql-contrib -y

# macOS
brew install postgresql
```

#### **Configuration**
```bash
# Create database and user
sudo -u postgres psql

CREATE DATABASE memorial_db;
CREATE USER memorial_user WITH ENCRYPTED PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE memorial_db TO memorial_user;
\q
```

#### **Environment Variables**
```bash
DATABASE_URL=postgresql://memorial_user:your_secure_password@localhost:5432/memorial_db
DATABASE_TYPE=postgresql
DATABASE_SSL=false
```

### **MySQL Alternative**
```bash
# Install MySQL
sudo apt install mysql-server -y

# Secure installation
sudo mysql_secure_installation

# Create database
mysql -u root -p
CREATE DATABASE memorial_db;
CREATE USER 'memorial_user'@'localhost' IDENTIFIED BY 'your_secure_password';
GRANT ALL PRIVILEGES ON memorial_db.* TO 'memorial_user'@'localhost';
FLUSH PRIVILEGES;
EXIT;
```

## 📁 File Storage Setup

### **Local Storage (Development/Small Production)**
```bash
# Create upload directory
mkdir -p /var/www/life-memorial/uploads
chmod 755 /var/www/life-memorial/uploads
chown www-data:www-data /var/www/life-memorial/uploads
```

### **AWS S3 (Recommended for Production)**
```bash
# Install AWS CLI
curl "https://awscli.amazonaws.com/awscli-exe-linux-x86_64.zip" -o "awscliv2.zip"
unzip awscliv2.zip
sudo ./aws/install

# Configure AWS credentials
aws configure
```

#### **S3 Bucket Setup**
```bash
# Create bucket
aws s3 mb s3://your-memorial-photos

# Set bucket policy for public read access to photos
aws s3api put-bucket-policy --bucket your-memorial-photos --policy '{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::your-memorial-photos/*"
    }
  ]
}'
```

#### **Environment Variables**
```bash
STORAGE_TYPE=s3
S3_BUCKET=your-memorial-photos
S3_REGION=us-east-1
S3_ACCESS_KEY=your_access_key
S3_SECRET_KEY=your_secret_key
```

### **Cloudinary Alternative**
```bash
# Sign up at cloudinary.com
# Get credentials from dashboard
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

## 🔐 Security Configuration

### **SSL/HTTPS Setup**

#### **Let's Encrypt (Free)**
```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get certificate
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com

# Auto-renewal
sudo crontab -e
# Add: 0 12 * * * /usr/bin/certbot renew --quiet
```

#### **Custom SSL Certificate**
```bash
# Place your certificate files
sudo cp your_certificate.crt /etc/ssl/certs/
sudo cp your_private_key.key /etc/ssl/private/

# Update Nginx configuration
ssl_certificate /etc/ssl/certs/your_certificate.crt;
ssl_certificate_key /etc/ssl/private/your_private_key.key;
```

### **Environment Variables Security**
```bash
# Generate secure JWT secret
openssl rand -base64 64

# Generate secure admin password
openssl rand -base64 32

# Set environment variables
JWT_SECRET=your_generated_jwt_secret
ADMIN_PASSWORD=your_generated_admin_password
```

### **Rate Limiting**
```nginx
# Add to Nginx configuration
http {
    limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
    
    server {
        location /api/ {
            limit_req zone=api burst=20 nodelay;
        }
    }
}
```

## 📊 Monitoring & Logging

### **Application Monitoring**
```bash
# PM2 monitoring
pm2 monit

# PM2 logs
pm2 logs life-memorial

# PM2 status
pm2 status
```

### **System Monitoring**
```bash
# Install monitoring tools
sudo apt install htop iotop nethogs -y

# Monitor system resources
htop
iotop
nethogs
```

### **Log Management**
```bash
# View application logs
tail -f /var/log/nginx/access.log
tail -f /var/log/nginx/error.log

# View PM2 logs
pm2 logs life-memorial --lines 100
```

## 🔄 Backup Strategy

### **Database Backup**
```bash
# PostgreSQL backup script
#!/bin/bash
BACKUP_DIR="/var/backups/postgresql"
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_FILE="memorial_db_$DATE.sql"

mkdir -p $BACKUP_DIR
pg_dump -U memorial_user -h localhost memorial_db > $BACKUP_DIR/$BACKUP_FILE

# Compress backup
gzip $BACKUP_DIR/$BACKUP_FILE

# Keep only last 7 days
find $BACKUP_DIR -name "*.sql.gz" -mtime +7 -delete
```

### **File Backup**
```bash
# S3 sync backup
aws s3 sync s3://your-memorial-photos s3://your-memorial-photos-backup

# Local backup
rsync -av /var/www/life-memorial/uploads /var/backups/uploads
```

### **Automated Backup**
```bash
# Add to crontab
sudo crontab -e

# Daily database backup at 2 AM
0 2 * * * /path/to/backup_script.sh

# Weekly file backup on Sunday at 3 AM
0 3 * * 0 /path/to/file_backup.sh
```

## 🚀 Performance Optimization

### **Image Optimization**
```typescript
// Use Next.js Image component
import Image from 'next/image';

<Image
  src="/photos/photo.jpg"
  alt="Description"
  width={800}
  height={600}
  quality={85}
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

### **Caching Strategy**
```typescript
// Add cache headers
export async function generateStaticParams() {
  // Generate static pages at build time
  return [];
}

// Add revalidation
export const revalidate = 3600; // Revalidate every hour
```

### **Bundle Optimization**
```bash
# Analyze bundle size
npm run build
npm run analyze

# Optimize imports
npm install @next/bundle-analyzer
```

## 🔧 CI/CD Pipeline

### **GitHub Actions**
```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'
          
      - name: Install dependencies
        run: npm ci
        
      - name: Build application
        run: npm run build
        
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

## 📱 Post-Deployment Checklist

### **Testing**
- [ ] All pages load correctly
- [ ] Admin portal accessible
- [ ] File uploads working
- [ ] Database operations functional
- [ ] Mobile responsiveness verified
- [ ] SSL certificate working

### **Performance**
- [ ] Page load times < 3 seconds
- [ ] Images optimized and loading
- [ ] Database queries optimized
- [ ] CDN delivering static assets

### **Security**
- [ ] HTTPS enforced
- [ ] Admin credentials changed
- [ ] File upload restrictions active
- [ ] Rate limiting working
- [ ] Error messages don't expose internals

### **Monitoring**
- [ ] Logs being generated
- [ ] Error tracking configured
- [ ] Performance monitoring active
- [ ] Backup jobs scheduled

## 🆘 Troubleshooting

### **Common Issues**

#### **Database Connection Failed**
```bash
# Check PostgreSQL status
sudo systemctl status postgresql

# Check connection
psql -U memorial_user -h localhost -d memorial_db
```

#### **File Uploads Not Working**
```bash
# Check directory permissions
ls -la /var/www/life-memorial/uploads

# Check Nginx configuration
sudo nginx -t

# Check application logs
pm2 logs life-memorial
```

#### **SSL Certificate Issues**
```bash
# Check certificate validity
sudo certbot certificates

# Renew certificate
sudo certbot renew

# Check Nginx SSL configuration
sudo nginx -t
```

## 📞 Support

For deployment issues:
1. Check the logs: `pm2 logs life-memorial`
2. Verify environment variables
3. Check database connectivity
4. Verify file permissions
5. Check Nginx configuration

## 🔄 Updates & Maintenance

### **Regular Maintenance**
- Weekly: Check logs for errors
- Monthly: Update dependencies
- Quarterly: Security audit
- Annually: Performance review

### **Update Process**
```bash
# Pull latest changes
git pull origin main

# Install dependencies
npm install

# Build application
npm run build

# Restart application
pm2 restart life-memorial
```

---

**Remember**: Always test in a staging environment before deploying to production!
