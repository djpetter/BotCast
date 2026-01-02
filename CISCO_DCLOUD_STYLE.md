# Cisco dCloud Card Style Implementation

## ✅ Changes Applied

Your Adaptive Card Builder now generates cards in the **official Cisco dCloud style** with professional layout and action buttons.

---

## 🎨 What Changed

### 1. Banner Image Support
**New Field**: Banner Image URL

The form now includes an optional banner image field that displays at the top of your card, just like the Cisco dCloud newsletters.

**Example**:
```
https://content.ciscodcloud.com/us/en/newsletter/webex/_jcr_content/root/container/image.coreimg.png/1764002000551/new-demo-ann-400x100.png
```

### 2. Professional Button Layout
**Before**: Simple text links
```json
{
  "type": "TextBlock",
  "text": "• [Demo Name](https://link)"
}
```

**After**: ColumnSet with Action Buttons
```json
{
  "type": "ColumnSet",
  "columns": [
    {
      "type": "Column",
      "width": "stretch",
      "items": [
        {
          "type": "TextBlock",
          "text": "Demo Name"
        }
      ]
    },
    {
      "type": "Column",
      "width": "auto",
      "items": [
        {
          "type": "ActionSet",
          "actions": [
            {
              "type": "Action.OpenUrl",
              "title": "Demo",
              "url": "https://dcloud2.cisco.com/..."
            }
          ]
        }
      ]
    }
  ]
}
```

### 3. Accent Color Section Headers
**Section headers now use**:
- `color: "Accent"` (blue color)
- `weight: "Bolder"`
- Professional naming: "dCloud Solution Demo" and "dCloud Essentials Demo"

### 4. Improved Card Structure
The card now follows the exact Cisco dCloud pattern:
1. Banner Image (optional)
2. Centered Headline (bold)
3. Introduction Text
4. Solution Demo section with accent header
5. Essential Demo section with accent header
6. Each demo has a proper "Demo" button

---

## 📝 How to Use

### Using the Form

1. **Banner Image URL** (optional)
   - Paste the URL of your banner image
   - Recommended size: 400x100px or similar
   - Leave blank if you don't want a banner

2. **Headline** (required)
   - Example: "Seven New Demos, 🎄 One Powerful Season of Innovation! 🎄"
   - Tip: You can use emojis!

3. **Introduction** (optional)
   - Your main message/description
   - Supports multiple paragraphs

4. **Solution Demos**
   - Add your main/featured demos
   - Each gets the "dCloud Solution Demo" header styling
   - Click "+ Add Demo" for more

5. **Essential Demos**
   - Add your additional demos
   - Each gets the "dCloud Essentials Demo" header styling
   - Click "+ Add Demo" for more

### Example Form Input

**Banner Image URL**:
```
https://content.ciscodcloud.com/us/en/newsletter/webex/_jcr_content/root/container/image.coreimg.png/1764002000551/new-demo-ann-400x100.png
```

**Headline**:
```
New Demo Releases 🎄
```

**Introduction**:
```
Just in time for the holidays, we've unwrapped 7 brand-new demos designed to help you showcase what's possible across networking, security, cloud, collaboration, and AI.
```

**Solution Demo 1**:
- Name: `Accelerate AI Innovation with Cisco AI-Ready Data Center (Demo Mode)`
- Link: `https://dcloud2.cisco.com/content/profile/accelerate-ai-innovation-ai-ready-data-center`

**Essential Demo 1**:
- Name: `Drive Consistent Policy Operations Across ACI with Nexus Dashboard`
- Link: `https://dcloud2.cisco.com/content/demo/drive-consistent-policy-operations-across-aci-w-nexus-dashboard`

---

## 🔧 Technical Details

### New Files Created

**`src/utils/cardGenerator.js`**
- Central card generation function
- Implements Cisco dCloud structure
- Used by Form, JSON, and Preview modes
- Handles ColumnSets and ActionSets properly

### Files Updated

1. **`src/context/AppContext.jsx`**
   - Added `bannerImageUrl` field to cardData state

