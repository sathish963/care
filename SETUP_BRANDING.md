# 🎨 Setup Healthnable Branding

## ✅ What's Already Done

1. ✅ **Background illustration** (`login-bg.svg`) - The woman at desk with laptop
2. ✅ **AuthLayout** with correct gradient background
3. ✅ **Split-screen layout** (70% illustration / 30% form)
4. ✅ **All authentication pages** updated with proper styling

## 📋 Final Step: Copy the Logo

You need to copy the **Healthnable.png** logo file from your hospital portal.

### Option 1: Copy from Hospital Portal (Recommended)

```bash
# From your hospital portal directory:
cp public/assets/images/logos/Healthnable.png /path/to/homecare_sysconfig/FE-React/public/assets/images/logos/

# Or if you're in the sysconfig directory:
cp ../hospital_portal/public/assets/images/logos/Healthnable.png ./FE-React/public/assets/images/logos/
```

### Option 2: Use Your Own Logo

If you want to use a different logo for the homecare sysconfig:
1. Place your logo PNG file at: `FE-React/public/assets/images/logos/Healthnable.png`
2. The logo should be approximately 35px in height for best display

### Option 3: Skip Logo (Temporary)

The application will work without the logo - it will simply not display if the file is missing.

## 🎯 Current Status

**Your authentication screens now have:**
- ✅ Radial gradient background (green to purple to blue)
- ✅ Woman at desk illustration on the left
- ✅ Logo position prepared (top left)
- ✅ Clean white form area on the right
- ✅ Exact 70/30 layout split
- ✅ Responsive (hides illustration on mobile)
- ✅ All functionality integrated with backend

## 🚀 Test It Now!

1. Navigate to: `http://localhost:3000/login`
2. You should see:
   - Left side: Gradient background with illustration
   - Right side: "Welcome to Healthnable" form
   - (Logo will appear once you copy the PNG file)

## 📸 Expected Result

Your login screen will match exactly:
- Radial gradient background
- Woman at desk illustration
- Healthnable logo (after copying)
- Clean form on the right
- "Welcome to Healthnable" heading
- "Sign in" section
- Email and Password fields
- Cyan "Click Me" button

**Everything is ready! Just copy the logo file and you're done!** 🎉