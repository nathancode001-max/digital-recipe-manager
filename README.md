# Food Plus

Food Plus is a personal digital cookbook for people who want to collect, organize, and revisit their own recipes from a phone or browser. Users can create an account, save recipes with photos and cooking details, search and filter their collection, mark recipes as favourites, and follow ingredients and instructions while cooking.
The app is designed for home cooks, students, busy professionals, and anyone replacing scattered notes or screenshots with one focused recipe library. It is currently a local-first application: data is stored on the device running the app and is not synchronized to a remote backend.

## What the app includes
- Splash screen that restores the previous session before routing the user onward.
- Local account registration and login with normalized email addresses and SHA-256 password hashes.
- Dashboard with recipe, favourite, and category counts plus recently added recipes.
- Recipe creation and editing with category, preparation time, cook time, difficulty, servings, ingredients, instructions, and an optional image.
- Camera and photo-library support for adding recipe images.
- Recipe search by title and filtering by category.
- Recipe details with ingredients and numbered instructions in separate tabs.
- Checkable ingredient rows for cooking-time progress.
- Favourite recipes view and favourite toggling.
- Delete one recipe or clear the signed-in user's entire recipe collection.
- Drawer navigation, account information, logout confirmation, and cross-platform alerts.

## Technology stack
| Area | Technology |
| --- | --- |
| Mobile and web framework | Expo SDK 57 and React Native 0.86 |
| UI language | JavaScript with JSX; TypeScript is enabled for project tooling and Expo types |
| Routing | Expo Router 57 with file-based routing |
| UI rendering | React 19, React Native Web, Safe Area Context |
| Navigation | Expo Router Drawer and Stack navigation |
| Local persistence | `@react-native-async-storage/async-storage` |
| Authentication utilities | `expo-crypto` for SHA-256 password hashing |
| Images | `expo-image-picker` and Expo image components |
| Icons and UI | Ionicons, `@expo/ui`, Expo Linear Gradient |
| Quality tooling | ESLint 9, `eslint-config-expo`, TypeScript |

## Application flow
1. The root layout mounts `AuthProvider`, `RecipeProvider`, and `AlertProvider` around the navigation stack.
2. The splash route waits for the stored session to load. After the short splash animation, authenticated users go to the dashboard; everyone else goes to login.
3. A new user registers or an existing user logs in. The auth layer stores a session object in AsyncStorage and exposes the current user through `useAuth`.
4. Once a user is available, `RecipeProvider` loads only recipes whose `userId` matches that user.
5. Screens use `useRecipes` to add, edit, delete, reload, favourite, and clear recipes. The context updates in-memory state after each successful storage operation.
6. The drawer provides access to Dashboard, My Recipes, Favourites, and Settings. Recipe details and add/edit screens use stack navigation from those views.
7. Logging out removes the stored session and returns the user to login. Recipe records remain on the device unless the user clears them.

## Navigation map
| Route | Purpose |
| --- | --- |
| `/` | Splash screen and session-based redirect |
| `/(auth)/login` | Sign in |
| `/(auth)/signup` | Create a local account |
| `/(root)/dashboard` | Overview, statistics, and recent recipes |
| `/(root)/recipes` | Searchable and category-filtered recipe list |
| `/(root)/favourites` | Recipes marked as favourites |
| `/(root)/addRecipe` | Create a recipe or edit one when an `id` parameter is supplied |
| `/(root)/recipeDetails` | View recipe metadata, ingredients, instructions, edit, favourite, or delete |
| `/(root)/setting` | Account, preferences, data actions, and logout |

## Architecture
```text
Screens in src/app
   |
   v
Hooks in src/hooks (useAuth, useRecipes)
   |
   v
Context providers in src/context
   |
            +--> src/lib/auth.js ----> src/lib/storage.js ----> AsyncStorage
            |
            +--> src/services/recipeService.js ---------------> AsyncStorage
```

## Data model

