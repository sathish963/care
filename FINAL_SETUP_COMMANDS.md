# 🚀 Final Setup Commands

## Run These Commands in Order

Open your terminal/command prompt and run these commands:

### Step 1: Navigate to FE-React directory
```bash
cd FE-React
```

### Step 2: Create the logos folder (if it doesn't exist)
```bash
# Windows PowerShell or Git Bash
mkdir -p public/assets/images/logos

# OR Windows CMD
cd public\assets\images
mkdir logos
cd ..\..\..
```

### Step 3: Copy the Logo (from your hospital portal)
```bash
# If you're in FE-React directory and hospital portal is at the path you mentioned:
cp ../solutions/homecare_solution/frontend/hospital_portal/public/assets/images/logos/Healthnable.png public/assets/images/logos/

# OR if hospital portal is in a different location, adjust the path:
cp /path/to/hospital_portal/public/assets/images/logos/Healthnable.png public/assets/images/logos/
```

### Step 4: Copy the Background SVG (from your hospital portal)
```bash
# Copy the background illustration too:
cp ../solutions/homecare_solution/frontend/hospital_portal/public/assets/images/backgrounds/login-bg.svg public/assets/images/backgrounds/
```

---

## ✅ Quick Check

After running these commands, verify the files exist:

```bash
# Check if logo exists
ls public/assets/images/logos/Healthnable.png

# Check if background exists
ls public/assets/images/backgrounds/login-bg.svg
```

Both commands should show the files exist.

---

## 🎯 Then refresh your browser!

Go to `http://localhost:3000/login` and your branded screen will appear with:
- ✅ Healthnable logo at top left
- ✅ Woman at desk illustration
- ✅ Perfect gradient background
- ✅ Complete branded experience!

---

## 📝 Note on Paths

The path `solutions/homecare_solution/frontend/hospital_portal/` suggests your hospital portal is in a sibling directory. Adjust the `..` in the cp commands based on where your hospital portal actually is relative to the homecare_sysconfig project.

**Common scenarios:**

**Scenario A - Both projects in same parent folder:**
```
parent_folder/
├── homecare_sysconfig/FE-React/  ← You are here
└── solutions/homecare_solution/frontend/hospital_portal/
```
Command: `cp ../solutions/homecare_solution/frontend/hospital_portal/public/assets/images/logos/Healthnable.png public/assets/images/logos/`

**Scenario B - Hospital portal elsewhere:**
```
C:/Projects/hospital_portal/
D:/Project/homecare_sysconfig/FE-React/  ← You are here
```
Command: `cp /c/Projects/hospital_portal/public/assets/images/logos/Healthnable.png public/assets/images/logos/`

---

**Adjust the paths as needed for your specific folder structure!** 🚀