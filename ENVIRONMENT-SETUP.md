# 🔐 **Environment Variables Setup (REQUIRED!)**

## ⚠️ **CRITICAL: Change These Before Going Live!**

### **Step 1: Create Environment File**
Create a file called `.env.local` in your project root:

```bash
# Windows PowerShell
New-Item -Path ".env.local" -ItemType File

# Or manually create the file
```

### **Step 2: Add Your Secure Credentials**
Put this in your `.env.local` file:

```bash
# ⚠️ CHANGE THESE BEFORE GOING LIVE! ⚠️

# Admin credentials (CHANGE THESE!)
NEXT_PUBLIC_ADMIN_USERNAME=your_new_admin_username
NEXT_PUBLIC_ADMIN_PASSWORD=your_new_secure_password

# App settings
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://yourdomain.com
```

### **Step 3: Generate Secure Passwords**
Use these commands to generate secure passwords:

```bash
# Generate secure admin password
openssl rand -base64 32

# Or use a password generator website
# Make it at least 12 characters with letters, numbers, and symbols
```

### **Example of Good Passwords:**
- `SarahMemorial2024!`
- `LifeStorySecure#123`
- `DigitalLegacy$456`

### **Step 4: Test Your Changes**
1. Save the `.env.local` file
2. Restart your development server
3. Try logging in with your new credentials

---

## 🚨 **Security Checklist**
- [ ] Changed default admin username (`admin`)
- [ ] Changed default admin password (`memorial2024`)
- [ ] Used strong password (12+ characters)
- [ ] Tested new credentials work
- [ ] Kept `.env.local` file private (don't commit to git)

---

## 🔗 **Next Steps**
After setting up environment variables:
1. Choose your hosting platform (Vercel/Netlify)
2. Deploy your website
3. Test everything works in production
4. Share with family and friends!

---

**Remember**: Never share your admin credentials with anyone!