Users are stored under `@recipe_manager_users`; the active session is stored under `@recipe_manager_session`. Recipes are stored under `@recipe_manager_recipes` as one device-wide array and filtered by `userId` when read.

A recipe has this shape:

```js
{
   id: "generated-id",
   userId: "owner-id",
   title: "Creamy Alfredo Pasta",
   type: "Dinner",
   image: "file-or-image-uri-or-null",
   details: [
      { icon: "time-outline", label: "Prep", value: "10" },
      { icon: "flame-outline", label: "Cook", value: "20" },
      { icon: "stats-chart-outline", label: "Level", value: "easy" },
      { icon: "people-outline", label: "Serves", value: "2" }
   ],
   ingredients: ["Pasta", "Cream"],
   instructions: ["Boil the pasta.", "Prepare the sauce."],
   isFavourite: false,
   createdAt: "ISO-8601 timestamp",
   updatedAt: "ISO-8601 timestamp"
}
```

## Getting started

### Requirements

- Node.js compatible with the installed Expo SDK 57 toolchain
- npm
- For native development: Android Studio and/or Xcode, depending on the target platform
- For quick testing: Expo Go, where supported by the installed SDK

### Install and run

```bash
npm install
npm start
```

The Expo developer menu can launch the project on a development build, Android emulator, iOS simulator, or web. Platform-specific commands are also available:

```bash
npm run android
npm run ios
npm run web
```

Run linting with:

```bash
npm run lint
```

## Permissions and platform notes

The add-recipe screen requests camera permission only when the user chooses to take a photo. Selecting an existing image uses the device photo library. On web, browser confirmation dialogs are used where native alert dialogs are unavailable.

The configured application identity is `Food Plus`, with the Android package `com.foodplus.app` and the deep-link scheme `foodplus`.

## Current limitations and next steps

- Accounts, sessions, recipes, and image references are device-local. There is no cloud backup, multi-device sync, or server-side account recovery.
- Passwords are hashed before local storage, but this local authentication design should not be treated as production identity management.
- The Settings screen includes placeholders for change password, storage usage, export recipes, category management, and About.
- The Auto-Save and Notifications switches currently represent UI state only; they are not persisted or connected to background behavior.
- There is no automated test script configured yet. ESLint is the current project validation command.

## Project structure

```text
src/
   app/          Expo Router screens and layouts
   components/   Reusable interface components
   constants/    Shared colors and category values
   context/      Global auth, recipe, and alert state
   hooks/        Context access hooks
   lib/          Authentication and storage helpers
   services/     Recipe persistence operations
assets/
   images/       App and screen imagery
   styles/       Screen-specific stylesheets
```

## License

See [LICENSE](LICENSE) for the project license.
# Welcome to your Expo app 👋

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app).

## Get started

1. Install dependencies

   ```bash
   npm install
   ```

2. Start the app

   ```bash
   npx expo start
   ```

In the output, you'll find options to open the app in a

- [development build](https://docs.expo.dev/develop/development-builds/introduction/)
- [Android emulator](https://docs.expo.dev/workflow/android-studio-emulator/)
- [iOS simulator](https://docs.expo.dev/workflow/ios-simulator/)
- [Expo Go](https://expo.dev/go), a limited sandbox for trying out app development with Expo

You can start developing by editing the files inside the **app** directory. This project uses [file-based routing](https://docs.expo.dev/router/introduction).

## Get a fresh project

When you're ready, run:

```bash
npm run reset-project
```

This command will move the starter code to the **app-example** directory and create a blank **app** directory where you can start developing.

### Other setup steps

- To set up ESLint for linting, run `npx expo lint`, or follow our guide on ["Using ESLint and Prettier"](https://docs.expo.dev/guides/using-eslint/)
- If you'd like to set up unit testing, follow our guide on ["Unit Testing with Jest"](https://docs.expo.dev/develop/unit-testing/)
- Learn more about the TypeScript setup in this template in our guide on ["Using TypeScript"](https://docs.expo.dev/guides/typescript/)

## Learn more

To learn more about developing your project with Expo, look at the following resources:

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
