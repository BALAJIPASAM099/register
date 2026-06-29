# Fonts

Place custom font files (`.ttf` / `.otf`) here.

The theme currently maps every font role to the system font
(`src/theme/typography.ts` → `fonts`). To use custom fonts:

1. Drop the font files into this folder.
2. Install `expo-font` and load them at app startup, e.g.:

   ```ts
   import { useFonts } from 'expo-font';

   const [loaded] = useFonts({
     'Inter-Regular': require('@/assets/fonts/Inter-Regular.ttf'),
     'Inter-SemiBold': require('@/assets/fonts/Inter-SemiBold.ttf'),
     'Inter-Bold': require('@/assets/fonts/Inter-Bold.ttf'),
   });
   ```

3. Update the `fonts` map in `src/theme/typography.ts` to reference the
   loaded family names. Components read from `fonts.*`, so nothing else
   needs to change.
