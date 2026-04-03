import { Box, Typography, Link, Stack, Divider } from "@mui/material";

export default function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        mt: 6,
        py: 4,
        px: 2,
        bgcolor: "grey.100",
        borderTop: 1,
        borderColor: "divider",
        textAlign: "center",
      }}
    >
      <Typography variant="h6" gutterBottom>
        Mohamed Mousa — Full-Stack Software Engineer
      </Typography>

      <Typography variant="body2" color="text.secondary" paragraph>
        Based in Cairo, Egypt | +20 01556665297 |{" "}
        <Link href="mailto:mohamed.mousa.tech@gmail.com" underline="hover">
          mohamed.mousa.tech@gmail.com
        </Link>
      </Typography>

      <Stack
        direction="row"
        justifyContent="center"
        spacing={2}
        sx={{ mb: 1 }}
      >
        <Link href="https://linkedin.com/in/mohamed-mousa" target="_blank" rel="noopener">
          LinkedIn
        </Link>
        <Link href="https://github.com/kasem2024" target="_blank" rel="noopener">
          GitHub
        </Link>
        <Link href="https://portfolio-mousadev.vercel.app/" target="_blank" rel="noopener">
          Portfolio
        </Link>
      </Stack>

      <Divider sx={{ my: 2 }} />

      <Typography variant="body2" color="text.secondary" paragraph>
        I build clean and well-structured full-stack applications with a focus on readability, clear architecture, and maintainable code. I recently created{" "}
        <Link
          href="https://github.com/kasem2024/nextjs-inventory-panel.git"
          target="_blank"
          rel="noopener"
        >
          a Next.js inventory dashboard
        </Link>{" "}
        using React Query and Zustand for state management, ensuring smooth data fetching, caching, and organized architecture following best practices.
      </Typography>

      <Typography variant="body2" color="text.secondary">
        Passionate about creating scalable, high-performance applications and delivering real value through clear, maintainable, and professional code.
      </Typography>
    </Box>
  );
}