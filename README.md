# CampusStore

CampusStore is a campus essentials browsing app built with Expo, Expo Router, TypeScript, and React Native core components. It covers the complete browsing flow described in [the course assignment](https://github.com/mrinal1224/React-Native-2028/blob/main/assignments/1.md). The catalog is local mock data; ADD shows a product-specific placeholder alert.

## Run

1. Install Node.js and Expo Go on a phone, or set up an Android/iOS emulator.
2. Run `npm install` in this folder.
3. Run `npm start` and scan the QR code with Expo Go. Use `npm run android` or `npm run ios` for an emulator, or `npm run web` for a browser preview.

## Navigation flow

Home → category card → category products → Back to Home. The Explore tab offers the same category routes. Home search is controlled and shows a preview of entered text; filtering is intentionally outside this assignment's scope.

## Project tree

```text
src/
  app/
    _layout.tsx              Root Stack
    (tabs)/
      _layout.tsx            Home and Explore tabs
      index.tsx              Home, search preview, category grid
      explore.tsx            Category browsing tab
    category/
      [id].tsx               Dynamic category route and product FlatList
  components/
    CategoryCard.tsx         Reusable category Pressable
    ProductCard.tsx          Reusable product card and ADD callback
  data/
    categories.ts            Category type and catalog
    products.ts              Product type and catalog
```

## Data models

`Category` has `id`, `name`, and `image`. `Product` has `id`, `categoryId`, `name`, numeric `price`, `quantity`, and `image`. Every product's `categoryId` matches an existing category `id`. There are ten products across five stocked categories. “Campus picks” is intentionally empty to exercise the valid empty catalog state.

## Manual test scenarios

1. Open Home on a small phone. Confirm the header, location, search, and category cards remain readable while scrolling.
2. Type into search. Confirm the `Searching for:` preview appears, then tap × and confirm both input and preview clear.
3. Open each category from Home and Explore. Confirm the title and two-column products match the selected category. Back should return to the prior tab.
4. Tap ADD on two different products. Confirm each alert names the tapped product and says the cart is coming soon.
5. Open “Campus picks” and confirm the empty catalog message appears.
6. Open `/category/999` using a deep link and confirm “Category not found” appears without a crash.
7. Turn off network access and reopen a category. Image fallback tiles should keep the layout usable.

## Assignment progression

- A1: Home shell with SafeAreaView, ScrollView, Flexbox, TextInput, and StyleSheet.
- A2: Controlled search preview and typed reusable category cards.
- A3: Root Stack, Home/Explore tabs, and one dynamic category route.
- A4: Typed product catalog, category filtering, reusable product cards, and ADD alerts.
- A5: Two-column FlatList with stable keys, list header, valid empty state, and invalid route state.

## Submission assets

The local Git history contains five successive, runnable commits tagged `assignment-1` through `assignment-5`. Each tag preserves the code for that milestone. Push `main` and the tags to a student-owned GitHub repository before submitting.

Capture two screenshots from your phone or emulator for each submission, such as Home and a category product grid. Record a 30–60 second demo covering the features added at that milestone. Add the screenshots and demo links to the submission; they are not included in this repository yet.
