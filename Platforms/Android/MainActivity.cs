using Android.App;
using Android.Content.PM;
using BabyBuddyHelper.UI.Services;

namespace BabyBuddyHelper.Platforms.Android
{
    [Activity(Theme = "@style/Maui.SplashTheme", MainLauncher = true, LaunchMode = LaunchMode.SingleTop, ScreenOrientation = ScreenOrientation.Portrait, ConfigurationChanges = ConfigChanges.ScreenSize | ConfigChanges.Orientation | ConfigChanges.UiMode | ConfigChanges.ScreenLayout | ConfigChanges.SmallestScreenSize | ConfigChanges.Density)]
    public class MainActivity : MauiAppCompatActivity
    {
        //MAUI swaps the splash theme for its main theme in OnCreate, and each theme applied resets the accent to the one in
        //colors.xml. Layering the palette's overlay after every one keeps the accent the palette's before any view or dialog
        //reads it, the first page included.
        protected override void OnApplyThemeResource(global::Android.Content.Res.Resources.Theme? theme, int resId, bool first)
        {
            base.OnApplyThemeResource(theme, resId, first);
            PaletteService.ApplyAccent(theme);
        }
    }
}
