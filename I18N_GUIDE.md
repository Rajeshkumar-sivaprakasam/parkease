# Multi-Language Translation System

## Overview

The ParkEase application now supports **English** and **Bahasa Malaysia (Malay)** translations using i18next and react-i18next.

## Files Created

### Translation Files

- `src/locales/en.json` - English translations
- `src/locales/bm.json` - Bahasa Malaysia translations

### Configuration

- `src/i18n.ts` - i18next configuration

### Components

- `src/components/common/LanguageSwitcher.tsx` - Language switcher component

## How to Use Translations in Components

### 1. Import the useTranslation hook

```tsx
import { useTranslation } from "react-i18next";
```

### 2. Use the hook in your component

```tsx
const MyComponent = () => {
  const { t } = useTranslation();

  return (
    <div>
      <h1>{t("common.appName")}</h1>
      <p>{t("common.tagline")}</p>
    </div>
  );
};
```

### 3. Using translations with variables

```tsx
// In translation file:
// "pricePerHour": "RM {{price}}/hour"

// In component:
<p>{t("dashboard.parkingSlots.pricePerHour", { price: 15 })}</p>
```

## Translation Keys Structure

### Common

- `common.appName` - App name
- `common.tagline` - App tagline
- `common.loading` - Loading text
- `common.logout` - Logout button
- `common.login` - Login button
- `common.signup` - Signup button

### Authentication

- `auth.login.*` - Login page translations
- `auth.signup.*` - Signup page translations
- `auth.signup.validation.*` - Form validation messages

### Dashboard

- `dashboard.tabs.*` - Tab labels
- `dashboard.parkingSlots.*` - Parking slots section
- `dashboard.bookings.*` - Bookings section
- `dashboard.analytics.*` - Analytics section
- `dashboard.profile.*` - Profile section

### Theme

- `theme.switchToLight` - Light mode button
- `theme.switchToDark` - Dark mode button
- `theme.themes.*` - Theme names

### Language

- `language.selectLanguage` - Language selector label
- `language.english` - English language name
- `language.malay` - Malay language name

## Example: Translating LoginPage

```tsx
import { useTranslation } from "react-i18next";

const LoginPage = () => {
  const { t } = useTranslation();

  return (
    <div>
      <h2>{t("auth.login.title")}</h2>
      <p>{t("auth.login.subtitle")}</p>

      <input type="email" placeholder={t("auth.login.emailPlaceholder")} />

      <button>{t("auth.login.loginButton")}</button>

      <p>
        {t("auth.login.noAccount")}{" "}
        <Link to="/signup">{t("auth.login.signupLink")}</Link>
      </p>
    </div>
  );
};
```

## Example: Translating Toast Messages

```tsx
import { useTranslation } from "react-i18next";
import { showToast } from "../store/slices/uiSlice";

const MyComponent = () => {
  const { t } = useTranslation();
  const dispatch = useAppDispatch();

  const handleSuccess = () => {
    dispatch(
      showToast({
        message: t("auth.login.loginSuccess"),
        type: "success",
      })
    );
  };

  const handleError = () => {
    dispatch(
      showToast({
        message: t("auth.login.loginFailed"),
        type: "error",
      })
    );
  };
};
```

## Language Switcher Component

The `LanguageSwitcher` component has been added to the dashboard header. It allows users to switch between English and Malay.

Features:

- Shows current language flag (🇬🇧 or 🇲🇾)
- Dropdown menu to select language
- Persists selection in localStorage
- Automatically updates all text in the app

## Adding New Translations

### 1. Add to en.json

```json
{
  "newSection": {
    "title": "New Section Title",
    "description": "Description text"
  }
}
```

### 2. Add to bm.json

```json
{
  "newSection": {
    "title": "Tajuk Bahagian Baru",
    "description": "Teks penerangan"
  }
}
```

### 3. Use in component

```tsx
<h1>{t('newSection.title')}</h1>
<p>{t('newSection.description')}</p>
```

## Pages to Update with Translations

The following pages should be updated to use translations:

1. ✅ **DashboardPage** - Partially updated (tabs and logout)
2. ⏳ **LoginPage** - Needs full translation
3. ⏳ **SignupPage** - Needs full translation
4. ⏳ **ParkingSlotGrid** - Needs translation
5. ⏳ **BookingCard** - Needs translation
6. ⏳ **AnalyticsCharts** - Needs translation
7. ⏳ **UserProfile** - Needs translation
8. ⏳ **Toast** - Needs translation

## Testing

1. Open the application
2. Log in to the dashboard
3. Click the language switcher (🇬🇧 icon) in the header
4. Select "Bahasa Malaysia"
5. Verify that the tabs change to Malay:
   - Dashboard → Papan Pemuka
   - My Bookings → Tempahan Saya
   - Analytics → Analitik
   - Profile → Profil
   - Logout → Log Keluar

## Benefits

- ✅ Support for multiple languages
- ✅ Easy to add new languages
- ✅ Centralized translation management
- ✅ Type-safe translation keys
- ✅ Automatic language detection
- ✅ Persistent language selection
- ✅ Real-time language switching

## Next Steps

To complete the translation implementation:

1. Update all remaining components to use `t()` function
2. Replace all hardcoded text with translation keys
3. Test all pages in both languages
4. Add more languages if needed (e.g., Chinese, Tamil)
