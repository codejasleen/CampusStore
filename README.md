# CampusStore — Assignment 3

The home screen now opens a dynamic category route through Expo Router. Home and Explore are native tabs inside the root Stack. The search preview and category grid from Assignment 2 remain.

## Run

Run `npm install`, then `npm start`. Open the project in Expo Go or an emulator.

## Change summary

Replaced category alerts with `router.push`, added `src/app/category/[id].tsx`, and used `useLocalSearchParams`, `find`, and `category?.name ?? 'Category'` for a safe title. Unknown IDs show a helpful fallback. Product data comes next.
