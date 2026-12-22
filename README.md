# Leboncoin Scraper Extension

A browser extension built with WXT and Vue 3. It collects the listings of a leboncoin.fr profile when the seller asks for it, and exports them to the former Odoo shop.

## Features

- **Collection on request**: the extension reads the listings of a profile, and the details of a listing, only when you press a button
- **Profile-based storage**: saves the listings separately for each profile, in the storage of the browser
- **Views**: sort, filter and search the saved listings
- **Odoo export**: sends the listings to the former Odoo shop

## How to use

1. Install the extension in your browser.
2. Open the settings tab. Enter the address and the API key of the shop.
3. Open your profile page on leboncoin.fr. Press « Ajouter ce profil », then press « Récupérer toutes les annonces ».
4. Open a listing. Press « Récupérer les détails de ce produit ».
5. Open the extension from the browser toolbar to see and export the listings.

The export is blocked for a listing whose price is missing or unreadable.

## Development

### Installation

```bash
npm install
```

### Development Mode

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

## Architecture

- **Content script**: adds the buttons on profile pages and listing pages
- **Popup, side panel and main page**: Vue 3 interface for the saved data and the export

## Tech Stack

- **WXT**: Modern web extension framework
- **Vue 3**: Progressive JavaScript framework
- **Tailwind CSS**: Utility-first CSS framework
- **TypeScript**: Type-safe JavaScript

## Recommended IDE Setup

- [VS Code](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
