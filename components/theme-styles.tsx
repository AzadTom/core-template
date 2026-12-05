import "swiper/css";
import "swiper/css/free-mode";

export function ThemeStyles() {
  return (
    <>
      <link rel="stylesheet" href="/reference/icons/material-symbols.css" precedence="reference-icons" />
      <link rel="stylesheet" href="/reference/icons/lucide.css" precedence="reference-icons" />
      <link rel="stylesheet" href="/reference/theme/style.css" precedence="reference-theme" />
      <link rel="stylesheet" href="/reference/fonts.css" precedence="reference-theme" />
      <link rel="stylesheet" href="/reference/theme/build.css" precedence="reference-theme" />
      <link rel="stylesheet" href="/reference/inline.css" precedence="reference-overrides" />
    </>
  );
}
