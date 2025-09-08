// src/components/ui/sonner.tsx
import { Toaster as Sonner, type ToasterProps } from 'sonner';
import { useTheme } from '../../context/theme-context';

export function Toaster(props: ToasterProps) {
  const { isDarkMode } = useTheme();

  return (
    <Sonner
      theme={isDarkMode ? 'dark' : 'light'}
      richColors // <-- enables colored variant backgrounds
      closeButton
      toastOptions={{
        // Global default bg/text/border for ALL toasts
        style: {
          background: isDarkMode ? '#171717' : '#ffffff',
          color: isDarkMode ? '#ffffff' : '#000000',
          border: `1px solid ${isDarkMode ? '#404040' : '#e5e7eb'}`,
          borderRadius: '14px',
        },
        classNames: {
          toast: 'shadow-md', // optional Tailwind
        },
      }}
      {...props}
    />
  );
}