2. **`src/components/builder/FormMode.jsx`**
   - Added banner image input field

3. **`src/components/builder/JsonMode.jsx`**
   - Now uses shared `cardGenerator.js`

4. **`src/components/builder/LivePreview.jsx`**
   - Now uses shared `cardGenerator.js`

5. **`src/components/screens/PreviewPost.jsx`**
   - Now uses shared `cardGenerator.js`

6. **`src/utils/cardTemplates.js`**
   - Updated templates with banner image URLs
   - Updated demo links to dCloud format

---

## 📋 Generated Card Structure

The app now generates this exact structure:

```json
{
  "type": "AdaptiveCard",
  "version": "1.3",
  "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
  "body": [
    {
      "type": "Image",
      "url": "YOUR_BANNER_URL"
    },
    {
      "type": "Container",
      "items": [
        {
          "type": "TextBlock",
          "text": "YOUR_HEADLINE",
          "wrap": true,
          "horizontalAlignment": "Center",
          "weight": "Bolder"
        },
        {
          "type": "TextBlock",
          "text": "YOUR_INTRODUCTION",
          "wrap": true
        },
        {
          "type": "Container",
          "items": [
            {
              "type": "TextBlock",
              "text": "dCloud Solution Demo",
              "wrap": true,
              "weight": "Bolder",
              "color": "Accent"
            },
            {
              "type": "ColumnSet",
              "columns": [
                {
                  "type": "Column",
                  "width": "stretch",
                  "items": [
                    {
                      "type": "TextBlock",
                      "text": "DEMO_NAME",
                      "wrap": true
                    }
                  ]
                },
                {
                  "type": "Column",
                  "width": "auto",
                  "items": [
                    {
                      "type": "ActionSet",
                      "actions": [
                        {
                          "type": "Action.OpenUrl",
                          "title": "Demo",
                          "url": "DEMO_URL"
                        }
                      ]
                    }
                  ]
                }
              ]
            }
          ]
        }
      ]
    },
    {
      "type": "Container",
      "items": [
        {
          "type": "TextBlock",
          "text": "dCloud Essentials Demo",
          "wrap": true,
          "horizontalAlignment": "Left",
          "weight": "Bolder",
          "color": "Accent"
        },
        {
          "type": "ColumnSet",
          "columns": [
            // ... same structure as Solution Demo
          ]
        }
      ]
    }
  ]
}
```

---

## 🎯 Comparison

### Old Style (Simple Links)
```
Headline
Introduction

Solution Demos
• Demo 1
• Demo 2

Essential Demos
• Demo 3
• Demo 4
```

### New Style (Cisco dCloud)
```
[Banner Image]

Headline (centered, bold)
Introduction text

dCloud Solution Demo (accent color, bold)
Demo Name 1                           [Demo]
Demo Name 2                           [Demo]

dCloud Essentials Demo (accent color, bold)
Demo Name 3                           [Demo]
Demo Name 4                           [Demo]
```

---

## ✨ Benefits

1. **Professional Appearance**: Matches official Cisco dCloud communications
2. **Better UX**: Clickable buttons instead of text links
3. **Consistent Branding**: Uses Cisco color scheme (accent blue)
4. **Mobile Friendly**: ColumnSet layout adapts to mobile
5. **Clear Hierarchy**: Visual sections with headers
6. **Action-Oriented**: Prominent "Demo" buttons drive engagement

---

## 🚀 Try It Now

If your dev server is running:
1. Refresh your browser
2. Go to the Card Builder screen
3. You'll see the new "Banner Image URL" field
4. Fill in your card details
5. Watch the live preview show the new professional layout!

---

## 📸 Expected Result

Your cards will now look **exactly like the Cisco dCloud example** you provided:
- Professional banner at the top
- Clean, centered headline
- Accent-colored section headers
- Demo buttons aligned to the right
- Proper spacing and typography

---

**Version**: 2.0 (Cisco dCloud Style)  
**Updated**: December 2025  
**Style**: Official Cisco dCloud Newsletter Format

